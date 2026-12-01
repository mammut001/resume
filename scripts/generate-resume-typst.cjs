const fs = require("node:fs");
const path = require("node:path");

const resume = require("../src/data/resume-content.json");

const SUPPORTED_LANGUAGES = ["english", "french", "chinese"];

const localeConfig = {
  english: {
    suffix: "",
    typstFile: "resume.typ",
    pdfFile: "payton-pei-resume.pdf",
    labels: {
      summary: "Summary",
      education: "Education",
      workExperience: "Work Experience",
      projects: "Selected Projects",
      research: "Research",
      skills: "Skills",
      present: "Present",
      skillGroups: {
        languages: "Languages",
        frameworks: "Frameworks",
        aiSystems: "AI & Systems",
        delivery: "Testing & Delivery",
        additional: "Additional",
      },
    },
  },
  french: {
    suffix: "_fr",
    typstFile: "resume.fr.typ",
    pdfFile: "payton-pei-resume-fr.pdf",
    labels: {
      summary: "Résumé",
      education: "Formation",
      workExperience: "Expérience",
      projects: "Projets sélectionnés",
      research: "Recherche",
      skills: "Compétences",
      present: "Présent",
      skillGroups: {
        languages: "Langages",
        frameworks: "Frameworks",
        aiSystems: "IA & systèmes",
        delivery: "Tests & livraison",
        additional: "Complémentaire",
      },
    },
  },
  chinese: {
    suffix: "_cn",
    typstFile: "resume.zh.typ",
    pdfFile: "payton-pei-resume-zh.pdf",
    labels: {
      summary: "概述",
      education: "教育经历",
      workExperience: "工作经历",
      projects: "精选项目",
      research: "研究",
      skills: "技能",
      present: "至今",
      skillGroups: {
        languages: "语言",
        frameworks: "框架",
        aiSystems: "AI 与系统",
        delivery: "测试与交付",
        additional: "补充",
      },
    },
  },
};

const typstDir = path.join(__dirname, "..", "typst");

const stripProtocol = (value = "") => value.replace(/^https?:\/\//, "").replace(/\/$/, "");

const escapeTypstString = (value = "") =>
  String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');

const escapeTypstInline = (value = "") =>
  String(value)
    .replace(/\\/g, "\\\\")
    .replace(/#/g, "\\#")
    .replace(/\$/g, "\\$")
    .replace(/\*/g, "\\*")
    .replace(/_/g, "\\_")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]");

const typstString = (value = "") => `"${escapeTypstString(value)}"`;

const normalizeWhitespace = (value = "") => value.replace(/\s+/g, " ").trim();

const splitSentences = (value = "") =>
  normalizeWhitespace(value)
    .split(/(?<=[.!?])\s+|(?<=[。！？])/)
    .map((sentence) => escapeTypstInline(sentence.trim()))
    .filter(Boolean);

const renderBulletList = (items) =>
  `#align(left)[\n${items.map((item) => `- ${item}`).join("\n")}\n]`;

const parseRequestedLanguages = () => {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    return SUPPORTED_LANGUAGES;
  }

  const requested = args
    .flatMap((arg) => (arg.startsWith("--lang=") ? arg.slice(7).split(",") : [arg]))
    .map((arg) => arg.trim().toLowerCase())
    .filter(Boolean);

  if (requested.includes("all")) {
    return SUPPORTED_LANGUAGES;
  }

  const uniqueLanguages = [...new Set(requested)];

  uniqueLanguages.forEach((language) => {
    if (!SUPPORTED_LANGUAGES.includes(language)) {
      throw new Error(
        `Unsupported language: ${language}. Expected one of ${SUPPORTED_LANGUAGES.join(", ")}.`,
      );
    }
  });

  return uniqueLanguages;
};

const getLocalizedText = (entry, baseKey, language) => {
  const suffix = localeConfig[language].suffix;
  const localizedKey = `${baseKey}${suffix}`;
  const localizedValue = (suffix ? entry[localizedKey] : undefined) ?? entry[baseKey];

  return typeof localizedValue === "string" ? localizedValue : "";
};

const getLocalizedDateValue = (value, language) => {
  if (!value) {
    return null;
  }

  return value === "Present" ? localeConfig[language].labels.present : value;
};

const renderDates = (language, start, end) => {
  const localizedStart = getLocalizedDateValue(start, language);
  const localizedEnd = getLocalizedDateValue(end, language);

  if (localizedStart && localizedEnd) {
    return `dates-helper(start-date: ${typstString(localizedStart)}, end-date: ${typstString(localizedEnd)})`;
  }

  if (localizedStart) {
    return typstString(localizedStart);
  }

  return typstString("");
};

const findSocial = (name) =>
  resume.contact.social.find((item) => item.name === name)?.url ?? "";

const github = stripProtocol(findSocial("GitHub"));
const personalSite = stripProtocol(resume.personalWebsiteUrl);
const showPersonalSite = personalSite && personalSite !== github;

const renderEducation = (language) =>
  resume.education
    .slice()
    .map(
      (entry) => `#edu(\n  institution: ${typstString(getLocalizedText(entry, "school", language))},\n  location: ${typstString(
        getLocalizedText(entry, "location", language),
      )},\n  dates: ${renderDates(language, entry.start, getLocalizedText(entry, "end", language))},\n  degree: ${typstString(
        getLocalizedText(entry, "degree", language),
      )},\n)`,
    )
    .join("\n\n");

const renderWork = (language) =>
  resume.work
    .slice()
    .map((entry) => {
      const bullets = splitSentences(getLocalizedText(entry, "description", language));

      return `#work(\n  title: ${typstString(getLocalizedText(entry, "title", language))},\n  location: ${typstString(
        getLocalizedText(entry, "location", language),
      )},\n  company: ${typstString(entry.company)},\n  dates: ${renderDates(language, entry.start, entry.end)},\n)\n${renderBulletList(bullets)}\n#v(0.28em)`;
    })
    .join("\n");

const renderProjects = (language) => {
  const projects = resume.projects.filter((entry) => entry.includeInPdf !== false)
    .filter((entry) => entry.status === 1)
    .slice();

  return projects
    .map((entry, index) => {
      const localizedDescription = getLocalizedText(entry, "description", language);
      const descriptions = splitSentences(localizedDescription);
      const urlLine = entry.link?.href ? `\n  url: ${typstString(stripProtocol(entry.link.href))},` : "";
      const repositoryLink = entry.repositoryUrl
        ? `#block(above: 0.22em, below: 0.22em)[#link(${typstString(entry.repositoryUrl)})[#text(size: 0.92em, ${typstString(entry.repositoryUrl)})]]\n`
        : "";
      // Explicit inter-block spacing keeps project blocks from running together
      // now that heading rules no longer provide implicit vertical rhythm.
      const leadSpace = index === 0 ? "" : "#v(0.32em)\n";
      return `${leadSpace}#project(\n  name: ${typstString(getLocalizedText(entry, "title", language))},${urlLine}\n)\n${repositoryLink}${renderBulletList(descriptions)}\n#v(0.3em)`;
    })
    .join("\n");
};

const renderResearch = (language) =>
  resume.research
    .slice()
    .reverse()
    .map((entry) => {
      // Chinese runs longer per sentence, so it keeps two bullets to stay legible.
      const bullets = splitSentences(getLocalizedText(entry, "description", language)).slice(
        0,
        language === "chinese" ? 2 : 1,
      );

      return `#extracurriculars(\n  activity: ${typstString(getLocalizedText(entry, "title", language))},\n  dates: ${renderDates(
        language,
        entry.start,
        entry.end,
      )},\n)\n${renderBulletList(bullets)}\n#v(0.28em)`;
    })
    .join("\n");

const skillGroups = [
  {
    labelKey: "languages",
    values: ["Python", "TypeScript", "JavaScript", "Rust", "Swift", "Kotlin", "C++", "Java", "Bash"],
  },
  {
    labelKey: "frameworks",
    values: ["React", "Next.js", "Node.js", "Tauri 2", "SwiftUI", "Jetpack Compose", "Firebase", "Tailwind CSS"],
  },
  {
    labelKey: "aiSystems",
    values: ["PyTorch", "Transformers", "PEFT/TRL", "QLoRA", "MLX", "LLM APIs", "Tool Calling", "MCP", "SQLite"],
  },
  {
    labelKey: "delivery",
    values: ["PyTest", "Vitest", "Playwright", "GoogleTest", "Jenkins", "Docker"],
  },
];

const renderSkills = (language) => {
  const { skillGroups: skillLabels } = localeConfig[language].labels;
  const groupedValues = new Set();
  const lines = skillGroups
    .map(({ labelKey, values }) => {
      const presentValues = values.filter((value) => resume.skills.includes(value));

      presentValues.forEach((value) => groupedValues.add(value));

      if (presentValues.length === 0) {
        return null;
      }

      return `- *${skillLabels[labelKey]}*: ${escapeTypstInline(presentValues.join(", "))}`;
    })
    .filter(Boolean);

  const remaining = resume.skills.filter((value) => !groupedValues.has(value));

  if (remaining.length > 0) {
    lines.push(`- *${skillLabels.additional}*: ${escapeTypstInline(remaining.join(", "))}`);
  }

  return lines.join("\n");
};

const renderResume = (language) => {
  const { labels, typstFile, pdfFile } = localeConfig[language];
  const outputPath = path.join(typstDir, typstFile);
  const lines = [
    "// Generated from src/data/resume-content.json by scripts/generate-resume-typst.cjs.",
    `// Language: ${language}`,
    `// PDF output: public/${pdfFile}`,
    "// Do not edit this file by hand.",
    '#import "@preview/basic-resume:0.2.9": *',
    "",
    `#let name = ${typstString(getLocalizedText(resume, "name", language))}`,
    `#let location = ${typstString(getLocalizedText(resume, "location", language))}`,
    `#let email = ${typstString(resume.contact.email)}`,
    "",
    "#show: resume.with(",
    "  author: name,",
    "  location: location,",
    "  email: email,",
    `  phone: ${typstString(resume.contact.tel)},`,
    '  accent-color: "#000000",',
    '  font: ("Noto Sans", "Noto Sans CJK SC"),',
    '  paper: "a4",',
    `  lang: ${typstString({ english: "en", french: "fr", chinese: "zh" }[language])},`,
    `  font-size: ${language === "french" ? 10.25 : 10.5}pt,`,
    "  author-position: left,",
    "  personal-info-position: left,",
    ")",
    "",
    "#set par(justify: false, leading: 0.44em, spacing: 0.48em)",
    "// basic-resume pulls the section rule up with pad(bottom: -10pt), which collides with CJK.",
    "#let section(title) = block(above: 0.85em, below: 0.5em)[",
    '  #text(weight: "bold", size: 1.05em)[#title]',
    "  #v(0.32em)",
    "  #line(length: 100%, stroke: 0.5pt)",
    "]",
    `#link(${typstString(findSocial("GitHub"))})[GitHub: ${escapeTypstInline(github.replace(/^github\.com\//, ""))}] | #link(${typstString(findSocial("LinkedIn"))})[LinkedIn]${showPersonalSite ? ` | #link(${typstString(resume.personalWebsiteUrl)})[${escapeTypstInline(personalSite)}]` : ""}`,
    "",
    `#section(${typstString(labels.summary)})`,
    "",
    escapeTypstInline(getLocalizedText(resume, "summary", language)),
    "",
    `#section(${typstString(labels.education)})`,
    "",
    renderEducation(language),
    "",
    `#section(${typstString(labels.workExperience)})`,
    "",
    renderWork(language),
    "",
    `#section(${typstString(labels.projects)})`,
    "",
    renderProjects(language),
    "",
    ...(resume.research.length > 0
      ? [
          `#section(${typstString(labels.research)})`,
          "",
          renderResearch(language),
          "",
        ]
      : []),
    `#section(${typstString(labels.skills)})`,
    "",
    renderSkills(language),
    "",
  ];

  fs.writeFileSync(outputPath, `${lines.join("\n")}\n`, "utf8");

  return outputPath;
};

fs.mkdirSync(typstDir, { recursive: true });

const generatedFiles = parseRequestedLanguages().map((language) => renderResume(language));

generatedFiles.forEach((filePath) => {
  console.log(`Generated ${path.relative(process.cwd(), filePath)}`);
});
