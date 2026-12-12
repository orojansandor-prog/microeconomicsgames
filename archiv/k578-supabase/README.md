# Archived Supabase pieces (K-578 A + K-571 C, 2026-12-12)

microeconomicsgames.com runs without sign-in and without a leaderboard since this change.
These files are kept here, outside `src/` and `netlify/functions/`, so they are neither built nor deployed:

- `Leaderboard.tsx`: the per-level leaderboard component.
- `scores.ts`: the Supabase version of `src/lib/scores.ts` (score insert, leaderboards).
- `supabase-keepalive.mts`: the scheduled keepalive function (was `netlify/functions/`, schedule `17 5 * * *`).

The paused Supabase project was not touched. Sign-in, admin and progress code (`src/lib/auth.tsx`,
`src/lib/supabase.ts`, `src/lib/progress.ts`, `src/components/auth/*`, `src/pages/AdminPage.tsx`) stays in
`src/` but nothing imports it any more.
