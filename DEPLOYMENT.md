## Public Deployment

This project is ready for both Netlify and Vercel.

## Required Environment Variable

Set this in your hosting dashboard before publishing:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

## Netlify

### Drag-and-drop publish

1. Run `npm run build`
2. Open `https://app.netlify.com/drop`
3. Drag `C:\Nithisha web\dist` into the page

### GitHub publish

1. Open `https://app.netlify.com/`
2. Choose `Add new site` -> `Import an existing project`
3. Select `GitHub`
4. Pick `NithishaVellaturi/Nithisha-portfolio`
5. Use:
   `Build command: npm run build`
   `Publish directory: dist`
6. Add `VITE_WEB3FORMS_ACCESS_KEY`
7. Deploy the site

## Vercel

1. Open `https://vercel.com/new`
2. Import `NithishaVellaturi/Nithisha-portfolio`
3. Keep the detected Vite settings
4. Add `VITE_WEB3FORMS_ACCESS_KEY`
5. Deploy

## Notes

- React Router support is already configured for both platforms.
- Netlify uses `public/_redirects` and `netlify.toml`.
- Vercel uses `vercel.json`.
