# UIT Innovation

Official showcase website for award-winning NASA Space Apps Challenge projects from the **University of Information Technology (UIT)**, Myanmar.

This site is a central directory. It does not rebuild the individual project websites.

The visual system uses the UIT logo teal, a light and dark theme, glass cards, and a NASA Earth-at-night hero. Visitors can switch English and Myanmar, and press Ctrl+K or Command+K to search pages and projects. Myanmar text uses the SIL Open Font License Noto Sans Myanmar files in `src/fonts`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update project information

Project records live in `src/data/projects.ts`. Edit that file to change titles, awards, descriptions, technologies, screenshots, demo videos, demo login credentials, team details, timelines, images, live demo URLs, and GitHub URLs. The pages read from this file.

Replace a live website by setting `liveDemoUrl` to the exact project URL. Leave it as `null` until the real URL is confirmed.

## Replace images

- University logo: `public/images/uit-logo.png`
- Project covers, logos, and live screenshots: `public/images/projects/<slug>/`
- Project walkthrough videos: `public/media/demos/`

The current university logo was taken from the official UIT website so it can be replaced with a local official file at any time.

## Current project records

Seven project websites are published now.

- ChainSa — Best Innovation Award — https://chainsa.vercel.app/ — https://github.com/mondaylin999-oss/ChainSa
- Mission: Moonbound — Junior Astronaut Mission Trainer — https://stardevsnasa.vercel.app/ — https://github.com/Zagaw/Build_A_Junior_Astronaut_Mission_Trainer
- Anyar — https://anyar-eta.vercel.app/ — https://github.com/felixpotar66/anyar
- Lunaspis — Youth Scientific Excellence Award — https://lunaspis.com — https://github.com/DevHuang1/lunaspis
- Garvesty — Outstanding Solution Award — https://velluz-dev.github.io/NASA/ — https://github.com/Alphathanlwin/NASA
- OrbitBridge: Space Mission Architect — Honorable Mention Award — https://orbitbridge-mission-architect.netlify.app — https://github.com/taite-ang-saiyin/orbitbridge-mission-architect
- AstroMed — Intelligent Healthcare Beyond Earth's Reach — Global Nominee and Best Presentation Award — https://astro-med-ashy.vercel.app/login — https://github.com/Planet-Coders/AstroMed
  - Demo login, password `password` for every account: Astronaut `john@aahms.demo`, Flight Surgeon `surgeon@aahms.demo`, Mission Commander `vance@aahms.demo`, Ground Control `ground@aahms.demo`, Super Admin `admin@aahms.demo`
