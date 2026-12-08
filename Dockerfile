# Use a Node.js 24 image to match the "engines" field in package.json.
# https://hub.docker.com/_/node
FROM node:24-slim AS builder

# Create and change to the app directory.
WORKDIR /usr/src/app

# Install tools required to provision Typst during the build.
RUN apt-get update \
	&& apt-get install -y --no-install-recommends ca-certificates xz-utils \
	&& rm -rf /var/lib/apt/lists/*

# Copy application dependency manifests to the container image.
COPY package*.json ./

# Install dependencies from the committed lockfile for reproducible builds.
RUN npm ci

# Copy local code to the container image.
COPY . .

# Pre-provision Typst in the image so the full build works in clean containers.
RUN node scripts/ensure-typst.cjs

# Build the app
RUN npm run build

# Ship only the standalone server and its static assets, without build tooling.
FROM node:24-slim AS runner

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

WORKDIR /app

COPY --from=builder --chown=node:node /usr/src/app/.next/standalone ./
COPY --from=builder --chown=node:node /usr/src/app/.next/static ./.next/static
COPY --from=builder --chown=node:node /usr/src/app/public ./public

USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
	CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

# Run the web service on container startup.
CMD [ "node", "server.js" ]
