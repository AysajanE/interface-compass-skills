#!/usr/bin/env node
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const skillsDir = path.join(root, "skills");

function parseSkill(file) {
  const text = readFileSync(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) throw new Error(`${file} is missing frontmatter`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!field) continue;
    data[field[1]] = field[2].trim().replace(/^["'](.*)["']$/, "$1");
  }
  return data;
}

const rows = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const data = parseSkill(path.join(skillsDir, entry.name, "SKILL.md"));
    return `| \`${data.name}\` | ${data.description} |`;
  })
  .sort();

const output = `# Skill Index

Generated source of truth for the current skill pack.

| Skill | Description |
| --- | --- |
${rows.join("\n")}
`;

writeFileSync(path.join(root, "SKILL_INDEX.md"), output);
console.log(`Wrote SKILL_INDEX.md with ${rows.length} skills.`);

