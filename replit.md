# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── get-clearance-ready/ # Sales funnel React app (primary)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Artifacts

### `artifacts/get-clearance-ready` — Sales Funnel Web App

React + Vite frontend-only sales funnel for "Get Clearance Ready" digital product.

- **Pages**: Landing → Checkout → Upsell → Confirmation
- **Color scheme**: American flag red (#bf0a30), navy (#0a1628, #0d1f3c), white
- **Router**: Wouter with `BASE_URL` prefix
- **Design**: No-nav, single CTA per page, mobile responsive
- **Products**: SF-86 Instructional Video ($99) + 1-on-1 Consultation upsell ($300)
- **Compliance**: "NO REFUNDS", "Not affiliated with any government agency", "No guarantees of outcome" on every relevant page
- **Payment**: Stripe-ready checkout form (currently simulated with a 1.5s delay before redirect)

Pages:
- `/` — Landing page with problem box + purchase box
- `/checkout` — Name, email, phone, address form + order summary
- `/upsell` — Consultation offer ($300) with skip option
- `/confirmation` — Success page for video or video + consultation

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Not currently used by the sales funnel (frontend-only).

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.
