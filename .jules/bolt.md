## 2024-05-23 - React.memo Optimization in Chat

**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.

## 2026-01-29 - Stable Callbacks for List Items

**Learning:** React.memo on list items is ineffective if parent passes callbacks that depend on changing state (like input value).
**Action:** Refactor callbacks to accept dynamic values as arguments rather than closing over state. This allows the callback to be memoized with empty dependencies `[]`, ensuring prop stability for all list items.

## 2026-01-30 - Localizing High-Frequency State

**Learning:** Even with `React.memo`, lifting state (like input values) to a parent component causes the parent to re-render on every keystroke. This triggers reconciliation for all children, even if they don't update.
**Action:** Move high-frequency state (typing, timers) down to the leaf component or a dedicated wrapper component to prevent parent re-renders completely.
