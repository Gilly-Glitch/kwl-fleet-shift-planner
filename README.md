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

## Cloudflare setup
1. Create a new D1 database named `kwl-fleet-shift-planner`.
2. Copy its database ID into `wrangler.toml`.
3. Run `wrangler d1 execute kwl-fleet-shift-planner --remote --file=./schema.sql`.
4. Set a strong manager password: `wrangler secret put ADMIN_PASSWORD`.
5. Deploy with `npx wrangler deploy`.

The TV screen is read-only. The manager screen requires the configured password. Do not reuse credentials or databases from any other KWL application.
