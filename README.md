# Interface Compass

[![Validate skills](https://github.com/thanhaq/interface-compass-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/thanhaq/interface-compass-skills/actions/workflows/validate.yml)
[![Release](https://img.shields.io/github/v/release/thanhaq/interface-compass-skills?display_name=tag)](https://github.com/thanhaq/interface-compass-skills/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Portable agent skills for deliberate, production-minded frontend design.

Interface Compass helps AI coding agents turn rough briefs, screenshots, and existing interfaces into sharper product surfaces. It gives your agent a repeatable design workflow: clarify the product, create a small design system, translate references safely, refine motion and copy, audit quality, then run a release pass.

[Live landing page](https://thanhaq.github.io/interface-compass-skills/) | [Feedback discussion](https://github.com/thanhaq/interface-compass-skills/discussions/1) | [v0.1.0 release](https://github.com/thanhaq/interface-compass-skills/releases/tag/v0.1.0)

![Interface Compass workflow](docs/assets/interface-compass-workflow.svg)

## Why People Use It

- Make AI-built frontends feel product-specific instead of template-shaped.
- Give agents a clear design process before they start changing code.
- Review screenshots and source with concrete, prioritized findings.
- Add practical UI polish: states, copy, motion, responsiveness, and accessibility.
- Keep the pack portable: each skill is plain Markdown plus optional scripts and references.

## Install

Install every skill:

```bash
npx skills add https://github.com/thanhaq/interface-compass-skills
```

Install one skill by name:

```bash
npx skills add https://github.com/thanhaq/interface-compass-skills --skill "interface-quality-audit"
```

## Try It Fast

Paste one of these into Codex or another compatible skill runner:

```text
Use $brief-to-interface to turn this idea into a first-screen UI direction:
A calm dashboard for a small architecture studio to track proposals, site visits, deadlines, and design references.
```

```text
Use $interface-quality-audit to review this React dashboard and return only P1/P2 issues with fixes I can implement today.
```

```text
Use $shipshape-frontend to run a final responsive, accessibility, content-fit, and state coverage pass before release.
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

## Example Output

Input brief:

```text
A small architecture studio needs a web app for active proposals, presentation deadlines, site visit notes, and design references.
```

Condensed output from `brief-to-interface`:

```text
Product intent:
Help a small studio see the next proposal risk and the evidence needed to move work forward.

Composition mode:
Command Center with a Working Canvas secondary view.

First viewport:
Left deadline rail, center proposal board, right evidence drawer for notes and references.

Design direction:
Calm operational density, precise spacing, architectural neutrals, strong deadline states, restrained motion for drawer and status transitions.

Acceptance checks:
The next deadline is visible on laptop without scrolling.
Proposal cards do not resize when status labels change.
Keyboard users can open a proposal, add a note, and return to the board.
```

See [docs/showcase.md](docs/showcase.md) for more before/after examples.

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

The validator checks skill frontmatter, install names, `agents/openai.yaml`, missing TODOs, and accidental borrowed naming or placeholder content.

## Feedback Wanted

This pack is intentionally small and testable. Useful feedback includes:

- A frontend prompt where the skill helped.
- A prompt where it produced generic or weak design direction.
- A screenshot audit that missed something important.
- A framework or workflow you want covered next.

Open a [feedback issue](https://github.com/thanhaq/interface-compass-skills/issues/new/choose) or start a [discussion](https://github.com/thanhaq/interface-compass-skills/discussions). If the pack improves your agent's frontend work, starring the repo helps other builders find it.

## License

MIT. See [LICENSE](LICENSE).
