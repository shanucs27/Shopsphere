# ShopSphere - React + TypeScript Storefront

A responsive e-commerce storefront built to showcase modern frontend skills.

## Features
- Product catalog fetched from a REST API (dummyjson.com) with loading states and an offline mock-data fallback
- Search, category filter and sorting using memoized derived state
- Cart drawer with quantity controls, totals and persistence (Zustand + localStorage)
- Fully responsive grid (1 to 4 columns), dark mode via prefers-color-scheme
- Small reusable, typed components

## Tech stack
React 18, TypeScript (strict), Vite, Tailwind CSS v4, Zustand

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy
Push to GitHub, then import the repo in Vercel or Netlify (build: `npm run build`, output: `dist`).
