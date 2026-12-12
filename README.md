# BibleStem

Scripture-first Bible study on the web — **Next.js** (App Router), React, TypeScript, and Tailwind CSS.

## Prerequisites

- **Node.js 24** (see `package.json` `engines`)

## Setup

```bash
npm install
cp env.example .env.local   # add Supabase URL + anon key if using live catalog / auth
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Interactive learning

- Open `/explore` for the eight pilot collections. Edit evidence labels, questions and citations in [exhibits.ts](lib/explore/exhibits.ts). Verify each claim against the cited source. Keep the [illustrations](docs/EXPLORE_ARTWORK.md) separate from evidence.
- Open `/arena` for three-stage practice. Guests and accounts on the pre-Arena schema can use tab storage. The scratchpad stays in memory. Closing a tab can lose its local practice history.
- Account sync uses [migration 014](supabase/migrations/014_arena_sessions.sql) after migration 013. It also updates study-time authorization. Before release, test with two accounts on a staging database. Confirm owner-only reads and writes, stale revision rejection, export and account deletion. Applying the migration does not upload tab sessions.

## Scripts

| Command | Description |
|--------|-------------|
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run type-check` | TypeScript |
| `npm run lint` | ESLint |
| `npm run check:explore-links` | Verify live Explore and Arena sources, including the ESV reference in each passage title |
| `npm test` | Lesson, collection and Arena tests |
| `npm run check:app-readiness` | Typecheck + lint + lesson copy checks |

## Environment variables

See **`env.example`**. Client-safe values use **`NEXT_PUBLIC_*`**. Never put the Supabase **service role** key in client code; it is for server-side scripts only (e.g. `npm run sync:supabase:reader`).

## Contributing / agents

Read **`AGENTS.md`** for stack details and repo layout (this is **not** a Vue/Vite project).
