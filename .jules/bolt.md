## 2024-05-23 - React.memo Optimization in Chat

**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.

## 2026-01-29 - Stable Callbacks for List Items

**Learning:** React.memo on list items is ineffective if parent passes callbacks that depend on changing state (like input value).
**Action:** Refactor callbacks to accept dynamic values as arguments rather than closing over state. This allows the callback to be memoized with empty dependencies `[]`, ensuring prop stability for all list items.

## 2026-02-14 - List Optimization via Component Extraction

**Learning:** Extracting list items into memoized components (JobCard) and ensuring parent callbacks are stable (useCallback) effectively prevents O(N) re-renders when only one item changes or parent state updates.
**Action:** When refactoring large screens with lists (like ScheduleScreen), prioritize extracting list items and their dependencies (like DistanceInfo) to isolated components to leverage React.memo and useMemo efficiently.
