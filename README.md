# BankShield AI — Static Frontend Mockup

> Predict the Attack. Simulate the Damage. Recover Smarter.

Round 1 static mockup (Next.js 14 + TypeScript + Tailwind). All data is mock data in `src/lib/data.ts`;
there is no backend, database or AI code (per Aethermind 2026 rules before Dec 11, 12:00 PM).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> ./out (deploy to Vercel/Netlify/GitHub Pages)
```

## Structure
```
src/app/            pages: / (dashboard), digital-twin, risk, simulator, impact, recovery, reports
src/components/     Sidebar, Card, Badge, TwinGraph (SVG dependency map), ScenarioPicker
src/lib/data.ts     mock infrastructure, dependency edges, scenarios, impact + recovery helpers
```
