# Palette's UX Journal

## 2026-01-29 - Icon-Only Button Accessibility Gap
**Learning:** Multiple core navigation components (Header, BottomNav, QuickActions) used icon-only buttons without `aria-label`, relying solely on visual icons.
**Action:** When creating new icon-only buttons, always include `aria-label`. Use `getByRole('button', { name: "Label" })` in tests to enforce this.
