# Painted Dunes — Outreach CRM

A simple outreach CRM for the band **Painted Dunes**. Track contacts, venues, and outreach (emails, calls, DMs) in one place.

## Features

- **Contacts** — Venue staff, promoters, press, booking agents. Add name, email, phone, type, company, notes.
- **Venues** — Venues you want to play or have played. Location, capacity, primary contact, website, notes.
- **Outreach** — Log every email, call, or DM: who, when, status (pending / sent / replied / booked / declined / no response), subject, summary, and follow-up date.
- **Dashboard** — Overview counts, follow-ups due soon, and recent outreach.

Data is stored in `data/crm.json` (created on first use). No database setup required.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Tech

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **JSON file storage** (no DB required)
