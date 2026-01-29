## 2024-05-23 - Testing Accessible Names
**Learning:** Existing tests were querying buttons by their icon text (e.g., `getByText('arrow_back')`), which relies on implementation details rather than the accessible experience.
**Action:** When adding `aria-label` to icon-only buttons, update tests to use `getByRole('button', { name: /.../ })` to verify the accessible name is correctly exposed to screen readers.
