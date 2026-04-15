<div align="center">
  <img src="https://res.cloudinary.com/djmfhatti/image/upload/v1776263326/fitflow-home_uumgkm.png" alt="FitFlow Pro Logo" width="800" />

  <h1>FitFlow Pro — Client</h1>

  <p>
    <strong>Train Smarter, Track Better, Transform Faster</strong>
  </p>

  <p>
    A modern, full-stack Smart Personal Fitness Planning & Activity Tracking Platform built with Next.js 16 and React 19.
  </p>

  <p>
    <a href="https://fit-flow-pro-cc.vercel.app">🌐 Live Demo</a> &nbsp;•&nbsp;
    <a href="https://fitflowserver.vercel.app">⚙️ API Server</a> &nbsp;•&nbsp;
    <a href="https://docs.google.com/document/d/1uCF540ySjJ6K7e1UD_-CQgo6aBrb9IVCs2xFq9gtHFg/edit?tab=t.0#heading=h.3yxowhanpb28">📄 Project Proposal</a>
  </p>

  <br />

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Team Information](#team-information)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Core Modules & Pages](#core-modules--pages)
- [Custom Implementations](#custom-implementations)
- [Design System](#design-system)
- [Deployment](#deployment)

---

## 🎯 About The Project

**FitFlow Pro** is a comprehensive, Web-based Smart Personal Fitness Planning & Activity Tracking Platform. It helps users plan personalized workout routines, track daily fitness activities, monitor progress with data-driven analytics, and stay motivated through a built-in gamification system. The platform delivers an intelligent health ecosystem combining workout logging, nutrition tracking, lifestyle monitoring (hydration & sleep), and adaptive goal intelligence — all wrapped in a premium, animated UI.

This repository contains the **frontend client** application.

---

## 👥 Team Information

**Team Name:** CodeCrafters

| Name                    | Role                   |
| ----------------------- | ---------------------- |
| Saifur Rahman Chowdhury | Team Leader            |
| Md Hadi Al Hamza        | Project Lead & Planner |
| Sajib Hossain           | Project Manager        |
| S. M. Azim-Ul-Karim     | Frontend Developer     |
| Sakib Morshed           | MERN Developer         |

---

## ✨ Key Features

### 🟢 Phase 1 — Onboarding & Health Profiling (The Setup)

- **User Registration & Login** — Email/password registration with secure authentication
- **Google OAuth** — One-click sign-in with Google accounts
- **Health Metrics Onboarding** — Collect age, gender, height, weight, and activity level
- **Auto-Calculated Metrics** — BMI, BMR, TDEE, and Ideal Weight computed on the server
- **Password Recovery** — Forgot password flow with email-based reset link (Nodemailer)

### 🔵 Phase 2 — Core Tracking & Planning (The Engine)

- **Dashboard** — Personalized overview with health metric cards (BMI, BMR, TDEE, Ideal Weight), recent activity feed, and weekly activity chart
- **Workout Logger** — Log workouts with exercise selection from a visual exercise library, view today's workouts, weekly summaries, and full history
- **Nutrition Tracker** — Log meals (breakfast, lunch, dinner, snack) with calorie and macronutrient tracking (protein, carbs, fats); daily targets auto-calculated from user goals
- **Lifestyle Monitor** — Track daily water intake (hydration) and sleep (hours + quality)

### 🟡 Phase 3 — Intelligence & Insights (The Brain)

- **Goal Intelligence Engine** — Set fitness goals (Lose Weight / Maintain / Gain Muscle) with target weight, deadline, and weekly pace; smart calorie adjustment with health safety limits
- **Performance Lab** — Interactive page with 13 analytical components: BMI & BMR calculators, body metrics visualization, adaptive goals, live metrics dashboard, performance trends, comparison charts, habit tracking, milestones, and summary
- **Weekly Activity Chart** — Visual weekly workout breakdown powered by Recharts

### 🟠 Phase 4 — Motivation & Retention (The Heart)

- **Gamification System** — Points-based leveling (10pts/meal, 20pts/workout, 15pts/lifestyle), activity streaks with consecutive day tracking, and 6 unlockable achievement badges
- **Achievement Badges** — First Step, Nutrition King, Hydration Hero, Sleep Master, On Fire (3-day streak), Unstoppable (7-day streak)
- **Active Goal Card** — Real-time progress bar, countdown timer, and smart feedback on the dashboard

### 🔴 Phase 5 — Administration (The Control Center)

- **Admin Dashboard** — Overview stats (total users, new users, total workouts), daily workout activity chart
- **User Management** — Paginated user listing with role management (user / trainer / admin)
- **Admin Sub-Pages** — Users, Trainers, Exercises, Reports, and Challenges management panels

### 🌐 Landing Page

- **9-Section Premium Landing** — Hero with animated gradient text, brand stats with animated counters, Smart System Framework showcase, Goal Intelligence preview, Health Ecosystem overview, Gamification preview, testimonials carousel, platform comparison table, and CTA section
- **Interactive Previews** — Demo workout logger, streak preview, weekly calendar preview, analytics preview — all available without login
- **Login Required Modal** — Graceful prompt when unauthenticated users attempt protected actions

---

## 🛠 Technology Stack

### Core Framework

| Technology    | Version  | Purpose                                  |
| ------------- | -------- | ---------------------------------------- |
| **Next.js**   | `16.1.6` | React framework with App Router, SSR/SSG |
| **React**     | `19.2.3` | UI component library                     |
| **React DOM** | `19.2.3` | DOM rendering for React                  |

### Styling & UI

| Technology                         | Version | Purpose                                |
| ---------------------------------- | ------- | -------------------------------------- |
| **Tailwind CSS**                   | `v4`    | Utility-first CSS framework            |
| **@tailwindcss/postcss**           | `v4`    | PostCSS plugin for Tailwind v4         |
| **tailwindcss-animate**            | `1.0.7` | Animation plugin for Tailwind          |
| **class-variance-authority (CVA)** | `0.7.1` | Type-safe component variant management |
| **clsx**                           | `2.1.1` | Conditional className utility          |
| **tailwind-merge**                 | `3.4.1` | Intelligent Tailwind class merging     |
| **Lucide React**                   | `0.564` | Modern SVG icon library                |

### Data & State Management

| Technology               | Version   | Purpose                           |
| ------------------------ | --------- | --------------------------------- |
| **TanStack React Query** | `5.90.21` | Server state management & caching |
| **Axios**                | `1.13.5`  | HTTP client for API communication |

### Visualization & Animation

| Technology   | Version | Purpose                               |
| ------------ | ------- | ------------------------------------- |
| **Recharts** | `3.7.0` | Composable charting library for React |
| **Motion**   | `12.34` | Production-ready animation library    |

### Utilities

| Technology      | Version | Purpose                            |
| --------------- | ------- | ---------------------------------- |
| **date-fns**    | `4.1.0` | Modern date utility library        |
| **next-themes** | `0.4.6` | Theme (dark/light mode) management |
| **Sonner**      | `2.0.7` | Toast notification system          |

### Dev Dependencies

| Technology             | Version  | Purpose              |
| ---------------------- | -------- | -------------------- |
| **ESLint**             | `v9`     | Code linting         |
| **eslint-config-next** | `16.1.6` | Next.js ESLint rules |

---

## 🏗 Project Architecture

The project follows a **modular, component-driven architecture** using Next.js App Router with the **Leaf Pattern** — ensuring server components remain server components, and only the smallest interactive units are marked as client components.

```
┌──────────────────────────────────────────────────────────────┐
│                        Next.js App Router                    │
│  ┌───────────-──┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │  (auth)      │  │  (dashboard) │  │      (main)         │ │
│  │  Route Group │  │  Route Group │  │   Route Group       │ │
│  │  ─────────── │  │  ──────────  │  │  ──────────────     │ │
│  │  /login      │  │  /dashboard  │  │  / (home)           │ │
│  │  /register   │  │  /workouts   │  │  /features          │ │
│  │  /onboarding │  │  /nutrition  │  │  /performance-lab   │ │
│  │  /forgot-pw  │  │  /lifestyle  │  │  /profile           │ │
│  │  /reset-pw   │  │  /exercises  │  │  /settings          │ │
│  │              │  │  /goals      │  │  /goal-setup        │ │
│  │              │  │  /achieve.   │  │                     │ │
│  │              │  │  /trainer    │  │                     │ │
│  │              │  │  /admin/*    │  │                     │ │
│  └─────────-────┘  └──────────────┘  └─────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│                        Component Layer                       │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐  │
│   │    ui/   │ │ modules/ │ │ features/│ │    shared/     │  │
│   │  15 base │ │ 10 domain│ │ 5 inter- │ │  Navbar        │  │
│   │  comps   │ │  modules │ │  active  │ │  Footer        │  │
│   │          │ │          │ │ previews │ │  GoToTop       │  │
│   └──────────┘ └──────────┘ └──────────┘ └────────────────┘  │
├──────────────────────────────────────────────────────────────┤
│                           Data Layer                         │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐  │
│   │  api/    │ │  hooks/  │ │   lib/   │ │  providers/    │  │
│   │  8 API   │ │ 8 custom │ │  Axios   │ │ QueryProvider  │  │
│   │ modules  │ │  hooks   │ │  Utils   │ │                │  │
│   └──────────┘ └──────────┘ └──────────┘ └────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** — v18.0 or higher
- **npm** — v9.0 or higher (or yarn/pnpm)
- A running instance of the [FitFlow Pro Server](https://github.com/hadialhamza/fit-flow-pro-server) (backend API)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/hadialhamza/fit-flow-pro.git
   cd fit-flow-pro
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

| Variable              | Description          | Example                        |
| --------------------- | -------------------- | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:5000/api/v1` |

---

## 📜 Available Scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Start the development server (hot reload)   |
| `npm run build` | Create an optimized production build        |
| `npm run start` | Start the production server                 |
| `npm run lint`  | Run ESLint to check for code quality issues |

---

## 📁 Project Structure

```
fit-flow-pro/
├── public/                    # Static assets (logos, favicon)
│   ├── logo-full.png
│   └── logo_icon.png
├── src/
│   ├── api/                   # API service modules (Axios calls)
│   │   ├── admin.api.js       # Admin dashboard & user management APIs
│   │   ├── auth.api.js        # Authentication (login, register, Google OAuth)
│   │   ├── exercise.api.js    # Exercise library API
│   │   ├── gamification.api.js# Gamification progress API
│   │   ├── lifestyle.api.js   # Hydration & sleep tracking APIs
│   │   ├── nutrition.api.js   # Meal logging & daily nutrition APIs
│   │   ├── user.api.js        # User metrics & fitness goal APIs
│   │   └── workout.api.js     # Workout CRUD & summary APIs
│   │
│   ├── app/                   # Next.js App Router pages
│   │   ├── (auth)/            # Auth route group (no navbar/footer)
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── onboarding/
│   │   │   ├── forgot-password/
│   │   │   └── reset-password/
│   │   ├── (dashboard)/       # Dashboard route group (sidebar layout)
│   │   │   └── dashboard/
│   │   │       ├── achievements/
│   │   │       ├── admin/     # Admin panel sub-pages
│   │   │       │   ├── challenges/
│   │   │       │   ├── exercises/
│   │   │       │   ├── reports/
│   │   │       │   ├── trainers/
│   │   │       │   └── users/
│   │   │       ├── exercises/
│   │   │       ├── goals/
│   │   │       ├── lifestyle/
│   │   │       ├── nutrition/
│   │   │       ├── trainer/
│   │   │       └── workouts/
│   │   ├── (main)/            # Main route group (navbar + footer)
│   │   │   ├── features/
│   │   │   ├── goal-setup/
│   │   │   ├── performance-lab/
│   │   │   ├── profile/
│   │   │   └── settings/
│   │   ├── globals.css        # Global styles & CSS custom properties
│   │   ├── layout.jsx         # Root layout (fonts, providers, theme)
│   │   ├── loading.jsx        # Global loading state
│   │   ├── error.jsx          # Global error boundary
│   │   └── not-found.jsx      # Custom 404 page
│   │
│   ├── components/
│   │   ├── ui/                # Reusable base UI components (15)
│   │   │   ├── Button.jsx     # CVA-powered variant button
│   │   │   ├── Card.jsx       # Flexible card component
│   │   │   ├── Container.jsx  # Max-width content wrapper
│   │   │   ├── FadeInScroll.jsx  # Scroll-triggered fade animation
│   │   │   ├── GridContainer.jsx # Responsive grid layout
│   │   │   ├── InputGroup.jsx # Form input with label & validation
│   │   │   ├── Loader.jsx     # Loading spinner component
│   │   │   ├── Logo.jsx       # Brand logo component
│   │   │   ├── Modal.jsx      # Reusable modal dialog
│   │   │   ├── NavLink.jsx    # Active-aware navigation link
│   │   │   ├── SectionTitle.jsx  # Section heading with subtitle
│   │   │   ├── ThemeProvider.jsx # next-themes provider wrapper
│   │   │   ├── ThemeToggle.jsx# Dark/light mode toggle
│   │   │   ├── ToastProvider.jsx # Sonner toast configuration
│   │   │   └── customToast.jsx   # Styled toast variants
│   │   │
│   │   ├── modules/           # Domain-specific component modules (10)
│   │   │   ├── admin/         # Admin panel components
│   │   │   ├── auth/          # Login, register, Google auth forms
│   │   │   ├── dashboard/     # Dashboard cards, charts, modals, layout
│   │   │   │   ├── layout/    # DashboardShell, Sidebar, TopBar
│   │   │   │   └── stats/     # BmiCard, BmrCard, TdeeCard, IdealWeightCard
│   │   │   ├── exercises/     # Exercise library components
│   │   │   ├── gamification/  # Badges, streaks, points display
│   │   │   ├── home/          # Landing page sections (14 components)
│   │   │   │   └── hero/      # Hero sub-components (8 items)
│   │   │   ├── lifestyle/     # Hydration & sleep tracking UI
│   │   │   ├── nutrition/     # Meal logging & nutrition dashboard
│   │   │   ├── onboarding/    # Multi-step onboarding flow
│   │   │   └── trainer/       # Trainer-related components
│   │   │
│   │   ├── features/          # Interactive preview components (5)
│   │   │   ├── AnalyticsPreview.jsx
│   │   │   ├── DemoWorkoutLogger.jsx
│   │   │   ├── LoginRequiredModal.jsx
│   │   │   ├── StreakPreview.jsx
│   │   │   └── WeeklyCalendarPreview.jsx
│   │   │
│   │   └── shared/            # Shared layout components
│   │       ├── GoToTop.jsx    # Scroll-to-top button
│   │       ├── navbar/        # Responsive navigation bar
│   │       └── footer/        # Site footer
│   │
│   ├── hooks/                 # Custom React hooks (8)
│   │   ├── useAdmin.js        # Admin data fetching hook
│   │   ├── useAuth.js         # Authentication state management
│   │   ├── useExercise.js     # Exercise library data hook
│   │   ├── useGamification.js # Gamification progress hook
│   │   ├── useGoalSetup.js    # Goal configuration hook
│   │   ├── useLifestyle.js    # Hydration & sleep data hook
│   │   ├── useNutrition.js    # Nutrition data hook
│   │   └── useWorkout.js      # Workout data hook
│   │
│   ├── lib/                   # Utility libraries
│   │   ├── axios.js           # Configured Axios instance (base URL, credentials)
│   │   ├── useScrollAnimation.js  # Intersection Observer scroll animation hook
│   │   └── utils.js           # cn() utility (clsx + tailwind-merge)
│   │
│   └── providers/
│       └── QueryProvider.jsx  # TanStack React Query provider
│
├── next.config.mjs            # Next.js configuration (remote image patterns)
├── postcss.config.mjs         # PostCSS configuration (Tailwind v4)
├── eslint.config.mjs          # ESLint configuration
├── jsconfig.json              # Path aliases (@/ → src/)
└── package.json
```

---

## 📖 Core Modules & Pages

### 🏠 Landing Page (`/`)

The public homepage features **9 premium sections** with scroll animations and interactive previews:

| #   | Section               | Description                                                 |
| --- | --------------------- | ----------------------------------------------------------- |
| 1   | **Hero**              | Animated gradient headline with CTA buttons and hero visual |
| 2   | **Stats Section**     | Animated counting brand statistics                          |
| 3   | **Smart System**      | Framework showcase with feature cards                       |
| 4   | **Goal Intelligence** | Goal-setting engine preview with smart feedback             |
| 5   | **Health Ecosystem**  | Nutrition, hydration, sleep tracking showcase               |
| 6   | **Gamification**      | Badges, streaks, and points system preview                  |
| 7   | **Testimonials**      | User success stories carousel                               |
| 8   | **Comparison**        | Platform feature comparison table                           |
| 9   | **CTA**               | Final call-to-action for registration                       |

### 🔐 Authentication (`/login`, `/register`, `/forgot-password`, `/reset-password`)

- Email/password registration and login
- Google OAuth one-click sign-in
- Forgot/reset password with email link
- Account lockout protection (5 failed attempts → 15-min lock)

### 📊 Dashboard (`/dashboard`)

- **Health Metric Cards** — BMI (with classification), BMR, TDEE, Ideal Weight
- **Active Goal Card** — Progress bar, countdown, calorie targets
- **Goal Setup Modal** — 4-step animated modal (goal type → target weight → pace → confirmation)
- **Recent Activity Feed** — Latest workouts, meals, and lifestyle logs
- **Weekly Activity Chart** — Recharts-powered bar chart of weekly workouts
- **Workout Logger Modal** — Quick workout logging from the dashboard

### 🏋️ Workouts (`/dashboard/workouts`)

- Log new workouts from the exercise library
- View today's workout session
- Browse full workout history
- Weekly workout summary

### 🥗 Nutrition (`/dashboard/nutrition`)

- Log meals by type (breakfast, lunch, dinner, snack)
- Track calories, protein, carbs, and fats
- Daily nutrition dashboard with targets vs. consumed
- Macro split based on fitness goals (30% protein / 45% carbs / 25% fat)

### 💧 Lifestyle (`/dashboard/lifestyle`)

- **Hydration Tracker** — Log daily water intake (glasses)
- **Sleep Tracker** — Log sleep hours and quality (Excellent / Good / Fair / Poor)

### 🏅 Achievements (`/dashboard/achievements`)

- Points, level, and progress tracking
- Activity streak counter
- 6 unlockable achievement badges

### 🔬 Performance Lab (`/performance-lab`)

Interactive analytics page with **13 components**:
`Hero` → `BMI Calculation` → `BMR Calculation` → `Body Metrics` → `Adaptive Goal` → `Live Metrics` → `Performance Trend` → `Comparison` → `Habit` → `Milestones` → `Summary` → `Flow` → `CTA`

### 🛡️ Admin Panel (`/dashboard/admin`)

- Dashboard statistics overview
- User management with pagination and role assignment
- Sub-pages: Users, Trainers, Exercises, Reports, Challenges

---

## ⚙️ Custom Implementations

### 1. API Layer Pattern

All API calls are organized in dedicated modules under `src/api/`, each using a **configured Axios instance** with:

- Base URL from environment variables
- Credentials (cookies) sent automatically
- Centralized error handling

### 2. Custom Hooks (TanStack Query)

Every data domain has a dedicated custom hook under `src/hooks/` that wraps TanStack React Query:

- Automatic caching and background refetching
- Loading and error states
- Mutations with cache invalidation

### 3. Component Variant System (CVA)

UI components like `Button` use **class-variance-authority** for type-safe variant management:

- Variants: `default`, `secondary`, `outline`, `ghost`, `accent`, `danger`
- Sizes: `sm`, `md`, `lg`, `icon`
- Composed with `clsx` + `tailwind-merge` via the `cn()` utility

### 4. Scroll Animation System

Custom `useScrollAnimation` hook using **Intersection Observer API** with:

- 5 animation variants: `fade-in`, `slide-up`, `slide-left`, `slide-right`, `scale-in`
- Configurable threshold and timing
- CSS keyframe animations defined in `globals.css`

### 5. Theme System

Dark/light mode implementation using:

- `next-themes` for system preference detection and persistence
- CSS custom properties for all color tokens
- Smooth theme transitions

### 6. Modular Route Groups

Next.js App Router route groups for layout isolation:

- `(auth)` — Minimal layout for authentication pages
- `(dashboard)` — Sidebar-based layout for logged-in users
- `(main)` — Navbar + Footer layout for public pages

---

## 🎨 Design System

### Typography

| Font        | Usage     | Source       |
| ----------- | --------- | ------------ |
| **Outfit**  | Headings  | Google Fonts |
| **DM Sans** | Body text | Google Fonts |

### Color Palette (CSS Custom Properties)

| Token          | Light Mode | Dark Mode | Purpose               |
| -------------- | ---------- | --------- | --------------------- |
| `--background` | `#ffffff`  | `#020617` | Page background       |
| `--foreground` | `#0f172a`  | `#f8fafc` | Text color            |
| `--primary`    | `#10b981`  | `#10b981` | Emerald — brand color |
| `--accent`     | `#f97316`  | `#f97316` | Orange — highlights   |
| `--secondary`  | `#f1f5f9`  | `#1e293b` | Secondary surfaces    |
| `--muted`      | `#f1f5f9`  | `#1e293b` | Muted elements        |
| `--border`     | `#e2e8f0`  | `#1e293b` | Borders & dividers    |

### Custom Animations

- `scrollFadeIn` — Opacity fade on scroll
- `scrollSlideUp` — Slide up with fade
- `scrollSlideLeft` / `scrollSlideRight` — Horizontal slide with fade
- `scrollScaleIn` — Scale up with fade
- `textGradient` — Animated gradient text effect
- `transition-header` — Smooth navbar transitions

---

## 🚢 Deployment

The application is deployed on **Vercel** with automatic deployments from the `main` branch.

| Environment | URL                                |
| ----------- | ---------------------------------- |
| Production  | https://fit-flow-pro-cc.vercel.app |
| API Server  | https://fitflowserver.vercel.app   |

### Build Configuration

- **Framework**: Next.js (auto-detected by Vercel)
- **Node.js**: 18.x+
- **Build Command**: `next build`
- **Output Directory**: `.next`

---

<div align="center">
  <p>Built with ❤️ by <strong>Team CodeCrafters</strong></p>
  <p>
    <a href="https://fit-flow-pro-cc.vercel.app">Visit Live Demo →</a>
  </p>
</div>
