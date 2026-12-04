# PharmaGuard 360

PharmaGuard 360 is a pharmacy risk-management and compliance platform for tracking medicine inventory, recalls, prescriptions, expiry exposure, and pharmacy-to-pharmacy stock discovery.

## Features

- **Inventory management:** batch-level stock intake, traceability, and reconciliation.
- **DrugTrace:** recall notices and checks to prevent dispensing affected stock.
- **RxCheck:** prescription-aware dispensing and compliance workflows.
- **Expiry intelligence:** visibility into near-expiry stock and financial exposure.
- **Cold-chain monitoring:** storage-condition logging and review.
- **Pharmacy network:** collaborative stock discovery and transfer workflows.
- **AI Copilot:** read-only operational summaries.
- **Authentication and access control:** JWT-based authentication and pharmacy-scoped access.

## Demo access

There is no shared demo account or default password in the repository. On a new deployment, use **Set up your pharmacy** in the app to create the first pharmacy administrator account. Use the credentials you create there to sign in later; they are specific to your deployment.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Axios, Recharts, Lucide |
| Backend | Node.js 20+, TypeScript, Fastify 5 |
| Database | PostgreSQL 15+ |
| Authentication | JWT and bcrypt |
| API documentation | OpenAPI 3 and Swagger UI |
| Deployment | Vercel (static frontend and serverless API) |

## Run locally

### Prerequisites

- Node.js 20 or newer and npm
- PostgreSQL 15 or newer, with a database created for PharmaGuard

### Configure and start the backend

From the repository root, install the backend dependencies:

```bash
cd backend
npm ci
```

Create `backend/.env` with a PostgreSQL connection string and a private JWT secret:

```dotenv
DATABASE_URL=postgresql://postgres:your-password@localhost:5432/pharmaguard
JWT_SECRET=replace-with-a-private-secret-at-least-32-characters-long
PGSSL=false
```

Apply the database migrations, then start the API:

```bash
npm run migrate
npm run dev
```

Do not commit `.env` files or real credentials. `PGSSL=true` enables certificate-verified TLS for databases that require it.

### Start the frontend

In a second terminal from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Vite proxies `/api` requests to the local backend at `http://localhost:3001`.

On the first visit, choose **Set up your pharmacy** to create the administrator account. Subsequent visits use **Sign in**. A new database has no inventory batches; add medicines and stock before expecting inventory rows.

## API and documentation

The local API base URL is `http://localhost:3001/api/v1`.

- Health check: [`/api/v1/health`](http://localhost:3001/api/v1/health)
- OpenAPI JSON: [`/v3/api-docs`](http://localhost:3001/v3/api-docs)
- Swagger UI: [`/swagger-ui.html`](http://localhost:3001/swagger-ui.html)
- [API overview and developer guide](./documentation/api/API_OVERVIEW.md)
- [Database schema overview](./documentation/database/SCHEMA_OVERVIEW.md)
- [Requirements specification](./documentation/requirements/SRS_PharmaGuard360.md)
- [Postman collection](./documentation/api/PharmaGuard_Part1_Postman_Collection.json)

## Build and test

From the repository root:

```bash
npm ci --prefix backend
npm test --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
```

The PostgreSQL integration tests are skipped unless `DATABASE_URL` is set to a migrated test database.

## Deploy to Vercel

Import this repository into Vercel and set the project root to the repository root. [`vercel.json`](./vercel.json) configures the frontend build and the serverless Fastify API under `/api/*`.

Set these environment variables in the Vercel project:

- `DATABASE_URL`: connection string for a reachable PostgreSQL database.
- `JWT_SECRET`: private secret of at least 32 characters.
- `PGSSL`: set to `true` when the database provider requires TLS.

Apply the backend migrations once against the production database before using the deployment:

```bash
npm ci --prefix backend
npm run migrate --prefix backend
```

The deployed health check is available at `/api/v1/health`. Create your own account through **Set up your pharmacy**; no shared credentials are provided.

## Repository layout

```text
api/                 Vercel serverless API entry point
backend/             Fastify API, PostgreSQL migrations, and tests
documentation/       API, database, requirements, and architecture docs
frontend/            React and Vite application
vercel.json          Vercel build and function configuration
```
