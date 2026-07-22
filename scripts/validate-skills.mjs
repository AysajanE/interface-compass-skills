#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const skillsDir = path.join(root, "skills");
const forbiddenTerms = [
  "taste" + "-skill",
  "taste" + "skill",
  "Leon" + "xlnx",
  "anti" + "-slop"
];
const forbidden = new RegExp(`\\b(${forbiddenTerms.join("|")})\\b`, "i");
const allowedFrontmatterKeys = new Set(["name", "description"]);
const errors = [];
const warnings = [];

function read(file) {
  return readFileSync(file, "utf8");
}

function parseFrontmatter(file) {
  const text = read(file);
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) {
    errors.push(`${file}: missing YAML frontmatter`);
    return { data: {}, body: text };
  }

  const data = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!field) {
      errors.push(`${file}: invalid frontmatter line "${rawLine}"`);
      continue;
    }
    const key = field[1];
    let value = field[2].trim();
    value = value.replace(/^["'](.*)["']$/, "$1");
    data[key] = value;
    if (!allowedFrontmatterKeys.has(key)) {
      errors.push(`${file}: unsupported frontmatter key "${key}"`);
    }
  }

  return { data, body: text.slice(match[0].length), text };
}

function walk(dir, collected = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".tools", "node_modules", "dist", "coverage"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, collected);
    if (entry.isFile()) collected.push(full);
  }
  return collected;
}

if (!existsSync(skillsDir)) {
  errors.push("Missing skills/ directory");
} else {
  const skillFolders = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  if (skillFolders.length === 0) {
    errors.push("No skills found");
  }

  for (const folder of skillFolders) {
    const skillPath = path.join(skillsDir, folder);
    const skillFile = path.join(skillPath, "SKILL.md");
    const agentFile = path.join(skillPath, "agents", "openai.yaml");

    if (!existsSync(skillFile)) {
      errors.push(`${folder}: missing SKILL.md`);
      continue;
    }

    const { data, body, text } = parseFrontmatter(skillFile);
    if (data.name !== folder) {
      errors.push(`${skillFile}: frontmatter name must match folder "${folder}"`);
    }
    if (!data.description || data.description.length < 120) {
      errors.push(`${skillFile}: description should explain capability and trigger contexts`);
    }
    if (/\bTODO\b|\[TODO:/i.test(text)) {
      errors.push(`${skillFile}: contains TODO placeholder text`);
    }
    if (body.split(/\r?\n/).length > 500) {
      warnings.push(`${skillFile}: body is over 500 lines; consider moving detail to references/`);
    }
    if (!existsSync(agentFile)) {
      errors.push(`${folder}: missing agents/openai.yaml`);
    } else {
      const agent = read(agentFile);
      if (!agent.includes(`$${folder}`)) {
        errors.push(`${agentFile}: default_prompt should mention $${folder}`);
      }
      if (/\bTODO\b/i.test(agent)) {
        errors.push(`${agentFile}: contains TODO placeholder text`);
      }
    }
  }
}

for (const file of walk(root)) {
  if (!/\.(md|yaml|yml|mjs|json|sh)$/i.test(file)) continue;
  const text = read(file);
  if (forbidden.test(text)) {
    errors.push(`${file}: contains benchmark-specific naming or phrasing`);
  }
}

if (warnings.length) {
  console.warn("Warnings:");
  for (const warning of warnings) console.warn(`- ${path.relative(root, warning)}`);
}

if (errors.length) {
  console.error("Validation failed:");
  for (const error of errors) console.error(`- ${path.relative(root, error)}`);
  process.exit(1);
}

const count = existsSync(skillsDir)
  ? readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).length
  : 0;
console.log(`Interface Compass validation passed for ${count} skills.`);
