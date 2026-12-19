# Zero Middleman — Backend API

Node.js, Express.js, and MongoDB (Mongoose) backend for the Zero hyperlocal marketplace.

## Setup & Run Instructions

All commands must be run from `zero_middleman/backend`:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` (or use the generated `.env` for local development) and ensure MongoDB is running.

```bash
npm run seed
npm run dev
npm start
npm test
```
