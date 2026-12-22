# Erik Henning — Portfolio (`erikhenning927.github.io`)

Bilingual (PT-BR default + EN via toggle or `?lang=en`) engineering portfolio built with **React 19, TypeScript, Vite, and Tailwind CSS v4**, configured for free deployment on **GitHub Pages** via GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (`https://erikhenning927.github.io`)

1. Create an empty public repository named **`ErikHenning927.github.io`** under `ErikHenning927`.
2. Push this repo:
   ```bash
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: `GitHub Actions`**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on every push to `main`.

## Connecting a Custom Domain (`erikhenning.dev`) Later

1. Purchase `erikhenning.dev` (e.g., Cloudflare Registrar or Porkbun).
2. Add a `public/CNAME` file containing:
   ```
   erikhenning.dev
   ```
3. Configure DNS records at your registrar pointing to GitHub Pages:
   - `A` records for `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `CNAME` record for `www`: `erikhenning927.github.io.`
4. In GitHub **Settings → Pages → Custom domain**, set `erikhenning.dev` and enable **Enforce HTTPS**.
