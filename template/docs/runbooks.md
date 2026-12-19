# Runbooks

One section per database change. The human runs them, never Claude.

## Template

### NNN — <short title>
- **When:** before trying <feature>.
- **Where:** the database SQL editor.
- **File:** `scripts/sql/NNN-<title>.sql`
- **Steps:**
  1. Open the SQL editor.
  2. Paste and run the file.
  3. Run the check query `scripts/verify-db.sql`.
- **Expected result:** <for example "4 and 4">.
- **If something goes wrong:** <how to roll back>.
- **Status:** to run / run on YYYY-MM-DD.
