# DEBUG EDUTECH

A responsive marketing site (mobile + desktop) for DEBUG EDUTECH's single flagship program — the
Forward Deployed Engineer (FDE) course. Faculty profiles and placement records are editable only
through an admin login; public visitors see read-only pages.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- SQLite database via Prisma
- Custom cookie-based admin auth (hashed password, signed session token)

## Getting started

```bash
npm install
npx prisma migrate dev   # creates the SQLite database
npm run db:seed          # creates the admin user + placeholder faculty/placements
npm run dev              # http://localhost:3000
```

## Admin access

Visit `/admin/login`.

Default credentials (from `.env`, change before deploying):

- Username: `admin`
- Password: `ChangeMe123!`

To change them, edit `ADMIN_SEED_USERNAME` / `ADMIN_SEED_PASSWORD` in `.env` and re-run
`npm run db:seed`, or add a "change password" flow later.

**Before deploying publicly:**
- Change `ADMIN_SEED_PASSWORD` and re-seed (or rotate the admin's password directly in the DB).
- Replace `AUTH_SECRET` in `.env` with a long random string.
- Replace placeholder faculty/placement entries from the admin dashboard.

## Deploying with Docker (e.g. Render)

- Mount a persistent disk at `/data`. It holds the database (`/data/app.db`) and uploaded photos
  (`/data/uploads`); without it both are lost on every redeploy.
- Set `AUTH_SECRET` to a long random string.
- Set `ADMIN_SEED_PASSWORD` (and optionally `ADMIN_SEED_USERNAME`, default `admin`). The admin user
  is created on startup only if no admin exists yet; changing these later does not change the password.

## Project structure

- `src/app/` — public pages: home, `/course` (FDE program details), `/faculty`, `/placements`, `/contact`
- `src/app/admin/login` — admin sign-in (not protected)
- `src/app/admin/(dashboard)` — protected dashboard: overview, faculty CRUD, placements CRUD
- `src/app/api/admin/*` — CRUD API routes used by the dashboard, protected by middleware
- `src/app/api/auth/*` — login/logout routes
- `src/middleware.ts` — blocks `/admin/*` (except `/admin/login`) and `/api/admin/*` without a valid session
- `prisma/schema.prisma` — `Admin`, `Faculty`, `Placement` models
- `prisma/seed.ts` — seeds the admin user and placeholder content

## Notes

- This is an original site built for the DEBUG EDUTECH brand — content, layout, and design are not
  copied from any other company's site.
- The contact form on `/contact` is UI-only; wire it to an email service or CRM before relying on it.
