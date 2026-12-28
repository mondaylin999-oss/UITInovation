# UIT Innovation

Official showcase website for award-winning NASA Space Apps Challenge projects from the **University of Information Technology (UIT)**, Myanmar.

This site is a central directory. It does not rebuild the individual project websites.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update project information

All six project records live in `src/data/projects.ts`. Edit that file to change titles, awards, descriptions, technologies, images, and live demo URLs. The pages read from this file.

Replace a live website by setting `liveDemoUrl` to the exact project URL. Leave it as `null` until the real URL is confirmed.

## Replace images

- University logo: `public/images/uit-logo.png`
- Project covers and logos: `public/images/projects/<slug>/`

The current university logo was taken from the official UIT website so it can be replaced with a local official file at any time.

## Current project records

Confirmed from published sources:

- ChainSa — Best Innovation Award — https://chainsa.vercel.app
- AstroMed — Best Presentation Award — live URL still needs to be added
- Garvesty — Outstanding Solution Award — live URL still needs to be added
- Lunaspis — Youth Scientific Excellence Award — https://lunaspis.com

Two showcase slots remain as clearly marked placeholders until the remaining project names, awards, and URLs are supplied.
