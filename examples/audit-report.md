# Example Audit Shape

## Findings

1. P1 - The dashboard hides the next deadline below the fold on laptop screens.
2. P2 - Primary and secondary actions use identical visual weight.
3. P2 - Cards resize when status labels change length.
4. P3 - Empty states explain features instead of helping the user start.

## Repair Plan

1. Move the deadline rail into the first viewport and make it sortable.
2. Reserve the strongest fill for the next action only.
3. Give status labels fixed inline dimensions and truncate long names.
4. Replace explanatory empty text with a short action and one concrete example.

