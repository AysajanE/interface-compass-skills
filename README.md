# Interface Compass

Portable agent skills for deliberate, production-minded frontend design.

Interface Compass helps AI coding agents turn rough briefs, screenshots, and existing interfaces into sharper product surfaces. The pack is intentionally original: it uses its own vocabulary, workflows, scripts, and review rubrics rather than copying another skill repository.

## Install

Install every skill after you publish this repository:

```bash
npx skills add https://github.com/thanhaq/interface-compass-skills
```

Install one skill by name:

```bash
npx skills add https://github.com/thanhaq/interface-compass-skills --skill "interface-quality-audit"
```

## Skills

| Skill | Install name | Use it when |
| --- | --- | --- |
| Brief to Interface | `brief-to-interface` | Turn a product idea into screen strategy, visual direction, and acceptance checks. |
| Design System Starter | `design-system-starter` | Create practical tokens, component contracts, and styling migration plans. |
| Reference to Implementation | `reference-to-implementation` | Convert screenshots, mockups, or visual references into frontend code without copying protected assets. |
| Motion and Interaction | `motion-and-interaction` | Add purposeful motion, state transitions, gestures, and reduced-motion support. |
| Product Surface Copy | `product-surface-copy` | Improve labels, empty states, errors, success messages, and in-product voice. |
| Interface Quality Audit | `interface-quality-audit` | Review an existing UI and prioritize fixes for layout, hierarchy, polish, and accessibility. |
| Shipshape Frontend | `shipshape-frontend` | Run final responsive, accessibility, content-fit, and release-readiness checks. |

## Quick Start

Use the pack as a sequence:

```text
Use $brief-to-interface to turn this SaaS dashboard idea into a UI direction.
Use $design-system-starter to create tokens and component contracts from that direction.
Use $reference-to-implementation to match these attached screenshots without copying assets.
Use $interface-quality-audit after implementation and fix the top issues.
Use $shipshape-frontend before release.
```

## Quality Bar

Interface Compass is built around five repeatable checks:

- The first viewport reveals the actual product, object, workflow, or data.
- Layout choices follow the user's job, not a generic template.
- Typography, spacing, and color roles create visible hierarchy.
- Motion explains state changes and respects reduced-motion users.
- Release checks include responsive views, keyboard flows, empty states, and failure states.

## Repository Map

```text
skills/                 Agent skills, each with SKILL.md and optional resources
scripts/                Repository validation and index generation
examples/               Sample briefs and sample audit output
docs/                   Maintainer notes and design principles
.github/workflows/      CI validation
```

## Validate

```bash
npm run validate
```

The validator checks skill frontmatter, install names, `agents/openai.yaml`, missing TODOs, and accidental copied naming from the benchmark repository.

## License

MIT. See [LICENSE](LICENSE).
