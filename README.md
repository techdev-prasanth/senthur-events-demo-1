# Senthur Events

## Booking database setup

The booking API requires PostgreSQL. Booking records, availability rules, event-slot settings,
admin credentials, enquiries, and booking status history are stored in the database; the JSON
store is only used as a one-time migration source.

1. Install dependencies with `npm install`.
2. Create a PostgreSQL database and set `DATABASE_URL` in `.env` (see `.env.example`).
3. If migrating existing records from `data/senthur-store.json`, run `npm run db:migrate` once.
   The importer is safe to rerun for records already migrated.
4. Configure `SESSION_SECRET` to a long, random value in production and use the same value for
   every server instance. Optionally set `ADMIN_PASSCODE`; otherwise, the first staff member
   claims the admin password through the protected setup screen.
5. Start locally with `npm run dev`. The server applies the idempotent database schema migration
   on startup. For production, run `npm run build`, then start the server with `npm start`.

The admin portal controls daily capacity, multi-slot/exclusive booking rules, pending reservation
expiry (default 15 minutes), event-slot labels and timings, booking decisions, and blocked dates
or slots. Pending reservations are released on expiry; a periodic server task and every
availability read enforce the expiry.

## Validation

- `npm run lint` checks TypeScript.
- `npm run build` creates the production frontend bundle.
- `npm run dev` and `GET /api/health` verify the application and configured database are
  reachable. A PostgreSQL instance and `DATABASE_URL` are required for booking/API runtime tests.

Back up PostgreSQL independently of the app deployment. Do not rely on local filesystem
persistence for production bookings.
