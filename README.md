# Rick & Morty Explorer

A responsive web app to browse, search, and filter all 826 characters from the Rick and Morty universe.

**Live demo:** [rick-and-morty-explorer-pi.vercel.app](https://rick-and-morty-explorer-pi.vercel.app)

## Features

- Search characters by name in real time
- Filter by status: Alive, Dead, or Unknown
- Paginated results (20 characters per page)
- Character detail modal with episode count, origin, and location
- Skeleton loading states and error handling
- Fully responsive layout

## Tech stack

- React 18 (hooks: useState, useEffect, useCallback)
- Rick and Morty REST API
- CSS-in-JS (no external UI libraries)
- Git / GitHub

## Getting started
```bash
git clone https://github.com/daniangadev-sys/Rick-and-Morty-Explorer.git
cd Rick-and-Morty-Explorer
npm install
npm start
```

## What this demonstrates

- Async data fetching with error and loading state handling
- Reusable component architecture
- Client-side filtering and pagination
- Clean code without unnecessary dependencies