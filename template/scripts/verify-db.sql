-- Basic verification: adapt to your table names.
-- 1) Do the expected tables exist?
select count(*) as tables_found
from information_schema.tables
where table_schema = 'public'
  and table_name in ('<table_1>', '<table_2>');

-- 2) Is row-level security (RLS) on for all tables?
select count(*) as with_rls
from pg_tables
where schemaname = 'public' and rowsecurity = true;
-- Compare both numbers with the ones expected in the runbook.
