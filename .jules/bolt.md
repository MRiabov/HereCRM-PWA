## 2024-05-23 - React.memo Optimization in Chat

**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.

## 2026-01-29 - Stable Callbacks for List Items

**Learning:** React.memo on list items is ineffective if parent passes callbacks that depend on changing state (like input value).
**Action:** Refactor callbacks to accept dynamic values as arguments rather than closing over state. This allows the callback to be memoized with empty dependencies `[]`, ensuring prop stability for all list items.
## 2025-02-12 - [Localized Keystroke State to Prevent O(N) Re-renders]
**Learning:** React.memo() does not prevent a parent component from re-evaluating its entire tree or mapping over lists. Even if children are memoized, if the parent holds the keystroke state (like `editContent`), every keystroke triggers O(N) prop shallow compares. Moving keystroke state down to the localized child (`ChatMessage`) ensures 0 parent re-renders and cuts main thread blocking time significantly.
**Action:** Always localize form/input states to the smallest component possible instead of hoisting them to a parent array-mapping component unless strictly necessary.
