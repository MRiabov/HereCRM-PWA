## 2026-01-28 - [Accessible Buttons & Loading States]
**Learning:** Icon-only buttons (like "Close" or "Back") are common in this app but often lack `aria-label`, making them invisible to screen readers. Also, submit buttons often lack visual disabled states during loading, leading to potential double-submissions.
**Action:** Always add `aria-label` to icon-only buttons. Ensure submit buttons have `disabled={loading}` and visual feedback (opacity/cursor) during async operations.
