## 2024-05-23 - React.memo Optimization in Chat

**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.

## 2026-01-29 - Stable Callbacks for List Items

**Learning:** React.memo on list items is ineffective if parent passes callbacks that depend on changing state (like input value).
**Action:** Refactor callbacks to accept dynamic values as arguments rather than closing over state. This allows the callback to be memoized with empty dependencies `[]`, ensuring prop stability for all list items.

## 2026-01-30 - Chat Tool Lazy Loading

**Learning:** `ChatToolCard` imported 30+ components statically, causing huge initial bundle for `ChatScreen` even though only 1-2 tools are used per session. Also, static analysis tests for imports need to be updated to support `React.lazy`.
**Action:** Use `React.lazy` and `Suspense` with a `CardSkeleton` fallback for widget/tool registries. Ensure tests use regex that supports dynamic imports.
