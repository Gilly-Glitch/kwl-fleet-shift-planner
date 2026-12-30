# KWL Fleet Shift Planner

A standalone Cloudflare Worker + D1 application for managing the KWL workshop rota. This project is separate from KWL Driving Diary and uses its own database.

## Shift rules
- Early: 06:00–14:30
- Late: 11:30–20:00
- Days: 09:00–17:00 (fixed)
- Front Desk: 07:00–15:00 (fixed)
- Early and Late teams swap every Monday.
- Early and Late supervisors swap every two weeks.
- Staff start with no seeded names. Add the real team members in the manager screen.
- Date-range overrides are stored separately from the repeating base rota.

## GitHub Actions deployment
The repository includes a workflow that applies D1 migrations and deploys the Worker whenever `main` is updated.

Add these three repository Actions secrets under **Settings → Secrets and variables → Actions**:
- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with Workers Scripts edit and D1 edit permissions for the relevant account.
- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID.
- `ADMIN_PASSWORD`: a strong, unique password for the rota manager.

The D1 database is already referenced in `wrangler.toml`:
- Name: `kwl-fleet-shift-planner`
- ID: `f90829ba-7f52-4ab6-8459-0420156f2118`

Once those secrets are saved, push to `main` or run **Actions → Deploy KWL Fleet Shift Planner → Run workflow**. The workflow applies the migration in `migrations/` before deploying.

Do not reuse credentials or databases from any other KWL application.
