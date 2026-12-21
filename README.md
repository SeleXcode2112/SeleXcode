# SeleXcode — Full-Stack Portfolio & Content Management Platform 🛠️✨

![React.js][React.js-shield]
![Node.js][Node.js-shield]
![Tailwind CSS][Tailwind-shield]
![MongoDB][MongoDB-shield]

**SeleXcode** is a production full-stack software engineering portfolio, client inquiry portal, and custom CMS built with **React 19 + Vite + Tailwind CSS v4** (`react/`) and **Node.js + Express 5 + MongoDB (Mongoose)** (`backend/`).

Live portfolio: **[selexcode.vercel.app](https://selexcode.vercel.app)**

---

## System Architecture

The application separates presentation and API concerns across two independent packages so the static SPA and REST API can scale or deploy on separate origins (e.g. Vercel + cPanel/Node.js or a single domain behind Apache):

- **Frontend (`react/`):** Single-Page Application using React Router v7 with route-level code splitting, dual light/dark theme persistence, custom `MatrixGrid` responsive layouts, client-side stale-while-revalidate (SWR) caching, and graceful offline fallbacks.
- **Backend (`backend/`):** Modular REST API built on Express 5 and Mongoose 9, featuring role-based access control (`user` vs. `admin`), token-version session invalidation, `multer` binary file uploads, custom gzip compression, and HTML email workflows via Nodemailer.

---

## Key Engineering Highlights

### 1. Authentication & Security Model
- **Stateless JWT + Session Revocation:** Issues `HS256` JWTs paired with a per-user `tokenVersion` counter and `passwordChangedAt` timestamp check in `authMiddleware.js`, allowing immediate server-side invalidation of active tokens on sign-out or password reset.
- **Password & Reset Hygiene:** Passwords are hashed with `bcryptjs`; forgot-password flows generate 32-byte cryptographic tokens stored strictly as SHA-256 hashes with 15-minute expiration windows and non-enumerating responses.
- **API Hardening:** Applies `helmet` HTTP security headers, strict `CLIENT_URL` CORS origin allowlisting, Mongoose schema validation, field sanitization against mass-assignment, honeypot spam filtering on public inquiries, and tiered `express-rate-limit` throttling across auth and contact routes.
- **Environment Separation:** Production startup enforces a 32+ character `JWT_SECRET` in `env.js`; all secrets (`MONGO_URI`, `JWT_SECRET`, SMTP credentials, and admin credentials) live strictly outside version control.

### 2. Performance & Caching Pipeline
- **Asset Optimization & Preloading:** Brand images are converted to WebP; critical UI marks (`Logo`, animated `SeleXcode` WebP loader) are inlined to avoid extra network roundtrips, while `vite.config.js` injects `<link rel="preload">` / `<link rel="prefetch">` hints directly into `dist/index.html` for hero assets.
- **Client SWR Caching & Deduplication:** Service modules (`projectService.js`, `portfolioService.js`, `messageService.js`) combine in-memory request deduplication with `localStorage`/`sessionStorage` caching in `swrCache.js` and `useFetch.js` for instant repeat-visit rendering and silent background revalidation.
- **Server Compression & Lean Queries:** A zero-dependency `zlib.gzip` middleware (`compressionMiddleware.js`) compresses JSON/text responses `>= 1 KB`, read routes use `.lean()` and indexed queries, and public `GET` endpoints emit `Cache-Control: public, max-age=60, stale-while-revalidate=300` headers.
- **Progressive Admin Hydration:** `AdminDashboardPage` prioritizes inbox loading first and loads secondary collections and mobile project previews progressively without blocking UI interaction.

### 3. Dynamic CMS & Binary File Handling
- **Full Portfolio CRUD:** Authenticated admin workspace manages **Projects** (desktop & mobile previews, tech stacks, case studies), **Services**, **Skills**, **Experience & Certificates**, **Testimonials**, **Contact Info**, and **Messages Inbox** (status workflow + internal admin notes).
- **Multipart CV Pipeline:** Uses `multer` (`memoryStorage`, 6 MB cap, `%PDF-` magic-header validation) on `PUT /api/cv/file` to replace the active resume in MongoDB (`Resume.fileData` `Buffer`), evicts legacy records atomically, caches the active binary buffer in server RAM, and streams downloads via `GET /api/cv/download`.

### 4. Responsive Layout & UX
- **Adaptive Matrix Grids:** Custom `MatrixGrid` + `matrixLayout.js` uses `ResizeObserver` to align skill chips, tech tags, and dashboard stat cards into overflow-safe CSS Grid matrices from small phones to widescreen displays.
- **Direct & Dual-Theme Experience:** Defaults to a light theme with dark-mode toggle persisted via `ThemeContext` and pre-paint script in `index.html` to eliminate theme flicker.

---

## Project Structure

```text
SeleXcode/
├── .gitignore
├── README.md
├── backend/                          # Express 5 + MongoDB REST API
│   ├── server.js                     # Root entry point (cPanel / Phusion Passenger compatible)
│   ├── package.json                  # Dependencies & Node >= 20.19.0 engine spec
│   ├── .env.example                  # Development environment template
│   ├── .env.production.example       # Production environment template
│   └── src/
│       ├── app.js                    # Helmet, CORS, gzip compression, JSON parsing & route mounts
│       ├── server.js                 # Database connection & graceful shutdown bootstrap
│       ├── config/                   # Environment validation (env.js) & Mongoose connector (db.js)
│       ├── controllers/              # Auth, projects, messages & generic lean CRUD handlers
│       ├── middleware/               # Auth/RBAC, Multer PDF upload, gzip, rate limits & error formatting
│       ├── models/                   # User, Project, Skill, Experience, Service, Testimonial, ContactInfo, Resume, Message
│       ├── routes/                   # REST route modules & public read cache headers
│       ├── seeds/                    # Idempotent database seed script
│       ├── services/                 # Branded HTML email notifications & reset flows (Nodemailer)
│       └── utils/                    # ApiError & asyncHandler wrappers
└── react/                            # React 19 + Vite + Tailwind CSS v4 frontend
    ├── index.html                    # Pre-paint theme bootstrap & Google Fonts
    ├── vite.config.js                # Tailwind plugin & HTML preload/prefetch injector
    ├── vercel.json                   # Immutable asset caching & SPA rewrite config
    ├── public/                       # Static icons, manifest, Apache .htaccess & default CV
    └── src/
        ├── assets/                   # WebP logos, hero banner, portrait & animated loader
        ├── components/               # Modular UI: admin/, auth/, common/, contact/, layout/, projects/, sections/, services/, skills/
        ├── context/                  # AuthContext, ContactInfoContext, ResumeContext, ThemeContext
        ├── data/                     # Offline fallback portfolio content & site configuration
        ├── hooks/                    # useFetch (SWR), useDelayedLoading, useScrollSpy
        ├── pages/                    # Public pages, project case studies, auth flows & AdminDashboardPage
        ├── routes/                   # Lazy-loaded AppRoutes & ProtectedRoute guards
        ├── services/                 # Fetch/XHR API clients with in-flight deduplication
        └── utils/                    # Matrix layout math, SWR cache helpers, normalizers & validators
```

---

## API Overview

| Prefix | Access | Purpose |
| :--- | :--- | :--- |
| `/api/health` | Public | API & MongoDB readiness status |
| `/api/auth/*` | Public / Bearer | Registration, login, profile/password management, logout, forgot/reset password |
| `/api/projects` | Public Read / Admin Write | Project listings (`-mobileImageUrl` on list) & full case study detail by ID or slug |
| `/api/skills`, `/api/services`, `/api/experience`, `/api/testimonials`, `/api/contact-info` | Public Read / Admin Write | Dynamic portfolio sections managed from Admin Dashboard |
| `/api/messages` | Auth Submit / Admin Manage | Authenticated client inquiry submission & admin inbox workflow |
| `/api/cv` | Public Read / Admin Write | Active CV metadata, `multer` binary upload (`PUT /api/cv/file`), & binary download (`GET /api/cv/download`) |

---

## Local Development

### Prerequisites
- Node.js `>= 20.19.0`
- MongoDB (local instance or MongoDB Atlas)

### 1. Backend
```bash
cd backend
cp .env.example .env   # Fill in local MONGO_URI, JWT_SECRET, and optional SMTP settings
npm install
npm run dev
```

### 2. Frontend
```bash
cd react
cp .env.example .env   # Set VITE_API_URL (default: http://localhost:5000/api)
npm install
npm run dev
```

### Environment Variables (Never Commit `.env` Files)
- **Backend (`backend/.env`):** `NODE_ENV`, `PORT`, `MONGO_URI`, `CLIENT_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`, `EMAIL_LOGO_URL`.
- **Frontend (`react/.env`):** `VITE_API_URL`.

---

## Production Deployment Notes
- **Frontend (Vercel or cPanel `public_html`):** Run `npm run build` locally and serve `react/dist/` (`vercel.json` handles Vercel routing + immutable `/assets/` cache; `public/.htaccess` handles Apache SPA rewrites while passing `/api` through).
- **Backend (cPanel Setup Node.js App / Cloud Node):** Uses `backend/server.js` at the package root, respects dynamic `process.env.PORT` pipes/ports, and installs dependencies with `npm install --omit=dev`.
