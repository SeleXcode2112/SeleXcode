# SeleXcode — Professional Full-Stack Portfolio

A full-stack personal portfolio platform built with **React + Vite + Tailwind CSS** (`react/`) and **Node.js + Express + MongoDB (Mongoose)** (`backend/`).

## Project Structure

```text
SeleXcode/
├── .gitignore
├── README.md
├── backend/                  # Express + MongoDB REST API
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js            # Express app & middleware setup
│       ├── server.js         # Server bootstrap & DB connection
│       ├── config/           # Environment & database config
│       ├── controllers/      # Route handlers
│       ├── middleware/       # Auth, rate-limiting & error handling
│       ├── models/           # Mongoose schemas
│       ├── routes/           # API route definitions
│       ├── seeds/            # Initial data seeders
│       ├── services/         # Business logic & email notifications
│       └── utils/            # Reusable helpers & error classes
└── react/                    # React + Vite + Tailwind CSS frontend
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── assets/           # Static images, icons, resume
        ├── components/
        │   ├── admin/        # Admin dashboard components
        │   ├── common/       # Reusable UI primitives
        │   ├── layout/       # Navbar, Footer, AdminLayout
        │   └── sections/     # Portfolio page sections
        ├── context/          # Auth & Theme React contexts
        ├── data/             # Fallback static portfolio data
        ├── hooks/            # Custom React hooks
        ├── pages/            # Route-level pages
        ├── routes/           # Router configuration
        ├── services/         # Backend API client services
        └── utils/            # Formatters & validators
```

## Getting Started

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd react
cp .env.example .env
npm install
npm run dev
```
