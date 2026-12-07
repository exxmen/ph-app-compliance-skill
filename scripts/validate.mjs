import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const errors = [];

const requiredFiles = [
  "LICENSE",
  "DISCLAIMER.md",
  "README.md",
  "skills/ph-app-compliance/SKILL.md",
  "skills/ph-app-compliance/references/consent-and-dti.md",
  "skills/ph-app-compliance/references/eopt-invoicing.md",
  "skills/ph-app-compliance/references/licensing-triggers.md",
];

for (const rel of requiredFiles) {
  const full = join(root, rel);
  if (!existsSync(full) || statSync(full).size === 0) {
    errors.push(`Missing or empty required file: ${rel}`);
  }
}

const skillPath = join(root, "skills/ph-app-compliance/SKILL.md");
if (existsSync(skillPath)) {
  const skillText = readFileSync(skillPath, "utf8");
  const fmMatch = skillText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    errors.push("skills/ph-app-compliance/SKILL.md is missing YAML frontmatter.");
  } else {
    const fm = fmMatch[1];
    if (!/^name:\s*ph-app-compliance\s*$/m.test(fm)) {
      errors.push("Frontmatter must declare 'name: ph-app-compliance'.");
    }
    if (!/^description:\s*\S+/m.test(fm)) {
      errors.push("Frontmatter must declare a non-empty 'description'.");
    }
  }
}

function walkMarkdown(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMarkdown(full));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

const mdFiles = walkMarkdown(root);
const linkRe = /\[[^\]]*\]\(([^)]+)\)/g;
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

for (const file of mdFiles) {
  const text = readFileSync(file, "utf8");
  const relFile = file.slice(root.length + 1);
  const lines = text.split(/\r?\n/);

  lines.forEach((line, idx) => {
    if (line.includes("\u2014")) {
      errors.push(`${relFile}:${idx + 1}: contains em dash character.`);
    }
    if (emojiRe.test(line)) {
      errors.push(`${relFile}:${idx + 1}: contains decorative emoji.`);
    }
  });

  for (const match of text.matchAll(linkRe)) {
    const target = match[1].split("#")[0].trim();
    if (!target || /^(https?:|mailto:)/i.test(target)) continue;
    const resolved = resolve(dirname(file), target);
    if (!existsSync(resolved)) {
      errors.push(`${relFile}: broken relative link '${match[1]}'.`);
    }
  }
}

if (errors.length > 0) {
  console.error("Validation failed:");
  for (const err of errors) console.error(`- ${err}`);
  process.exit(1);
}

console.log(`Validated ${mdFiles.length} markdown files and ${requiredFiles.length} required files. All checks passed.`);
