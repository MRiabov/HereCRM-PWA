## 2024-05-23 - React.memo Optimization in Chat

**Learning:** Extracting list items into memoized components is a key pattern for chat applications to prevent O(N) re-renders on every keystroke. However, ensuring stable props (using `useCallback`) is critical, otherwise the memoization is useless.
**Action:** When optimizing lists, always verify prop stability and check if any parent state (like input value) is unnecessarily passed to all children.

## 2026-01-29 - Stable Callbacks for List Items

**Learning:** React.memo on list items is ineffective if parent passes callbacks that depend on changing state (like input value).
**Action:** Refactor callbacks to accept dynamic values as arguments rather than closing over state. This allows the callback to be memoized with empty dependencies `[]`, ensuring prop stability for all list items.

## 2026-02-12 - Recreating Arrays / Filtering During Renders
**Learning:** Re-creating constant arrays and running `Array.prototype.filter` inside the render body of a globally rendered component (like `QuickActions`) adds unnecessary overhead to every single state change and re-render. In React, placing constants outside the component and memoizing derived lists is an easy way to avoid this `O(N)` cost on every render cycle.
**Action:** Extract static data arrays outside of component bodies. When calculating derived arrays using `filter` or `map` that depend on props/context, wrap them in `useMemo` so that they only re-evaluate when their specific dependencies change.
