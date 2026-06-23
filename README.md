# Alfred landing site

Marketing homepage — separate Next.js app (port **3003**), like `staff-admin/` and `platform-admin/`.

## Run locally

```bash
cd landing
npm install
npm run dev
```

Open **http://localhost:3003**

## Environment

Loads `../.env` then `landing/.env`. See [`.env.example`](.env.example).

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GUEST_APP_ORIGIN` | Guest app URL for demo + partner apply links |
| `NEXT_PUBLIC_STAFF_ADMIN_ORIGIN` | Staff login button |
| `NEXT_PUBLIC_SHOWCASE_VENUES` | Optional `slug:Name,slug2:Name2` for venue cards |

## Deploy

Deploy this folder as its own Vercel project (root directory: `landing`).

Set the env vars above in Vercel production.
