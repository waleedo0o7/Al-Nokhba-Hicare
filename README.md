# Hi-Care Hospital Website (`new-hi-care-hospital`)

Unified Next.js + Payload CMS v3 + PostgreSQL application initialized in **Phase 02** and wired for CMS/database in **Phase 03** under `D:\2027\new-hi-care-hospital` (following Decisions `D-012`, `D-013`, `D-017`, `D-018`).

## Pinned Toolchain & Package Versions

- **Node.js**: `v24.13.0` (`engines`: `>=20.18.1 <25.0.0`)
- **pnpm**: `12.18.0` (`packageManager`: `pnpm@12.18.0`, `engines`: `>=12.0.0`)
- **Dependencies** (exact pins):
  - `next`: `16.5.1`
  - `react`: `19.3.1`
  - `react-dom`: `19.3.1`
  - `payload`: `3.91.0`
  - `@payloadcms/next`: `3.91.0`
  - `@payloadcms/db-postgres`: `3.91.0`
  - `@payloadcms/richtext-lexical`: `3.91.0`
  - `graphql`: `16.15.0`
  - `sharp`: `0.35.6`
- **DevDependencies** (exact pins):
  - `typescript`: `6.0.3`
  - `tailwindcss`: `4.3.5`
  - `@tailwindcss/postcss`: `4.3.5`
  - `eslint`: `9.39.5`
  - `eslint-config-next`: `16.5.1`
  - `@types/node`: `24.19.4`
  - `@types/react`: `19.3.3`
  - `@types/react-dom`: `19.3.0`

## Local Setup

Run all commands from the repository root (`D:\2027\new-hi-care-hospital`):

1. Create local environment file from `.env.example` (set a 32+ character `PAYLOAD_SECRET` locally):
   ```powershell
   Copy-Item .env.example .env
   ```
   > Note: Keep `.env`, `.env.local`, and `media/` untracked (ignored by `.gitignore`). Never commit real secrets or local uploads.

2. Install dependencies strictly from the lockfile:
   ```powershell
   pnpm install --frozen-lockfile
   ```

3. Start local PostgreSQL 16 (choose **either** Docker Compose or Portable Windows PostgreSQL 16):
   - **Option A — Docker Compose** (requires Docker Desktop / Docker daemon running):
     ```powershell
     docker compose up -d
     ```
   - **Option B — Portable Windows PostgreSQL 16** (EnterpriseDB binaries in `C:\Users\USER\pgsql16`, no Admin/UAC required):
     ```powershell
     C:\Users\USER\pgsql16\pgsql\bin\pg_ctl.exe -D C:\Users\USER\pgsql16\data -l C:\Users\USER\pgsql16\postgres.log -o "-p 5432" start
     ```
   - Port: `5432:5432`
   - Database: `hi_care_hospital` (`POSTGRES_USER=postgres`, `POSTGRES_PASSWORD=postgres`)
   - Default `DATABASE_URI` in `.env.example`: `postgresql://postgres:postgres@localhost:5432/hi_care_hospital`

4. Create/apply Payload database migrations and seed bilingual content (once PostgreSQL is running):
   ```powershell
   pnpm migrate:create
   pnpm migrate
   pnpm migrate:status
   pnpm seed
   ```

5. Start the development server and open the Payload Admin panel:
   ```powershell
   pnpm dev
   ```
   - Frontend: `http://localhost:3000`
   - Payload Admin: `http://localhost:3000/admin` (first-user registration creates the initial `admin` account when the `users` table is empty)
   - Payload REST API: `http://localhost:3000/api`
   - Payload GraphQL Playground: `http://localhost:3000/api/graphql-playground`

## Available Commands

- **Development server** (local port `3000`):
  ```powershell
  pnpm dev
  ```
- **Generate Payload types & admin import map**:
  ```powershell
  pnpm generate:types
  pnpm generate:importmap
  ```
- **Database migrations** (requires running PostgreSQL):
  ```powershell
  pnpm migrate:create
  pnpm migrate
  pnpm migrate:status
  ```
- **Typecheck**:
  ```powershell
  pnpm typecheck
  ```
- **Lint**:
  ```powershell
  pnpm lint
  ```
- **Production build**:
  ```powershell
  pnpm build
  ```
- **Production start** (after build, serves on `http://localhost:3000`):
  ```powershell
  pnpm start
  ```
- **Stop PostgreSQL**:
  ```powershell
  # Docker Compose:
  docker compose down
  # Portable Windows PostgreSQL 16:
  C:\Users\USER\pgsql16\pgsql\bin\pg_ctl.exe -D C:\Users\USER\pgsql16\data stop
  ```
- **Stop local server**: Press `Ctrl+C` in the terminal running `pnpm dev` or `pnpm start`.

## Payload CMS Structure (Phase 03)

- `src/payload.config.ts` — Payload config (`postgresAdapter`, `lexicalEditor`, `ar`/`en` localization with `ar` default and fallback, `sharp`)
- `src/collections/Users.ts` — Auth collection (`admin` and `editor` roles, record/field access control)
- `src/collections/Media.ts` — Upload collection (`media/` local static directory, localized `alt` text)
- `src/app/(payload)/` — Payload Admin (`/admin`), REST API (`/api/[...slug]`), and GraphQL (`/api/graphql`, `/api/graphql-playground`) routes

> Domain content collections (`Departments`, `Doctors`, `Services`, etc.) begin in **Phase 04** (`04-Content-Modeling.md`).
