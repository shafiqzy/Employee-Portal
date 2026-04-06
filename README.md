# Employee Portal

A React + Vite + TypeScript project with Tailwind CSS and DaisyUI styling.

## Prerequisites

- Node.js 18+ installed
- npm available from the command line

## Install dependencies

```bash
npm install
```

## Start development server

```bash
npm run dev
```

Then open the local URL shown in the terminal, for example:

```bash
http://localhost:5173
```

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Useful scripts

- `npm run dev` — start Vite development server
- `npm run build` — compile the app for production
- `npm run preview` — locally preview the production build
- `npm run lint` — run ESLint across the project

## Tailwind CSS

This project uses Tailwind CSS v4 via PostCSS. The config files are:

- `tailwind.config.ts`
- `postcss.config.cjs`

The app entry imports the Tailwind CSS entry file from `src/index.css`.

## DaisyUI

This project includes DaisyUI. To use it:

1. Ensure `daisyui` is installed in `package.json`
2. Add `daisyui` to `tailwind.config.ts` under `plugins`
3. Use DaisyUI utility classes directly in your JSX, for example:

```tsx
<button className="btn btn-primary">Save</button>
<div className="card bg-base-100 shadow-md">...</div>
```

DaisyUI is a Tailwind plugin, so no additional CSS import is needed beyond `@import "tailwindcss"` in `src/index.css`.

## Notes

- Keep `package.json` set to `type: "module"`
- Use `postcss.config.cjs` for Tailwind/PostCSS compatibility in this setup
