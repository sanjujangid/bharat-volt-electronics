# ⚡ Bharat Volt Electronics

> Premium electronics e-commerce — Next.js 15, PostgreSQL, Prisma 6, Razorpay

## Quick Start

```bash
npm install
cp .env.example .env.local    # fill in DATABASE_URL
npm run db:push && npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Accounts (after seed)

| Role | Email | Password |
|---|---|---|
| Super Admin | arjun@bharatvolt.com | Admin@BV2025! |
| Admin | admin@bharatvolt.com | Admin@BV2025! |
| Customer | rahul@example.com | User@BV2025! |

**Coupons:** `BV10` · `FIRST15` · `SOLAR20` · `FREESHIP`

## Scripts

```bash
npm run dev             # development
npm run build           # production build
npm run db:push         # push schema to DB
npm run db:migrate      # create migration
npm run db:seed         # seed data
npm run db:reset        # reset + reseed
npm run db:studio       # Prisma Studio
```

See [BACKEND.md](./BACKEND.md) for full API documentation.
