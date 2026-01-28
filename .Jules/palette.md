## 2026-01-28 - Icon-Only Button Accessibility Pattern
**Learning:** Core navigation and action buttons (Chat, Back, Profile, Quick Actions) were implemented as icon-only elements without ARIA labels, relying solely on visual icons (Material Icons) for context. This made them inaccessible to screen readers.
**Action:** Always verify icon-only buttons have `aria-label` or `title` attributes. For toggle buttons, ensure `aria-expanded` and `aria-haspopup` are also present to communicate state.
