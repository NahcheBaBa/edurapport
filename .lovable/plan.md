# Persist quiz rewards

## What will change

- Keep the existing effort-based quiz rewards, but save signed-in learners’ reward progress to their account so it follows them across devices.
- Keep browser-only rewards for learners who are not signed in.
- Show the points awarded when a quiz is completed, while preventing the same quiz completion from paying its completion bonus twice.

## Technical details

- Add an owner-scoped Cloud rewards record with explicit Data API grants and row-level access rules.
- Hydrate and sync the existing rewards state without replacing valid account progress during initial loading.
- Keep the existing quiz links and award rules; add focused tests for quiz completion rewards and duplicate protection.