# PILAR Empresarial · Web (Astro 6)

Ecosistema web de [pilarempresarial.mx](https://pilarempresarial.mx) — marketplace B2B2B que **diagnostica · cuantifica · conecta** la salud empresarial de PyMEs mexicanas.

## Stack
- **Astro 6** · build estático (zero-JS por defecto)
- **Cloudflare Pages** · deploy automático en push a `main`
- **Node 22+** (requisito Astro 6)

## Arquitectura
- `src/layouts/Base.astro` — head, GTM (`GTM-WNWC499F`), schema, chrome y `leads.js` en un solo lugar.
- `src/components/` — Nav, Footer.
- `src/styles/global.css` — sistema de diseño (Navy `#1A2348` · Lima `#B3D800` · Ink `#0D1120`).
- `src/content/` — colecciones: `centro` (13), `reformas` (18), `pyme` (7) vía Content Layer API.
- `public/` — assets, favicons, `_headers`, `_redirects`, `robots.txt`, `leads.js`.

## Comandos
```bash
npm install
npm run dev      # localhost:4321
npm run build    # → dist/
```

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`

---
Designed by Soul Lens (https://soullensstudios.live) · Powered by Xplorers Startups (https://xplorerstartups.ai)
