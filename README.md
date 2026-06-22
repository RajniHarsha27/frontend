# Databricks Pipeline Dashboard

Enterprise dashboard for triggering and monitoring Databricks pipeline runs. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Auth.js (Microsoft Entra ID).

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 (class-based dark mode)
- Auth.js v5 with the Microsoft Entra ID provider
- Axios for the backend API client
- TanStack React Query for data fetching/caching
- React Hook Form + Zod (form validation)
- react-hot-toast for notifications

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Register an app in Microsoft Entra ID (Azure AD):
   - Redirect URI: `http://localhost:3000/api/auth/callback/microsoft-entra-id`
   - Create a client secret
   - Note the Application (client) ID, client secret, and Directory (tenant) ID

3. Copy `.env.local.example` to `.env.local` and fill in:

   ```bash
   AZURE_AD_CLIENT_ID=
   AZURE_AD_CLIENT_SECRET=
   AZURE_AD_TENANT_ID=

   NEXTAUTH_SECRET=   # generate with: openssl rand -base64 32
   NEXTAUTH_URL=http://localhost:3000

   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                  # Routes (App Router)
│   ├── page.tsx          # Login page ("/")
│   ├── (protected)/      # Auth-gated routes (layout adds Navbar/Sidebar)
│   │   ├── dashboard/
│   │   └── history/
│   │       └── [runId]/
│   └── api/auth/[...nextauth]/route.ts
├── components/           # Reusable, generic UI components
├── features/              # Feature-specific components (auth, pipeline)
├── services/              # Axios client + API service functions
├── hooks/                 # React Query hooks, useAuth
├── lib/                   # Auth.js config, utils
├── providers/             # Session/Query/Theme providers
└── types/                  # Shared TypeScript types
```

## Backend API contract

The dashboard expects a backend running at `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`) exposing:

- `POST /api/pipeline/run` — trigger a new pipeline run
- `GET /api/pipeline/history` — list pipeline runs
- `GET /api/pipeline/{runId}` — run metadata
- `GET /api/pipeline/{runId}/logs` — run logs

All requests are sent with `Authorization: Bearer <id_token>` using the Microsoft Entra ID OIDC ID token from the signed-in session. The backend validates the token's issuer (tenant) and audience (this app's own client ID, since no custom API scope is used) and reads user claims (`oid`, `email`, `name`) directly from it.
