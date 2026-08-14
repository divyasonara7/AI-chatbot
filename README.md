# AI Chatbot

A chat interface built with React 19, TypeScript, and Vite, styled with Tailwind CSS v4 and backed by the Gemini API.

## Getting started

```bash
npm install
npm run dev
```

The app redirects `/` to `/chat`, where the chat interface lives.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `tsc -b` and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Notes

Tailwind CSS v4 is wired in through the `@tailwindcss/vite` plugin in [vite.config.ts](vite.config.ts) — there is no `tailwind.config.js` or PostCSS config, and no `content` globs to maintain. Utilities are imported in [src/index.css](src/index.css) via `@import "tailwindcss";`.
