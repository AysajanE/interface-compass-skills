# Showcase

Use these examples to understand how Interface Compass changes an agent's frontend work from generic execution to product-aware decisions.

## 1. Brief To Interface

Prompt:

```text
Use $brief-to-interface to turn this into a UI direction:
A calm dashboard for a small architecture studio that tracks active proposals, presentation deadlines, site visit notes, and design references.
```

Expected shape:

```text
Audience:
Studio founders and project leads who need to decide what deserves attention today.

Primary job:
Move proposals toward presentation without losing notes, reference images, and deadline context.

Composition mode:
Command Center with a Working Canvas secondary view.

First viewport:
Deadline rail, active proposal board, and evidence drawer.

Non-goals:
No marketing hero, no decorative card-heavy homepage, no oversized generic dashboard widgets.
```

Why it helps:

- The agent now has layout strategy and product constraints before editing code.
- The first viewport is anchored to the studio's daily job.
- The acceptance checks make the design verifiable.

## 2. Interface Quality Audit

Prompt:

```text
Use $interface-quality-audit to review this dashboard screenshot and React source. Return only P1/P2 issues with concrete fixes.
```

Expected shape:

```text
P1 - The next deadline is hidden below the fold on laptop screens
Evidence:
The first viewport shows a welcome panel and generic metrics, while deadlines start after scrolling.
Impact:
The user misses the one piece of information that makes the dashboard worth opening.
Fix:
Move the deadline rail into the first viewport and pin the next deadline above the proposal board.
Verification:
At 1366x768, the next deadline is visible without scrolling.
```

Why it helps:

- Findings are prioritized by user impact instead of style preference.
- Each issue includes a verification step.
- The repair plan can become implementation tasks immediately.

## 3. Shipshape Frontend

Prompt:

```text
Use $shipshape-frontend before release. Verify responsive layout, keyboard flow, reduced motion, loading, empty, and error states.
```

Expected shape:

```text
Verified:
Build script, validation script, desktop screenshot, mobile screenshot, focus-visible styles, reduced-motion handling.

Fixed:
Long status labels no longer resize proposal cards.
Icon-only filter button now has an accessible label and tooltip.
Empty state now gives a concrete next action.

Remaining risk:
No automated visual regression test yet.
```

Why it helps:

- The agent reports what was actually checked.
- Unverified items stay visible instead of being hand-waved.
- Release polish becomes a repeatable habit.

