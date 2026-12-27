<div align="center">

<img src="public/logo-long.png" alt="Internova" width="280" />

<h3>University Internship &amp; Industry Matching Portal — Web Frontend</h3>

<p>
  Unified React portal connecting <strong>Students</strong>, <strong>Industry Partners</strong>, and <strong>University Admins</strong><br />
  for internships, collaborative projects, competitions, peer-learning seminars, and real-time notifications.
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="TailwindCSS 4" />
  <img src="https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/SignalR-10-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt="SignalR 10" />
  <img src="https://img.shields.io/badge/Deploy-Azure%20Static%20Web%20Apps-0078D4?style=flat-square&logo=microsoftazure&logoColor=white" alt="Azure Static Web Apps" />
</p>

<p>
  <a href="#features">Features</a> &nbsp;·&nbsp;
  <a href="#getting-started">Getting Started</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#routes">Routes</a> &nbsp;·&nbsp;
  <a href="#security">Security</a> &nbsp;·&nbsp;
  <a href="#cicd">CI/CD</a>
</p>

</div>

---

## Features

| Portal | Capabilities |
| :--- | :--- |
| **Public Discovery** | Landing page, browsable internships, university projects, competitions, peer-learning seminars, and breakout rooms |
| **Student Portal** | Application pipeline dashboard, KPI metrics, upcoming interviews, resume & academic profile management, breakout room creation, seminar voting |
| **Company Portal** | Internship posting CRUD, candidate pipeline & status updates, student profile review, interview scheduling |
| **Admin Portal** | Dedicated sidebar layout with platform analytics, company & internship approval workflows, project moderation, and settings |
| **Shared Account** | Personal profile & avatar upload, theme switching (Light / Dark / System), password management, account deletion, real-time SignalR notification center |

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI & Build** | [React](https://react.dev/) · [Vite](https://vitejs.dev/) | `19` · `6` | Component rendering, HMR, production bundling |
| **Routing** | [React Router DOM](https://reactrouter.com/) | `7` | Client-side routing & role-gated layouts |
| **Styling** | [TailwindCSS](https://tailwindcss.com/) | `4` | Utility-first styling & dark mode support |
| **Data & Realtime** | [Axios](https://axios-http.com/) · [SignalR](https://learn.microsoft.com/aspnet/core/signalr/) | `1` · `10` | REST API client & live notifications hub |
| **Forms & Validation** | [Formik](https://formik.org/) · [Yup](https://github.com/jquense/yup) | `2` · `1` | Structured form state & schema validation |
| **Charts & Icons** | [Recharts](https://recharts.org/) · [Lucide React](https://lucide.dev/) | `3` · `0.575` | Dashboard visualizations & iconography |
| **Auth Utilities** | [jwt-decode](https://github.com/auth0/jwt-decode) | `4` | Client-side JWT payload & expiry inspection |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **18+** (CI uses **Node 20**)
- npm **9+**
- Running instance of [`internova-backend`](../internova-backend) (default local URL: `http://localhost:5128`)

### Installation

```bash
git clone https://github.com/InternovaCSP/internova-frontend.git
cd internova-frontend
npm ci
```

### Environment Setup

Copy the template and configure the backend URL if not using the Vite dev proxy:

```bash
cp .env.example .env.local
```

```env
# .env.local (leave unset during local dev to use the built-in Vite /api proxy)
VITE_API_BASE_URL=http://localhost:5128
```

> **Tip:** `vite.config.js` proxies `/api/*` requests to `http://localhost:5128` automatically during `npm run dev`. Any browser-exposed variable must be prefixed with `VITE_`.

### Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start dev server at `http://localhost:5173` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the `dist/` production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## Architecture

Organized as a **modular monolith** under `src/modules/` with cross-cutting concerns isolated in `src/shared/`.

```mermaid
flowchart LR
  UI["Modules (account, admin, auth,<br/>company, competitions, internships,<br/>landing, projects, seminars, student)"]
  Shared["Shared Layer<br/>(components, context, hooks, layouts, utils)"]
  Client["Axios Client &amp; SignalR<br/>(src/shared/api/client.js)"]
  API["Internova Backend API<br/>(/api/* &amp; /api/hubs/notifications)"]

  UI --> Shared
  UI --> Client
  Shared --> Client
  Client --> API
```

<details>
<summary><strong>View Directory Structure</strong></summary>

```text
internova-frontend/
├── .github/workflows/
│   ├── azure-static-web-apps-orange-smoke-0b7a42500.yml   # Azure SWA deploy (main)
│   └── ci.yml                                             # Lint & build CI (main, develop)
├── public/
│   ├── staticwebapp.config.json                           # SPA routing fallback config
│   └── logo-*.png, favicon.png, video.mp4                 # Brand & media assets
├── src/
│   ├── modules/
│   │   ├── account/        # Profile, Settings, Notifications
│   │   ├── admin/          # Admin layout, Dashboard, Companies, Internships, Projects
│   │   ├── auth/           # Login & Register flows
│   │   ├── company/        # Company Dashboard & Applications management
│   │   ├── competitions/   # Browse & detail modals
│   │   ├── internships/    # Browse, filter, apply, create/edit listings
│   │   ├── landing/        # Landing & 404 pages
│   │   ├── projects/       # Browse, create, join projects
│   │   ├── seminars/       # Request & vote on peer-learning seminars
│   │   └── student/        # Student Dashboard & Breakout Rooms
│   ├── shared/
│   │   ├── api/            # client.js (Axios + auth interceptor), notifications.js
│   │   ├── components/     # navigation/ (TopNavbar, ProtectedRoute, NotificationBell) & ui/
│   │   ├── context/        # AuthContext, NotificationContext, ThemeContext
│   │   ├── hooks/          # useToast
│   │   ├── layouts/        # AppLayout, AuthLayout
│   │   └── utils/          # url.js (external URL & internal path validators)
│   ├── styles/index.css    # TailwindCSS v4 entry & typography
│   ├── App.jsx             # Route table & role guards
│   └── main.jsx            # Entry point
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

</details>

---

## Routes

| Route | Access | Page / Layout |
| :--- | :--- | :--- |
| `/` | Public | `LandingPage` |
| `/login`, `/register` | Public | `LoginPage`, `RegisterPage` (`AuthLayout`) |
| `/internships`, `/projects`, `/competitions` | Public | Discovery & listing pages |
| `/breakout-rooms`, `/seminars` | Public | Collaboration hubs |
| `/student/dashboard` | `Student` | `StudentDashboardPage` |
| `/company/dashboard` | `Company` | `CompanyDashboardPage` |
| `/company/create-internship` | `Company` | `CreateInternshipPage` |
| `/company/applications` | `Company` | `CompanyApplicationsPage` |
| `/profile`, `/settings`, `/notifications` | `Student`, `Company`, `Admin` | Account management pages |
| `/admin/dashboard` | `Admin` | `AdminDashboardPage` (`AdminLayout`) |
| `/admin/companies` | `Admin` | `AdminCompaniesPage` |
| `/admin/internships` | `Admin` | `AdminInternshipsPage` |
| `/admin/projects` | `Admin` | `AdminProjectsPage` |
| `/admin/settings` | `Admin` | `AdminSettingsPage` |
| `*` | Public | `NotFoundPage` |

---

## Security

- **API client & auth lifecycle** (`src/shared/api/client.js`, `src/shared/context/AuthContext.jsx`):
  - Automatically attaches `Authorization: Bearer <token>` and prefixes `/api`.
  - Validates JWT `exp` on load, rejects already-expired tokens, and schedules automatic logout at expiry.
  - Clears session state on `401 Unauthorized` responses (excluding `/api/auth/login` and `/api/auth/register`).
- **Safe URL & navigation handling** (`src/shared/utils/url.js`):
  - `getSafeExternalUrl()` enforces `https:` / `http:` schemes on user- and backend-supplied links (resumes, company websites, meeting links).
  - `getSafeInternalPath()` restricts notification redirects (`targetUrl`) to known same-origin internal route prefixes.
- **Realtime origin alignment**: SignalR connects via `VITE_API_BASE_URL` (falling back to the dev proxy path when unset).

> **Note:** Client-side `ProtectedRoute` guards exist for UX only — all authentication and role/ownership checks are enforced by the backend API.

---

## CI/CD

| Workflow | Trigger | Actions |
| :--- | :--- | :--- |
| [Frontend CI](.github/workflows/ci.yml) | Push & PR to `main`, `develop` | `npm ci` → `npm run lint` → `npm run build` |
| [Azure Static Web Apps CI/CD](.github/workflows/azure-static-web-apps-orange-smoke-0b7a42500.yml) | Push & PR to `main` | Builds `dist/` and deploys to Azure Static Web Apps |

---

## Contributing

1. Branch from `main` using `CSP-<id>-short-description`
2. Ensure `npm run lint` and `npm run build` pass locally
3. Commit with the ticket reference: `CSP-<id> Short description`
4. Open a Pull Request targeting `main`

---

<div align="center">
  <sub>Part of the <strong>Internova</strong> platform · Backend API: <a href="../internova-backend">internova-backend</a> · Licensed under MIT</sub>
</div>
