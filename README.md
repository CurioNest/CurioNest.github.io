# Career Atlas

Non-profit, zero-login, community- and AI-assisted Career Atlas built with **React + Vite**, **Cloudflare Workers (Hono)**, and **Cloudflare D1**.

## Local Testing (No Cloudflare Upload)

1. Reset & seed local D1 with all 35 careers, 70 pathways, 76 free study links, and 10 scholarships:
   ```bash
   npm run db:reset
   ```
2. Start local Worker API (`http://localhost:8787`) + Vite Frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Optional: Enable Live Gemini AI Drafting Locally
Create `.dev.vars` in the root folder with:
```
GEMINI_API_KEY=your_key_here
```
Without `.dev.vars`, the app uses the built-in local structured draft synthesizer so you can still test the full AI-draft → Review Queue → Publish-to-D1 workflow offline.

## Future Cloudflare Deployment (When Ready)
1. `npx wrangler d1 create career-atlas-db` and update `database_id` in `wrangler.toml`.
2. `npx wrangler d1 execute career-atlas-db --remote --file=migrations/0001_init.sql`
3. `npx wrangler d1 execute career-atlas-db --remote --file=migrations/0002_seed.sql`
4. Deploy Worker & Pages (`npm run build` + `npx wrangler deploy` / `npx wrangler pages deploy dist`).
