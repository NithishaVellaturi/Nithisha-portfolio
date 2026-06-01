# Nithisha Portfolio

Modern personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Highlights

- Responsive single-page portfolio with smooth section navigation
- Dark and light theme support
- Animated hero, skills, timelines, and project showcase
- Contact form powered by Web3Forms
- Deployment-ready for Netlify and Vercel

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- React Icons

## Local Development

```powershell
npm install
npm run dev
```

Open:

`http://127.0.0.1:4173/`

Do not open `index.html` directly with `file:///`.

## Production Build

```powershell
npm run build
npm run preview
```

## Environment Variable

Create a local env file for the contact form:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

## Deployment

This repo already includes:

- `public/_redirects` for Netlify SPA routing
- `netlify.toml` for Netlify build settings
- `vercel.json` for Vercel SPA rewrites

See [DEPLOYMENT.md](./DEPLOYMENT.md) for platform-specific steps.
