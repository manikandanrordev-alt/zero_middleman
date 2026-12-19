# Zero Backend — Task & Progress Tracker

## Phase Status
- [x] Phase 1: Frontend Analysis & Task Planning (Read-Only)
- [x] Phase 2: Monorepo Organization & Backend Initialization
- [ ] Phase 3: Backend Architecture Implementation
- [ ] Phase 4: Automated Testing & Self-Healing
- [ ] Phase 5: Final Verification & Documentation

## Granular Checklist
- [x] Record SHA-256 frontend baseline in `.frontend-baseline.json`
- [x] Relocate frontend to `./frontend` and verify 69/69 hashes
- [x] Initialize `./backend` (`package.json`, `jest.config.js`, `.gitignore`, `.env`, `.env.example`)
- [ ] Install approved dependencies & devDependencies
- [ ] Implement `config/env.js` and `config/db.js`
- [ ] Implement Mongoose models (`User`, `Shop`, `Product`, `ChatSession`, `Message`, `Offer`)
- [ ] Implement `security/authService.js` and `security/authController.js`
- [ ] Implement `middleware/` (`authMiddleware.js`, `validationMiddleware.js`, `rateLimiter.js`)
- [ ] Implement `services/` (`shopService.js`, `productService.js`, `bargainingService.js`, `dashboardService.js`)
- [ ] Implement `controllers/` and `routes/`
- [ ] Implement `utils/errorHandler.js`, `app.js`, `server.js`, and `scripts/seed.js`
- [ ] Write and pass full Jest + Supertest + `mongodb-memory-server` test suite
- [ ] Finalize `README.md` and verify frontend integrity
