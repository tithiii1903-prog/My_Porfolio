# Tithi Chouhan — portfolio

Vite + TypeScript, GSAP (ScrollTrigger, Draggable) and Lenis smooth scroll.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/ (deploy to Vercel / Netlify)

## Edit your content
Everything (text, links, projects, certificates, skills) is in `src/content.ts`.
- Certificates: set `file: "/certs/your.pdf"` (put the file in `public/certs/`) to show a "View certificate" button on the card's back.
- Projects: add `live` / `source` URLs to show buttons.
- Résumé download: replace `public/Tithi_Chouhan_Resume.pdf`.

## Images
`public/assets/v/` holds the stickers, paintings and paper texture (cut from your reference images).
The hero avatar sprites are in `public/assets/hero/` (rebuild with `tools/build-hero-sprite.py`).
Hero background: `.hero-bg` in `src/styles.css`.
