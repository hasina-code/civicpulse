# CivicPulse

CivicPulse is a smart-city infrastructure issue management platform. Citizens can report road damage, drainage, streetlight, footpath, waste, and public infrastructure problems with descriptions, photographs, addresses, and map locations.

Department managers, field staff, and administrators use a structured workflow to review reports, assign work, track progress, inspect completed tasks, and resolve issues.

The application is built with Next.js 16, React 19, TypeScript, NextAuth, and PostgreSQL/Prisma. It includes role-based access control, duplicate detection, priority and SLA management, notifications, analytics, image uploads, and issue PDF exports.

## Table of Contents

- [Features](#features)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database and Seed Data](#database-and-seed-data)
- [Demo Credentials](#demo-credentials)
- [Issue Workflow](#issue-workflow)
- [Available Scripts](#available-scripts)
- [API Overview](#api-overview)
- [Image Storage](#image-storage)
- [Cron and Reminders](#cron-and-reminders)
- [Deployment](#deployment)
- [Testing and Validation](#testing-and-validation)
- [Documentation](#documentation)

## Features

### Citizens

- Submit civic infrastructure issues.
- Attach images and provide a title, description, category, address, and coordinates.
- Receive warnings for nearby possible duplicates.
- View personal issue lists and issue details.
- Track issue status and status history.
- Submit feedback and ratings for resolved issues.
- Open issue locations in OpenStreetMap.

### Department Managers

- View issues assigned to their department.
- Verify submitted issues.
- Set priority and assign work to department staff.
- Reassign tasks and set due dates.
- Review staff progress updates.
- Approve or return task completions.
- Review department analytics, SLA compliance, and satisfaction data.

### Field Staff

- View assigned tasks.
- Start pending tasks.
- Submit progress updates and photographs.
- Submit completed work with completion photographs.

### Administrators

- View citywide issues, departments, users, and tasks.
- Create and configure departments and managers.
- Create users and manage roles, departments, and account status.
- Configure priority-based SLA targets.
- Configure duplicate detection radius and reminder intervals.
- Choose a dispatch policy.
- Review citywide analytics and trends.

## User Roles

| Role | Primary scope |
| --- | --- |
| `CITIZEN` | Own issue reports, issue details, and feedback |
| `STAFF` | Assigned tasks, progress updates, and completion submissions |
| `MANAGER` | Department issue queue, assignments, reviews, and analytics |
| `ADMIN` | All issues, departments, users, tasks, settings, and analytics |

Authentication uses NextAuth credentials and an optional Google OAuth provider. JWT sessions contain the user ID, role, department ID, and avatar information. Middleware restricts role-specific dashboard routes, while API guards enforce resource-level authorization.

## Technology Stack

### Frontend

- Next.js 16 App Router
- React 19
- TypeScript 5
- Tailwind CSS 3
- Radix UI
- React Hook Form
- Zod
- TanStack React Query
- Recharts
- Lucide React
- Sonner
- Next Themes

### Backend and Data

- Next.js Route Handlers
- NextAuth 4
- Prisma 6
- PostgreSQL
- bcryptjs
- Cloudinary or local filesystem storage
- OpenStreetMap
- Server-generated ASCII PDF exports

## System Architecture

```text
Browser
  |
  |-- Next.js App Router pages
  |-- API Route Handlers
  |-- NextAuth middleware and sessions
          |
          |-- Permission guards
          |-- Zod validation
          |-- Service layer
          |-- Workflow transition logic
          |-- Prisma ORM
                  |
                  +-- PostgreSQL

Uploads
  +-- Cloudinary when configured
  +-- public/uploads as a local fallback
```

The codebase is organized as follows:

- `src/app`: Public and dashboard pages plus API route handlers.
- `src/client`: UI components, providers, API client, and formatting helpers.
- `src/server/auth`: NextAuth and password helpers.
- `src/server/permissions`: Route and resource-level authorization guards.
- `src/server/services`: Issue, task, analytics, notification, export, and reminder logic.
- `src/server/workflow`: Issue status transitions and task review rules.
- `src/server/storage`: Image validation and upload adapters.
- `src/shared`: Roles, statuses, categories, routes, types, and Zod validators.
- `prisma`: Database schema and seed data.

## Repository Structure

```text
src/
  app/
    (public)/         Landing page, login, and registration
    (dashboard)/      Role-specific dashboards and shared pages
    api/              API route handlers
  client/
    components/      Landing and application UI
    lib/              API client and utility functions
    providers/        Auth, theme, query, and toast providers
  server/
    auth/
    db/
    permissions/
    services/
    storage/
    utils/
    workflow/
  shared/
    constants/
    types/
    validators/
prisma/
  schema.prisma
  seed.ts
  seed-data/
public/
docs/
README.md
```

## Getting Started

### Requirements

- Node.js 20 or later
- npm
- A PostgreSQL-compatible database
- Cloudinary account, optional
- Google OAuth credentials, optional

### Local Setup

```bash
npm install
copy .env.example .env
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```

The application normally runs at `http://localhost:3000`.

For installations without existing Prisma migrations, `npx prisma db push` creates the database schema before seeding. Use `npx prisma migrate deploy` in a deployment that includes committed migrations.

## Environment Variables

Copy `.env.example` to `.env` and configure the required values:

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL pooled connection string |
| `DIRECT_URL` | Yes | Prisma direct PostgreSQL connection string |
| `AUTH_SECRET` | Yes | NextAuth signing secret |
| `NEXTAUTH_SECRET` | Optional | Falls back to `AUTH_SECRET` |
| `NEXTAUTH_URL` | Optional | Local or public application URL |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth client secret |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret |
| `NEXT_PUBLIC_APP_NAME` | Optional | Public application name |
| `NEXT_PUBLIC_APP_URL` | Optional | Public application URL |
| `NEXT_PUBLIC_DEFAULT_LAT` | Optional | Default latitude |
| `NEXT_PUBLIC_DEFAULT_LNG` | Optional | Default longitude |
| `NEXT_PUBLIC_DEMO_MODE` | Optional | Displays quick-demo account buttons |
| `NEXT_PUBLIC_DEMO_PASSWORD` | Optional | Demo UI display value |
| `CRON_SECRET` | For reminders | Bearer secret for `/api/cron/reminders` |
| `SEED_DEFAULT_PASSWORD` | Optional | Common seed-account password; defaults to `Password123!` |

Cloudinary configuration must include all three Cloudinary values. If the configuration is incomplete, the application reports a storage configuration error. Without Cloudinary, uploads are saved under `public/uploads/`.

Generate an authentication secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Database and Seed Data

The Prisma schema contains:

- `User`
- `Department`
- `Location`
- `Issue`
- `Task`
- `TaskUpdate`
- `IssueHistory`
- `Feedback`
- `Notification`
- `SystemConfig`

Enums include:

- Roles: `ADMIN`, `MANAGER`, `STAFF`, `CITIZEN`
- Issue categories: `ROAD_DAMAGE`, `STREETLIGHT`, `DRAINAGE`, `FOOTPATH`, `WASTE_MANAGEMENT`, `PUBLIC_INFRASTRUCTURE`
- Priorities: `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`
- Issue statuses: `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`
- Task statuses: `PENDING`, `IN_PROGRESS`, `COMPLETED`, `REJECTED`

The seed creates Dhaka-based departments, locations, users, and sample issues.

Default system configuration:

| Setting | Default |
| --- | --- |
| City | Dhaka |
| Default coordinates | 23.8103, 90.4125 |
| Low priority SLA | 168 hours |
| Medium priority SLA | 72 hours |
| High priority SLA | 24 hours |
| Critical priority SLA | 8 hours |
| Duplicate radius | 50 meters |
| Dispatch policy | `CATEGORY` |
| Reminder interval | 60 minutes |

## Demo Credentials

Running the seed creates these quick-demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Citizen | `citizen.hasina@civicpulse.gov` | `citizen123` |
| Department manager | `manager.roads@civicpulse.gov` | `manager123` |
| Field staff | `staff.electric@civicpulse.gov` | `staff123` |
| Administrator | `admin@civicpulse.gov` | `admin123` |

Demo credentials are intended for development and demonstrations. Change or disable them in production and set `NEXT_PUBLIC_DEMO_MODE=false`.

## Issue Workflow

The issue lifecycle is:

```text
SUBMITTED
  -> UNDER_REVIEW
  -> ASSIGNED
  -> IN_PROGRESS
  -> RESOLVED
  -> CLOSED
```

Managers and administrators can:

- Verify submitted issues and move them to `UNDER_REVIEW`.
- Set priority and assign department staff to move issues to `ASSIGNED`.
- Reassign pending tasks.
- Review completed tasks and move issues to `RESOLVED`.
- Close resolved issues after citizen feedback is submitted.

Staff can start their own pending task and move an issue to `IN_PROGRESS`. Managers or administrators can approve completed work and resolve the issue.

An issue can be closed directly from `SUBMITTED` or `UNDER_REVIEW` with a close reason:

- `CANCELLED`
- `INVALID`
- `DUPLICATE`

Duplicate closure requires a different issue to be selected as the duplicate target.

Resolved issues can be closed after the configured priority-based SLA period expires. Closed issues keep an append-only issue history record.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:seed` | Apply seed data |

## API Overview

See [docs/API.md](docs/API.md) for endpoint details and query parameters.

Main endpoint groups:

- `/api/auth/*` and `/api/auth/register`
- `/api/issues`
- `/api/tasks`
- `/api/departments`
- `/api/users`
- `/api/locations`
- `/api/settings`
- `/api/analytics/*`
- `/api/notifications`
- `/api/feedback`
- `/api/upload`
- `/api/export/issues/:id/pdf`
- `/api/cron/reminders`

Issue lists support role-based scope, pagination, search, status, priority, category, department, location, date, and sorting filters. Nearby duplicate warnings use the system duplicate radius, which defaults to 50 meters.

Task APIs provide role-based task scope and support progress updates, completion submissions, and manager/admin reviews.

Successful JSON responses use a standard success envelope. Validation and application errors use a standard error envelope. Protected routes require an authenticated session.

## Image Storage

`POST /api/upload` accepts:

- Authenticated users only
- `multipart/form-data`
- Field name: `file`
- JPEG, PNG, or WebP
- Maximum file size: 5 MiB

With complete Cloudinary configuration, images are uploaded to Cloudinary. Without Cloudinary, files are saved in `public/uploads/`.

For ephemeral deployment environments, the local upload fallback requires persistent storage or should be replaced with durable object storage.

## Cron and Reminders

The reminder endpoint is:

```text
GET /api/cron/reminders
Authorization: Bearer <CRON_SECRET>
```

The endpoint:

- Finds tasks that are due soon.
- Finds issues whose priority-based resolution SLA is exceeded.
- Creates or skips duplicate reminder notifications.
- Returns a summary of sent and skipped reminders.

Configure an external cron scheduler or the platform's cron service to call this endpoint securely.

## Deployment

Typical deployment steps:

1. Create a Neon or other PostgreSQL-compatible database.
2. Configure `DATABASE_URL` and `DIRECT_URL`.
3. Configure `AUTH_SECRET` and the public application URL.
4. Configure Cloudinary credentials or persistent storage for local uploads.
5. Apply and generate the database schema:

   ```bash
   npx prisma generate
   npx prisma db push
   npm run prisma:seed
   ```

6. Install dependencies and build the application:

   ```bash
   npm install
   npm run build
   npm run start
   ```

Before production:

- Configure `NEXTAUTH_URL` or the platform's public URL.
- Configure Google OAuth callback URLs if Google login is enabled.
- Use secure random values for `AUTH_SECRET` and `CRON_SECRET`.
- Change or disable demo seed credentials.
- Set `NEXT_PUBLIC_DEMO_MODE=false`.
- Enable database backups and SSL.
- Configure scheduled reminder calls.
- Add persistent storage if local uploads are used.

## Testing and Validation

The repository does not currently include a dedicated automated test runner. Use the following commands to validate changes:

```bash
npm run lint
npm run typecheck
npm run build
```

Run a manual smoke test with the database and seed data:

1. Open the homepage.
2. Log in with all four demo roles.
3. Submit an issue as a citizen.
4. Verify and assign it as a manager.
5. Start, update, and complete it as staff.
6. Review and resolve it as a manager.
7. Submit citizen feedback.
8. Confirm analytics and notification updates.
9. Download an issue PDF report.

## Documentation

- [API Documentation](docs/API.md)
- [Prisma Schema](prisma/schema.prisma)
