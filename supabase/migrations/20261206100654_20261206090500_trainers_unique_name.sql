/*
# Add unique constraint on trainer names

1. Modified Tables
- `trainers`: adds a UNIQUE constraint on `full_name` so seed inserts can be safely re-run.

2. Notes
- Additive change only, no data is modified or removed.
*/
ALTER TABLE trainers ADD CONSTRAINT trainers_full_name_key UNIQUE (full_name);