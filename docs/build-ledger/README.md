# Public build log (`/build`)

Status: **built, hidden.** `BUILD_LEDGER.public = false` in `src/app/content/commercialFacts.ts`.

## What it shows
One founder-approved snapshot, Jamaica totals only:
- metres of duct laid underground
- chambers installed
- premises passed
- road-opening permits granted
- the approval date

It never shows locations, corridors, route names or dates of future work.

## Data path
Browser → Supabase REST `v_public_build_ledger` (anon key, same pattern as `/reviews`) → `parseLedgerRow`.
The page fails closed. Any missing, negative or malformed field, or an all-zero snapshot, shows
"temporarily unavailable" instead of numbers.

## Turning it on
1. Apply `0001_public_build_ledger.sql` in the TCC repo as a migration. This is a production change and needs founder GO.
2. Construction has started. One person prepares the first snapshot from TCC evidence and a different person approves it.
3. Set `BUILD_LEDGER.public = true` and `value: true` (class stays `PLANNED` until counts are independently checked).
4. Add `<url><loc>https://tellinex.com/build</loc></url>` to `public/sitemap.xml`.
5. PR → CI → merge with founder GO.

## Why approved snapshots, not live counts
`cable_route_segments.segment_length_m` has no as-built flag, so it mixes designed and built routes.
Publishing it would overstate progress. An approved snapshot with an `evidence_ref` can be traced by a regulator.
