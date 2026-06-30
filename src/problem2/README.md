# Currency Exchange

A React currency exchange web application built with TypeScript, Vite, and Tailwind CSS.

## Features

- Real-time currency conversion using live token prices
- Swap direction between source/target currencies
- Conversion history persisted in localStorage
- Dark/Light theme with persistence
- Form validation with Zod
- Responsive design

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router v7
- React Hook Form + Zod
- Axios
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── app/            # App shell (layout, routing, providers)
├── features/       # Feature modules (exchange, history)
├── shared/         # Reusable components, hooks, utils, API
├── styles/         # Global CSS
└── main.tsx        # Entry point
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
