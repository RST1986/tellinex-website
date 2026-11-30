-- PROPOSAL ONLY. Not applied. Target: TCC Supabase (Tellinex-command-centre).
-- Belongs in the tellinex-command-centre migrations once approved; production change needs founder GO.
--
-- Purpose: the public website build log (/build) shows one founder-approved, aggregate snapshot.
-- Counts are entered from TCC evidence, prepared by one person and approved by another (four-eyes).
-- Snapshots are append-only: a correction is a new snapshot, never an edit.

create table if not exists public.build_ledger_snapshots (
  id                  uuid primary key default gen_random_uuid(),
  tenant_id           uuid not null default '00000000-0000-0000-0000-000000000001',
  duct_metres_laid    integer not null check (duct_metres_laid >= 0),
  chambers_installed  integer not null check (chambers_installed >= 0),
  premises_passed     integer not null check (premises_passed >= 0),
  permits_granted     integer not null check (permits_granted >= 0),
  evidence_ref        text not null check (length(evidence_ref) between 3 and 300),
  prepared_by         uuid not null references auth.users(id),
  approved_by         uuid references auth.users(id),
  approved_at         timestamptz,
  created_at          timestamptz not null default now(),
  constraint build_ledger_four_eyes check (approved_by is null or approved_by <> prepared_by),
  constraint build_ledger_approval_pair check ((approved_by is null) = (approved_at is null))
);

alter table public.build_ledger_snapshots enable row level security;

-- Append-only for everyone except the approval step (handled by a TCC RPC, not shown here).
revoke update, delete on public.build_ledger_snapshots from anon, authenticated;

-- Public read: approved rows only, aggregate columns only.
create policy build_ledger_public_read on public.build_ledger_snapshots
  for select to anon using (approved_at is not null);
revoke select on public.build_ledger_snapshots from anon;
grant select (duct_metres_laid, chambers_installed, premises_passed, permits_granted, approved_at)
  on public.build_ledger_snapshots to anon;

create or replace view public.v_public_build_ledger
  with (security_invoker = true) as
  select duct_metres_laid, chambers_installed, premises_passed, permits_granted, approved_at
  from public.build_ledger_snapshots
  where approved_at is not null
  order by approved_at desc
  limit 1;

grant select on public.v_public_build_ledger to anon;
