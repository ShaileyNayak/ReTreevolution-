# ReTreevolution Backend

Node.js (ESM) + Express + Prisma + Postgres backend.

## Prerequisites

- Node.js 18+
- Docker (for PostgreSQL database)

## Setup

1. Start the PostgreSQL database:
   ```bash
   cd ../infra
   docker-compose up -d db
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup Prisma:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Seed the database:
   ```bash
   node prisma/seed.js
   ```

## Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:4000`.

## Features
- **Prisma ORM** with Postgres
- **JWT Auth** and Role-Based Access Control
- **Stripe** integration for donations
- **Socket.IO** for real-time alerts
