# Zero — Hyperlocal Multi-Vendor Marketplace & Realistic Price Negotiation

Zero is a government-grade, zero-middleman hyperlocal marketplace where buyers discover local farmers, weavers, spice cooperatives, and artisans, and negotiate fair per-unit prices directly through a rule-governed bargaining engine with grounded RAG AI pricing advisory.

---

## 1. Monorepo Architecture

```
zero_middleman/
├── frontend/          # React 19 + Vite 8 + i18next (EN/TA/HI) + Recharts
├── backend/           # Node.js + Express + MongoDB (Mongoose) + JWT + RAG AI
├── docker-compose.yml # Full-stack container orchestration (Mongo + Backend + Frontend)
└── README.md
```

---

## 2. How the Site Works (End-to-End Flow)

1. **Public Discovery (`frontend/`):**
   - Buyers browse local products and verified shops without logging in, filter by category and hyperlocal radius (km), and switch languages (**English, Tamil, Hindi**) or themes (**Light/Dark**).
2. **Authentication & DPDP Act 2023 Compliance (`/api/auth`):**
   - Users register as `buyer` or `seller` with mandatory **18+ age declaration** and **DPDP Act 2023** consent.
   - Passwords are hashed with `bcryptjs`; authentication issues signed JWTs.
3. **Shop & Product Management (`/api/shops`, `/api/products`):**
   - Sellers manage their storefront and products with **integer paise** pricing (`basePricePaise`).
   - Sellers can set a confidential `floorPricePaise` (`select: false` in MongoDB—never exposed to buyers).
4. **Realistic Bargaining Engine (`/api/sessions`, `/api/offers`):**
   - **Lowball Guard:** Offers below **50%** of `basePricePaise` are rejected.
   - **No Pointless Offers:** Offers above `basePricePaise` are rejected.
   - **State Machine:** `pending → accepted | rejected | countered | expired | withdrawn`. Only the recipient can accept/reject/counter; only the proposer can withdraw.
   - **DPDP Contact Masking:** Phone numbers and email addresses in chat messages are automatically masked (`[CONTACT MASKED BY ZERO POLICY]`).
5. **RAG AI Pricing Advisory (`POST /api/ai/suggest-price`):**
   - **Retrieval:** Queries the last 90 days of `accepted` offers in MongoDB plus regional Mandi/APMC category benchmarks.
   - **Augmentation & Guardrails:** Computes grounded min/median/max ranges in paise with bulk-quantity discounts.
   - **Role-Aware & Multilingual:** Returns reasoning in `en`, `ta`, or `hi`, and provides `recommendedCounterPaise` to sellers without ever leaking `floorPricePaise` to buyers.
6. **Seller Analytics (`/api/dashboard/stats`):**
   - Tracks `Total Inquiries`, `Acceptance Rate`, `Products Listed`, and `Settled Volume (Non-Revenue)`.
7. **Admin Moderation (`/api/admin`):**
   - Admins can suspend or reactivate users and shops.

---

## 3. How to Run & Check Everything

### A. Run Backend & Seed Database
```bash
cd backend
npm install
npm run seed    # Seeds admin@zero.local, seller@zero.local, buyer@zero.local (pass: ZeroDemo@1234)
npm run dev     # Starts API on http://localhost:5000
```
Check health & products:
- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/products`

### B. Run Frontend
```bash
cd frontend
npm install
npm run dev     # Starts Vite on http://localhost:5173 (proxies /api -> http://localhost:5000)
```

### C. Run Automated Tests & Checks
**Backend (Jest + Supertest + `mongodb-memory-server`):**
```bash
cd backend
npx jest --runInBand
```
*Expected:* `8 passed, 8 total` suites (`24 passed, 24 total` tests).

**Frontend (Vitest + ESLint + Vite Build):**
```bash
cd frontend
npm run lint
npm test
npm run build
```
*Expected:* `0` lint errors, `7 passed (7)` suites (`28 passed (28)` tests), clean `dist/` build.

### D. Run with Docker Compose
```bash
docker compose up --build -d
```
- **Frontend:** `http://localhost:5173`
- **Backend Health:** `http://localhost:5000/api/health`
