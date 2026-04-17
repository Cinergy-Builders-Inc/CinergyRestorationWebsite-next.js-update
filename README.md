
# Cinergy Website - Next.js Converted Starter

This project converts the uploaded static HTML/CSS/JS website into a Next.js app-router project while preserving the existing markup, CSS, images, and JavaScript behavior as closely as possible.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Notes

- Original page markup is rendered through a dynamic Next.js route.
- Existing `.html` URLs are preserved through rewrites, so links like `/about.html` still work.
- Original images now live in `public/images`.
- Original CSS now lives in `src/app/globals.css`.
- Original JavaScript behavior is re-run on client-side route changes through `src/components/SiteBehavior.js`.
- Canonical URLs and SEO copy were preserved from the uploaded site and may still point to the old domain until you update them.
