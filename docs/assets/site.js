const examples = {
  brief: {
    prompt: `Use $brief-to-interface to turn this idea into a first-screen UI direction:
A calm dashboard for a small architecture studio to track proposals, site visits, deadlines, and references.`,
    result: `Product intent:
Help the studio see the next proposal risk and the evidence needed to move work forward.

First viewport:
Deadline rail, active proposal board, and evidence drawer.

Acceptance checks:
The next deadline is visible without scrolling.
Cards stay stable when status labels change.
Keyboard users can open a proposal and add a note.`
  },
  audit: {
    prompt: `Use $interface-quality-audit to review this dashboard screenshot and React source.
Return only P1/P2 issues with concrete fixes.`,
    result: `P1 - The next deadline is hidden below the fold
Evidence:
The first viewport shows generic metrics while deadlines start after scrolling.

Fix:
Move the deadline rail into the first viewport and pin the next deadline above the board.

Verification:
At 1366x768, the next deadline is visible without scrolling.`
  },
  ship: {
    prompt: `Use $shipshape-frontend before release.
Verify responsive layout, keyboard flow, reduced motion, loading, empty, and error states.`,
    result: `Verified:
Build script, validation script, desktop layout, mobile layout, focus-visible styles, reduced-motion handling.

Fixed:
Long labels no longer resize cards.
Icon-only controls now have accessible labels.
Empty state now gives one concrete next action.

Remaining risk:
No automated visual regression test yet.`
  }
};

const tabs = document.querySelectorAll(".skill-tab");
const promptPreview = document.querySelector("#prompt-preview");
const resultPreview = document.querySelector("#result-preview");

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const key = tab.dataset.skill;
    const example = examples[key];
    if (!example) return;

    for (const current of tabs) {
      current.classList.toggle("active", current === tab);
      current.setAttribute("aria-selected", String(current === tab));
    }

    promptPreview.textContent = example.prompt;
    resultPreview.textContent = example.result;
  });
}

const copyButton = document.querySelector("[data-copy]");
copyButton?.addEventListener("click", async () => {
  const value = copyButton.dataset.copy || "";
  try {
    await navigator.clipboard.writeText(value);
    copyButton.textContent = "Copied";
    copyButton.dataset.copied = "true";
    window.setTimeout(() => {
      copyButton.textContent = "Copy install";
      copyButton.dataset.copied = "false";
    }, 1800);
  } catch {
    copyButton.textContent = value;
  }
});

