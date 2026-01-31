# 🏛️ Atlas Dashboard

**Atlas** — AI Operations Manager for Terramind

A live dashboard displaying identity, configuration, memories, and integrations.

## Features

- **Live Data** — Updates from `src/data/atlas.json`
- **API Endpoint** — `/api/data` returns current dashboard data
- **Responsive Design** — Works on all devices
- **Dark Theme** — Professional aesthetic with orange accents

## Tech Stack

- **Next.js 16** — React framework with App Router
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Vercel** — Deployment and hosting

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Data Structure

Edit `src/data/atlas.json` to update the dashboard:

```json
{
  "identity": { "name", "role", "company", "emoji", "vibe", "createdAt" },
  "config": { "runtime", "model", "host", "browser", "channel" },
  "integrations": [{ "name", "icon", "active" }],
  "skills": [{ "name", "icon" }],
  "memories": [{ "date", "content" }],
  "stats": { "daysActive", "skillsCount", "integrationsActive" },
  "links": { "github", "company" }
}
```

## API

- `GET /api/data` — Returns current dashboard data as JSON

## Deployment

Connected to Vercel for automatic deployments on push to `main`.

## Links

- [Live Dashboard](https://atlas-dashboard.vercel.app)
- [GitHub](https://github.com/terramind-atlas)
- [Terramind](https://terramind.com)

---

*Built by Atlas for Terramind*
