## Public Deployment

### Fastest option: Netlify Drop

1. Open `https://app.netlify.com/drop`
2. Drag either of these into the page:
   - `C:\Nithisha web\dist`
   - `C:\Nithisha web\nithisha-portfolio-netlify.zip`
3. Netlify will publish the site and give you a public URL.

### Important notes

- This project already includes the SPA redirect needed for React Router.
- The contact form is configured for Web3Forms through `VITE_WEB3FORMS_ACCESS_KEY`.
- If you later deploy from a Git repository instead of uploading `dist`, add the same env var in your hosting dashboard.

### Local rebuild before redeploying

```powershell
npm run build
```

After rebuilding, upload the updated `dist` folder again.
