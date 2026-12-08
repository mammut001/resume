const fs = require("node:fs");
const fsp = require("node:fs/promises");
const https = require("node:https");
const os = require("node:os");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");

const TYPST_VERSION = process.env.TYPST_VERSION || "0.14.0";
const CACHE_ROOT = path.join(__dirname, "..", ".tools", "typst", TYPST_VERSION);
const MAX_REDIRECTS = 5;

// sha256 of the official release tarballs, so a tampered or truncated download
// never reaches the extraction step.
const ARCHIVE_SHA256 = {
  "0.14.0": {
    "aarch64-apple-darwin": "a957bfbb657b9f272c2a99dc07fe4f28cceaf6d866db5dcd53cdbcc9ee168db9",
    "x86_64-apple-darwin": "97f1015fb786634b4c6f86f5947fab125253d4cc14089afa0d6d2e7eb2681f83",
    "aarch64-unknown-linux-musl": "3ad461772773256021ff38a0db3acf85f3ecdb00b93606a32f8c5ae043f6c62b",
    "x86_64-unknown-linux-musl": "99816d2982de08d2b091bac56b59b2faa523a10e1378ad3cdd68e35b8eb74b3d",
  },
};

const targetMap = {
  darwin: {
    arm64: "aarch64-apple-darwin",
    x64: "x86_64-apple-darwin",
  },
  linux: {
    arm64: "aarch64-unknown-linux-musl",
    x64: "x86_64-unknown-linux-musl",
  },
};

const resolveSystemTypst = () => {
  let binaryPath;

  try {
    binaryPath = execFileSync("which", ["typst"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }

  try {
    const versionOutput = execFileSync(binaryPath, ["--version"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const version = /^typst\s+(\S+)/.exec(versionOutput);

    if (version && version[1] === TYPST_VERSION) {
      return binaryPath;
    }

    process.stderr.write(
      `Ignoring system Typst ${version ? version[1] : "with an unknown version"} at ${binaryPath}; using pinned ${TYPST_VERSION}.${os.EOL}`,
    );
  } catch {
    // An unrunnable system binary must not shadow the pinned download.
  }

  return null;
};

const getTargetTriple = () => {
  const platformTargets = targetMap[process.platform];

  if (!platformTargets) {
    throw new Error(`Unsupported platform for Typst bootstrap: ${process.platform}`);
  }

  const targetTriple = platformTargets[process.arch];

  if (!targetTriple) {
    throw new Error(`Unsupported architecture for Typst bootstrap: ${process.arch}`);
  }

  return targetTriple;
};

const downloadFile = async (url, destinationPath, redirectsLeft = MAX_REDIRECTS) => {
  await new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      if (
        response.statusCode &&
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location
      ) {
        response.resume();

        if (redirectsLeft <= 0) {
          reject(new Error(`Too many redirects while downloading Typst from ${url}`));
          return;
        }

        let redirectUrl;

        try {
          redirectUrl = new URL(response.headers.location, url).toString();
        } catch {
          reject(new Error(`Invalid redirect location while downloading Typst from ${url}: ${response.headers.location}`));
          return;
        }

        downloadFile(redirectUrl, destinationPath, redirectsLeft - 1).then(resolve).catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download Typst: ${response.statusCode} ${response.statusMessage || ""}`.trim()));
        response.resume();
        return;
      }

      const fileStream = fs.createWriteStream(destinationPath);
      response.pipe(fileStream);

      fileStream.on("finish", () => {
        fileStream.close(resolve);
      });

      fileStream.on("error", (error) => {
        fileStream.close(() => reject(error));
      });
    });

    request.on("error", reject);
  });
};

const findTypstBinary = (directoryPath) => {
  const entries = fs.readdirSync(directoryPath, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(directoryPath, entry.name);

    if (entry.isDirectory()) {
      const nestedPath = findTypstBinary(entryPath);

      if (nestedPath) {
        return nestedPath;
      }

      continue;
    }

    if (entry.isFile() && entry.name === "typst") {
      return entryPath;
    }
  }

  return null;
};

const computeSha256 = async (filePath) => {
  const hash = createHash("sha256");

  for await (const chunk of fs.createReadStream(filePath)) {
    hash.update(chunk);
  }

  return hash.digest("hex");
};

const ensureTypst = async () => {
  const systemTypst = resolveSystemTypst();

  if (systemTypst) {
    return systemTypst;
  }

  const targetTriple = getTargetTriple();
  const installRoot = path.join(CACHE_ROOT, targetTriple);
  const archivePath = path.join(installRoot, `typst-${targetTriple}.tar.xz`);
  const extractRoot = path.join(installRoot, "extract");
  const binaryPath = path.join(installRoot, "typst");
  const expectedSha256 = (ARCHIVE_SHA256[TYPST_VERSION] || {})[targetTriple];

  if (!expectedSha256) {
    throw new Error(`No pinned sha256 for Typst ${TYPST_VERSION} on ${targetTriple}`);
  }

  if (fs.existsSync(binaryPath)) {
    return binaryPath;
  }

  await fsp.mkdir(installRoot, { recursive: true });

  if (!fs.existsSync(archivePath)) {
    const downloadUrl = `https://github.com/typst/typst/releases/download/v${TYPST_VERSION}/typst-${targetTriple}.tar.xz`;
    await downloadFile(downloadUrl, archivePath);
  }

  const actualSha256 = await computeSha256(archivePath);

  if (actualSha256 !== expectedSha256) {
    await fsp.rm(archivePath, { force: true });
    throw new Error(
      `Checksum mismatch for ${path.basename(archivePath)}: expected ${expectedSha256}, received ${actualSha256}`,
    );
  }

  await fsp.rm(extractRoot, { recursive: true, force: true });
  await fsp.mkdir(extractRoot, { recursive: true });

  execFileSync("tar", ["-xJf", archivePath, "-C", extractRoot], { stdio: "inherit" });

  const extractedBinary = findTypstBinary(extractRoot);

  if (!extractedBinary) {
    throw new Error(`Unable to locate Typst binary after extracting ${archivePath}`);
  }

  await fsp.copyFile(extractedBinary, binaryPath);
  await fsp.chmod(binaryPath, 0o755);

  return binaryPath;
};

if (require.main === module) {
  ensureTypst()
    .then((binaryPath) => {
      process.stdout.write(`${binaryPath}${os.EOL}`);
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : error);
      process.exit(1);
    });
}

module.exports = {
  ensureTypst,
};