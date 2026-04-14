# HereCRM PWA (Frontend)

The HereCRM Progressive Web App is a modern, responsive React interface for service professionals to manage their business, view schedules, and interact with the CRM beyond the text interface.

## 🚀 Key Features
- **Dashboard & Stats**: Real-time business metrics and recent activity.
- **Pipeline Visualizer**: Drag-and-drop or visual overview of sales stages.
- **Service Catalog**: Manage items, services, and pricing.
- **Team Management**: Coordinate and assign tasks to employees.
- **Live Maps**: Integration with Leaflet and Geoapify for job locations and tracking.

---

## 🏗️ Architecture
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS 4
- **State & Router**: React Router 7
- **Auth**: Clerk
- **Maps**: React-Leaflet
- **Testing**: `vitest` and Playwright (E2E)

---

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Configure environment**:
   Create a `.env` file from the `.env.example`. Key secrets include:
   - `VITE_CLERK_PUBLISHABLE_KEY`
   - `VITE_API_BASE_URL` (usually `http://localhost:8000/api/v1/pwa` locally, or the full deployed backend URL in production)
   - `VITE_API_URL` is still accepted as a legacy alias, but new deployments should use `VITE_API_BASE_URL`

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🧪 Testing

```bash
npm run test           # Vitest unit tests
npm run test:e2e       # Playwright E2E tests
```

---

## 📄 License
Internal Project - All Rights Reserved.
