## 2025-05-15 - Icon-Only Button Accessibility Pattern
**Learning:** The application frequently uses icon-only buttons (using Material Icons) for key navigation and actions without providing accessible names (`aria-label`). This affects screen reader users who only hear "link" or nothing meaningful.
**Action:** Always check `aria-label` when encountering buttons or links that only contain an icon, especially in high-traffic components like Navigation and Headers.
