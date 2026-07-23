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

## 4. Forward Test: Incident Escalation Form

This forward test used the same realistic prompt for two planning passes. The
baseline pass received no Interface Compass instructions; the second pass
explicitly used `$brief-to-interface`. The comparison was made before
implementation so it measures planning decisions rather than coding speed.

Prompt:

```text
Add an escalation form to an incident-management dashboard. An on-call lead
must choose a severity, owner, and responders, write a summary, and submit it
from desktop or mobile.
```

### Without Interface Compass

The baseline proposed a centered modal, a two-column desktop form that stacks
on mobile, required-field validation, a submit button, and a success toast. It
named the controls but did not decide which incident context must stay visible,
how keyboard focus should behave, or how a user recovers from a failed submit.
Its acceptance criterion was only that the form "works on desktop and mobile."

### With $brief-to-interface

The skill reframed the task as a compact Guided Flow under time pressure. It
identified the escalation record as the core artifact and kept the incident
title, current status, and elapsed time visible above the form. Severity and
owner came first, responders used a searchable multi-select, and the summary
followed with a short operational prompt instead of placeholder-only guidance.
On narrow screens the fields became one column and the submit action remained
reachable without covering validation messages.

It also produced observable checks:

- At 1366 by 768, incident identity, severity, owner, and the primary action are
  visible without scrolling.
- Tab order follows the visual order, focus moves to the error summary after an
  invalid submit, and every error is associated with its field.
- A failed request preserves every entered value and offers a retry action.
- At 320 CSS pixels wide, no field or action causes horizontal scrolling.

### What Improved

- **Specificity and layout:** the second pass established an information
  hierarchy around incident context instead of merely choosing a modal and
  breakpoints.
- **Accessibility:** keyboard flow, focus recovery, field-error association,
  and a measurable narrow-screen check became part of acceptance.
- **State handling:** loading, failure, retry, and value preservation were
  explicit rather than left for implementation.
- **Verification:** "responsive" became four browser-checkable outcomes.

### Limitations

- The skill could not resolve who may escalate or which severity transitions
  are allowed; the prompt missed permissions and policy context, so those
  questions still require a product decision.
- Its required visual-system and multi-breakpoint notes felt stricter than this
  single-form task needed.
- Voice guidance improved the summary prompt, but the skill was too vague to
  produce final labels, helper text, and error copy. A follow-up with
  `$product-surface-copy` would still be useful.
- It suggested focus, loading, and error behavior, but did not name assistive
  technology or browser targets for release testing.
