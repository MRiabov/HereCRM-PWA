## 2024-05-23 - React.memo Optimization in Chat
**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.
