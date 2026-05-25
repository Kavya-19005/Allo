# Inventory Reservation System

A full-stack inventory reservation system built using:

- Next.js
- Prisma ORM
- SQLite
- TypeScript

## Features

- View products and warehouse inventory
- Reserve stock
- Confirm reservations
- Release reservations
- Automatic stock tracking
- Dynamic API routes

## Tech Stack

- Next.js App Router
- Prisma ORM
- SQLite
- TypeScript

## Setup

```bash
npm install
npm run dev
```

Open:

http://localhost:3000

## Notes

SQLite was used locally for rapid development.  
The schema and logic are portable to PostgreSQL/Supabase.

In production, concurrency safety would be implemented using database transactions and row-level locking.