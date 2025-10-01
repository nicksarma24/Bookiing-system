Simple Booking System built with Next.js (App Router) and Tailwind CSS. Data is stored in local JSON files under `data/`.

### Tech
- Next.js 15 (App Router)
- Tailwind CSS v4
- Storage: local JSON files (no external DB)
- Deployment: Works on any Node host. For persistence with local JSON, use a host with a writable persistent filesystem (e.g., Render Web Service with a Persistent Disk).

### Features
- Driver Management: add drivers and list all drivers
- Booking Management: create bookings, list with customer, route, driver
- Update Booking Status: Pending → Completed

### Structure
```
src/app/
  page.js                 # Home links
  drivers/page.js         # Driver form + list
  bookings/page.js        # Booking form + table + status update
app/api/
  drivers/route.js        # GET/POST drivers
  bookings/route.js       # GET/POST/PATCH bookings
lib/storage.js            # JSON read/write helpers
data/
  drivers.json
  bookings.json
```

### Run locally
1. Install deps
   npm install
2. Start dev
   npm run dev
3. Open
   http://localhost:3000

### Deploy

#### Option A: Render (persistent JSON storage)
Use this if you want the `data/*.json` files to persist across deploys/restarts without adding a database.

1. Push the project to GitHub.
2. On Render, create a new Web Service and select your repo.
3. Environment
   - Build Command: `npm run build`
   - Start Command: `npm run start`
   - Runtime: Node 18+ (default is fine)
4. Add a Persistent Disk
   - Size: at least 1 GB (small is fine)
   - Mount Path: `./data`
   - This ensures `data/drivers.json` and `data/bookings.json` are writable and persist.
5. Deploy. Visit the service URL and use `/drivers` and `/bookings`.

#### Option B: Vercel/Netlify (ephemeral JSON, demo only)
Serverless file systems are read-only or ephemeral. Writes to `data/*.json` will not persist across runs.

1. Push to GitHub and import the repo in Vercel/Netlify.
2. Deploy with defaults.
3. Note: `data/` writes may be discarded after the function completes or on the next cold start. For durable persistence on these platforms, switch to a database (e.g., MongoDB Atlas, Supabase) instead of local JSON.
