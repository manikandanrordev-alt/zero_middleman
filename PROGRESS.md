ZERO — PROGRESS TRACKING
========================

This file tracks current milestone state, completed work, test results, known issues,
blockers, and next approved step. Updated after each verified step.

--------------------------------------------------------------------------------
Milestone 1 — Foundation, Design System, and Reusable UI
  Step 1 — Foundation + Design System tokens + Tooling & Scaffold

  Status: COMPLETED (Verified)

  Completed (verified):
    - .gitignore updated: excludes .env*, node_modules/, build artifacts (dist/), logs, coverage; retains .env.example.
    - package.json configured with exact scripts: dev, build, preview, lint, lint:fix, format, test, test:watch, audit:security.
    - tokens.css fixed: all spacing, radius, shadow, typography, z-index tokens placed inside valid :root block; accent text tints and AA-safe contrast defined for both light and dark themes.
    - base.css cleaned: removed restrictive user-select: none from html; responsive reset, skip-link, focus-visible outlines, and reduced-motion media queries verified.
    - Directory structure established: src/components/, src/pages/, src/layouts/, src/fixtures/, src/hooks/, src/utils/, src/i18n/, src/styles/, .github/workflows/.
    - vite.config.js & vitest.config.js configured with React and jsdom environment.
    - index.html moved to project root with theme-flash-prevention inline script and proper meta tags.
    - Tooling installed and verified: ESLint (flat config eslint.config.js with react, react-hooks, jsx-a11y, prettier), Prettier (.prettierrc).
    - i18n scaffolding: react-i18next initialized with en.json locale dictionary covering core app keys.
    - CI pipeline defined in .github/workflows/ci.yml running lint, test, build, audit.
    - Smoke test created at src/__tests__/foundation.test.js.
    - Minimal App.jsx rendered and tested with interactive theme toggle respecting system preference and localStorage.

  Not executed (separate from passed):
    - Component specs M1-S2 through M1-S7 (Storefront header, listings, auth UI, seller dashboard, bargaining chat, shop detail) — scheduled for subsequent steps.
    - Backend execution / Mongo replica connection — strictly out of scope for Milestone 1.

  Verification (commands run and real results):
    - npm run lint: PASS (0 errors, 0 warnings).
    - npm test (vitest run): PASS (1 test file, 2 tests passed).
    - npm run build (vite build): PASS (dist/ bundle produced without errors in 213ms).
    - npm run audit:security: PASS (0 vulnerabilities).

  Security:
    - Zero secrets or live API keys committed or logged.
    - .env excluded by .gitignore; safe placeholders in .env.example only.
    - No external CDN fonts or scripts loaded.
    - Accessible focus-visible rings configured for keyboard users.

  Known issues:
    - Untracked legacy backend prototype files (server.js, db.js, src/models/*, src/middleware/*) remain present in workspace for reference but are omitted from M1 builds until Milestone 2.
    - Department confirmation pending for [CONFIRM] compliance items prior to Milestone 2.

  Documentation and Git:
    - DECISIONS.md updated with Phase 0 approvals (Decisions A–K).
    - PROGRESS.md updated with M1-S1 verified completion.

  Next step:
    - Milestone 1 Step 2: Shared layouts and components (storefront header, buyer navigation, seller sidebar, skip-link, landmarks, footer with privacy/terms/grievance placeholders).
