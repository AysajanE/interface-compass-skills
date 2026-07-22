# Contributing

Thanks for improving Interface Compass.

## Skill Standards

- Keep `SKILL.md` concise and procedural.
- Put detailed rubrics, examples, and checklists in `references/`.
- Keep frontmatter limited to `name` and `description`.
- Run `npm run validate` before opening a pull request.
- Avoid borrowed phrasing, branding, examples, or assets from other repositories.

## Adding A Skill

1. Create `skills/<install-name>/SKILL.md`.
2. Add `skills/<install-name>/agents/openai.yaml`.
3. Add only the resources that the skill actually needs.
4. Run `npm run index` and `npm run validate`.

