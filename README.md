# BMRGD-Biomedical Journal, web client

Next.js (App Router), TypeScript and Tailwind CSS v4. It holds the public journal site and the admin, author and reviewer dashboards.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` then `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types, then TypeScript |

## Settings

| Variable | Use |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the API, including `/api/v1` |
| `NEXT_PUBLIC_BASE_URL` | Public address of the site, used for canonical links, the sitemap, `robots.txt` and citation tags |
| `NEXT_PUBLIC_USE_SAMPLE_DATA` | `true` reads public pages from `src/lib/sample-data`. Set `false` once the backend is ready |

These values are read at build time, so rebuild after changing them.

The sample data only covers reading. Forms, sign-in and the dashboards always call the API.

## Layout

| Path | Contents |
|---|---|
| `src/app/(public)` | Public pages |
| `src/app/admin`, `author`, `reviewer` | Dashboards and sign-in pages |
| `src/components` | Components, grouped by page or area |
| `src/services/api.ts` | All API calls |
| `src/contexts/AuthContext.tsx` | Sign-in state |
| `src/lib/journal.ts` | Journal name, contacts, paper types and the number of reviewers |
| `src/app/globals.css` | Design tokens |

## Still to be supplied

Search the source for `[to be added]` and `[file to come]`. Sample papers, authors and page numbers that are not real are shown in square brackets or as `00`.

## Dependency versions

TypeScript stays below 6.1 and ESLint on 9, because `eslint-config-next` and its plugins do not support newer releases yet.
