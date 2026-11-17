ZERO — PROGRESS TRACKING
========================

This file tracks current milestone state, completed work, test results, known issues,
blockers, and next approved step. Updated after each verified step.

--------------------------------------------------------------------------------
Milestone 1 — Foundation, Design System, and Reusable UI
  Step 6 — Bargaining Chat UI, OfferCard, and Realistic Negotiation Flow

  Status: COMPLETED (Verified)

  Completed (verified):
    - Created utils/money.js: Centralized integer paise conversion and currency formatting using Intl.NumberFormat('en-IN') per Section 3.3.
    - Created OfferCard.jsx + OfferCard.css: Structured rule-governed bargaining offer card featuring:
        * Unit price × Quantity = Total calculation in paise (e.g. ₹35.00/kg × 15 kg = ₹525.00).
        * Explicit status indicators (pending, accepted, rejected, countered, expired, withdrawn).
        * Clear 24h deadline expiry countdown.
        * Role-specific action controls: Recipient sees Accept (✓), Counter (⇄), and Reject (✕); Proposer sees Withdraw.
        * Non-binding legal notice upon acceptance.
    - Created CounterOfferModal.jsx + CounterOfferModal.css:
        * Lowball guard validation rejecting any offer below 50% of listed price.
        * No pointless offers validation rejecting any offer exceeding current listed price.
        * Real-time total paise preview.
    - Created BargainingChat.jsx + BargainingChat.css:
        * Product context header (image thumbnail, title, shop name, listed price in rupees, and report button).
        * Safety protocol notice under DPDP Act 2023.
        * Client-side phone number and email regex detector with instant warning and automated contact masking.
        * Illustrative AI Advisory Chip displaying grounded target rate, wholesale basis, and mandatory non-binding advisory label.
        * Network status toggle simulator (online / reconnecting / offline).
        * 1,000-character input counter and disabled voice-input placeholder ("Voice negotiation is unavailable in pilot mode").
    - Wired into App.jsx: "Start Bargaining" on any product card directly initializes and opens the active session in the chat view; dual buyer and seller tabs enabled.
    - Unit test suite at src/__tests__/chat.test.jsx: 5 comprehensive tests verifying OfferCard rendering, proposer withdraw actions, lowball rejection, pointless offer rejection, and AI advisory chip grounding.

  Not executed (separate from passed):
    - Standalone shop detail page (M1-S7).
    - Socket.IO live real-time synchronization & MongoDB session state persistence (Milestone 3 scope).
    - Playwright automated browser screenshot (Chrome remote debugging port not opened by user).

  Verification (commands run and real results):
    - npm test: PASS (6 test files, 24/24 tests passed).
    - npm run lint: PASS (0 errors, 0 warnings).
    - npm run build: PASS (Production bundle created in 409ms).

  Security:
    - DPDP Act 2023 contact masking enforced in chat text messages.
    - Lowball guard (50% base unit price) enforced on client inputs (and server-authoritative in M3).
    - Illustrative AI pricing strictly labeled as non-binding advisory.

  Known issues:
    - Recharts bundle size advisory in Vite output (~754 kB total chunk); code splitting planned for M4.

  Documentation and Git:
    - Updated PROGRESS.md with M1-S6 verified status.

  Next step:
    - Milestone 1 Step 7: Shop detail page (banner, name, non-contact seller info, location, rating placeholder, product grid).
