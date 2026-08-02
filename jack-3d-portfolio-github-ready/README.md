# Jack — 3D Creator Portfolio

A responsive portfolio landing page built with React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Customize

- Change the name and introduction in `src/sections/HeroSection.tsx`.
- Replace `hello@jack3d.com` in `HeroSection.tsx` and `src/components/Buttons.tsx`.
- Replace service descriptions in `src/sections/ServicesSection.tsx`.
- Replace project titles, links, and images in `src/sections/ProjectsSection.tsx`.
- Remote image URLs are used exactly as supplied in the design brief. Download them into `public/assets` if you need a fully self-hosted site.

## Notes

A standalone `preview.html` is included for quick viewing without installing Node dependencies. Open it in a browser while connected to the internet so the remote fonts and images can load.

## Deploy to GitHub Pages

1. Create a public GitHub repository named exactly `jack-3d-portfolio`.
2. Upload all files in this project folder, including the hidden `.github` folder.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for the deployment workflow to finish.
6. Visit `https://YOUR_USERNAME.github.io/jack-3d-portfolio/`.

If you rename the repository, update `base` in `vite.config.ts` to `'/YOUR_REPOSITORY_NAME/'`.
