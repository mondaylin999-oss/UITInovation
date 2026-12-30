export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type TeamMember = {
  name: string;
  role: string;
};

export type TimelineEvent = {
  date: string;
  title: string;
  detail: string;
};

export type Achievement = {
  title: string;
  event: string;
  date: string;
  confirmed: boolean;
  detail: string;
};

export type DemoVideo = {
  src: string;
  poster: string;
  captions: string;
  title: string;
  note: string;
};

export type DemoAccount = {
  role: string;
  email: string;
};

export type DemoCredentials = {
  password: string;
  note: string;
  accounts: DemoAccount[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  award: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solutionStatement: string;
  objectives: string[];
  keyFeatures: string[];
  technologies: string[];
  coverImage: string;
  projectLogo: string;
  liveDemoUrl: string | null;
  githubUrl?: string;
  teamName?: string;
  teamMembers?: TeamMember[];
  teamNote?: string;
  screenshots: Screenshot[];
  demoVideo: DemoVideo;
  demoCredentials?: DemoCredentials;
  timeline: TimelineEvent[];
  achievement: Achievement;
  detailsPending?: boolean;
};

const challengeOpen: TimelineEvent = {
  date: "14 November 2026",
  title: "Challenge opens at UIT",
  detail:
    "NASA Space Apps Challenge Yangon 2026 opened at the University of Information Technology, with support from the Myanmar Space Agency.",
};

const awardDay: TimelineEvent = {
  date: "19 November 2026",
  title: "Yangon award ceremony",
  detail:
    "The Myanmar Space Agency held the local award ceremony for NASA Space Apps Challenge Yangon 2026.",
};

const unpublishedRole = "Role not published";

export const projects: Project[] = [
  {
    id: "chainsa",
    slug: "chainsa",
    title: "ChainSa — Myanmar EarthLens",
    award: "Best Innovation Award",
    tagline: "NASA Earth observation data for Myanmar, turned into clear trends.",
    shortDescription:
      "A bilingual platform that helps people explore rainfall, temperature, soil moisture, and related NASA observations across Myanmar.",
    fullDescription:
      "ChainSa, also presented as Myanmar EarthLens, is a team project from the NASA Space Apps Challenge Yangon 2026. It uses NASA Earth observation data so visitors can explore environmental conditions across Myanmar, including rainfall, temperature, and soil moisture. The live application combines a local map, observation charts, and an assistant that answers from retrieved NASA facts.",
    problemStatement:
      "NASA climate and Earth observation records are valuable, but they are difficult for many students, communities, and local decision makers to inspect directly. ChainSa was developed to make those observations easier to find, compare, and understand for places in Myanmar.",
    solutionStatement:
      "ChainSa turns those records into a live workspace: visitors can open a Myanmar map, inspect NASA POWER observations, read trend checks, and ask an assistant that answers from retrieved NASA facts in English or Myanmar.",
    objectives: [
      "Present NASA Earth observation data for Myanmar in a clear, explorable interface.",
      "Help visitors inspect rainfall, temperature, soil moisture, and related conditions by place.",
      "Keep unavailable or incomplete observations visible as missing data rather than invented values.",
      "Support both English and Myanmar in the project experience.",
    ],
    keyFeatures: [
      "Interactive map of Myanmar states and regions, with township selection.",
      "NASA POWER observations for precipitation, air temperature, soil wetness, solar radiation, and wind.",
      "Charts, descriptive statistics, and views of observed trends for a selected place and date range.",
      "Chat that answers from retrieved NASA facts.",
      "Bilingual English and Myanmar interface.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet", "NASA POWER"],
    coverImage: "/images/projects/chainsa/screens/01-home.png",
    projectLogo: "/images/projects/chainsa/chainsa-logo.png",
    liveDemoUrl: "https://chainsa.vercel.app/",
    githubUrl: "https://github.com/mondaylin999-oss/ChainSa",
    teamName: "DUWIN",
    teamMembers: [
      { name: "May Phu Pwint Nan Paing", role: unpublishedRole },
      { name: "Monday Lin Paing Kee", role: unpublishedRole },
    ],
    teamNote:
      "These names appear in public posts about Team DUWIN and ChainSa. The full roster and individual roles were not published.",
    screenshots: [
      {
        src: "/images/projects/chainsa/screens/01-home.png",
        alt: "ChainSa home screen with the Myanmar landscape hero and Explore Live Trends button",
        caption: "Live home screen from chainsa.vercel.app.",
      },
      {
        src: "/images/projects/chainsa/screens/03-trends.png",
        alt: "ChainSa Significant Trends page checking NASA POWER air temperature across Myanmar",
        caption: "Significant Trends page after observation checks completed.",
      },
    ],
    demoVideo: {
      src: "/media/demos/chainsa.mp4",
      poster: "/images/projects/chainsa/screens/01-home.png",
      captions: "/media/demos/chainsa.vtt",
      title: "ChainSa live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live ChainSa website.",
    },
    timeline: [
      challengeOpen,
      {
        date: "14 November 2026",
        title: "Public repository created",
        detail: "The ChainSa GitHub repository was created during the challenge.",
      },
      {
        date: "19 November 2026",
        title: "Best Innovation Award",
        detail: "Team DUWIN publicly shared that ChainSa received the Best Innovation Award at the Yangon local event.",
      },
      awardDay,
      {
        date: "23 December 2026",
        title: "Latest public code update",
        detail: "The public ChainSa repository shows a later code push after the challenge weekend.",
      },
    ],
    achievement: {
      title: "Best Innovation Award",
      event: "NASA Space Apps Challenge Yangon 2026",
      date: "19 November 2026",
      confirmed: true,
      detail:
        "Team DUWIN received the Best Innovation Award for ChainSa. The local ceremony was presented with the Myanmar Space Agency.",
    },
  },
  {
    id: "moonbound",
    slug: "moonbound",
    title: "Mission: Moonbound",
    award: "NASA Space Apps Challenge 2026",
    tagline: "A junior astronaut mission trainer for a journey to the Moon.",
    shortDescription:
      "An interactive junior astronaut trainer from Team Star Devs that walks players through launch, a lunar journey, an outpost mission, and the return to Earth.",
    fullDescription:
      "Mission: Moonbound is Team Star Devs’ junior astronaut mission trainer, built for the NASA Space Apps Challenge 2026 challenge “Build a Junior Astronaut Mission Trainer.” The live site opens with a 3D journey from Earth to the Moon. Players then take part in a lunar outpost mission that uses real Sun and sunlight context, crew roles, and mission choices, followed by a return journey home.",
    problemStatement:
      "Young learners often meet spaceflight as a set of facts rather than as a sequence of decisions. Mission: Moonbound was developed so junior astronauts can experience launch, travel, life on a lunar outpost, and return through a playable mission trainer.",
    solutionStatement:
      "The live trainer turns that journey into a playable sequence: players travel from Earth to the Moon, choose a destination, and practice outpost decisions with crew roles, NASA solar context, and a return home.",
    objectives: [
      "Help young players experience a lunar mission as a connected journey, outpost stay, and return.",
      "Use real space context, including Earth–Moon distance and NASA solar observations, inside an educational simulation.",
      "Let players practice mission choices such as power, life support, supplies, and crew safety.",
    ],
    keyFeatures: [
      "Opening journey from Earth toward the Moon, with a launch countdown and destination choice.",
      "3D lunar outpost game with meters for power, life support, supplies, radiation, and each mission day.",
      "Crew roles, mission jobs, responses to solar storms, and a return journey with reentry and splashdown.",
      "Cadet and Commander guidance, NASA facts, and save/resume of mission progress.",
    ],
    technologies: ["React", "Three.js", "Vite", "NASA SDO", "NASA DONKI"],
    coverImage: "/images/projects/moonbound/screens/02-title.png",
    projectLogo: "/images/projects/moonbound/logo.svg",
    liveDemoUrl: "https://stardevsnasa.vercel.app/",
    githubUrl: "https://github.com/Zagaw/Build_A_Junior_Astronaut_Mission_Trainer",
    teamName: "Star Devs",
    teamNote: "The live site and repository credit Team Star Devs. Student names and roles were not published.",
    screenshots: [
      {
        src: "/images/projects/moonbound/screens/01-launch.png",
        alt: "Mission: Moonbound screen showing arrival at the Moon after the Earth journey",
        caption: "Arrival screen after the Earth-to-Moon journey.",
      },
      {
        src: "/images/projects/moonbound/screens/02-title.png",
        alt: "Mission: Moonbound title screen presented by Team Star Devs",
        caption: "Title screen from the live mission trainer.",
      },
      {
        src: "/images/projects/moonbound/screens/03-mission.png",
        alt: "Mission: Moonbound destination screen with the Moon available and Mars locked",
        caption: "Destination choice: the Moon is playable and Mars is locked.",
      },
    ],
    demoVideo: {
      src: "/media/demos/moonbound.mp4",
      poster: "/images/projects/moonbound/screens/02-title.png",
      captions: "/media/demos/moonbound.vtt",
      title: "Mission: Moonbound live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live Mission: Moonbound website.",
    },
    timeline: [
      challengeOpen,
      {
        date: "14 November 2026",
        title: "Public repository created",
        detail: "The Mission: Moonbound GitHub repository was created during the challenge.",
      },
      {
        date: "15 November 2026",
        title: "Challenge build published",
        detail: "The public repository’s last recorded push during the challenge weekend was on 15 November 2026.",
      },
      {
        date: "Live site",
        title: "Mission trainer published",
        detail: "Team Star Devs published the playable trainer at stardevsnasa.vercel.app.",
      },
    ],
    achievement: {
      title: "NASA Space Apps Challenge 2026",
      event: "Build a Junior Astronaut Mission Trainer",
      date: "November 2026",
      confirmed: false,
      detail:
        "The live project and repository present Mission: Moonbound as a NASA Space Apps Challenge 2026 entry. A Yangon local award for this team was not confirmed in public sources.",
    },
  },
  {
    id: "anyar",
    slug: "anyar",
    title: "Anyar",
    award: "NASA Space Apps Challenge 2026",
    tagline: "Know your land. Plan your future.",
    shortDescription:
      "A farm planning platform that maps a field, shows NASA weather signals, and helps visitors compare crop calendars, prices, and next field checks.",
    fullDescription:
      "Anyar is a farm decision support application presented for NASA Space Apps Challenge 2026 in Magway. Visitors can draw a field on satellite imagery, review NASA weather and Earth observation context, compare crop calendar options, check crop prices, and ask a public AI advisor about crops, pests, and weather. The live site describes the guidance as exploratory: satellite context supports local judgment and does not replace field checks or agronomic advice.",
    problemStatement:
      "Farmers need a practical way to connect a specific field with weather history, crop calendars, and market information. Anyar was developed so a visitor can start from a mapped field and inspect evidence they can check locally before planning a season.",
    solutionStatement:
      "Anyar starts from a mapped field, then shows NASA rainfall, temperature, and related signals beside crop-calendar options, market prices, and a public advisor. The live site keeps those outputs labeled as exploratory support for local judgment.",
    objectives: [
      "Let a visitor map and save a farm boundary on satellite imagery.",
      "Present NASA rainfall, temperature, and related Earth observation signals for that field.",
      "Support comparison of crop calendars, lookup of crop prices, and a public agriculture advisor.",
    ],
    keyFeatures: [
      "Smart farm mapping: draw and save a field boundary on satellite imagery.",
      "NASA Earth observations, including POWER weather history, GPM rainfall, and labeled MODIS and SMAP layers.",
      "Crop planning with local crop calendar options and season plans for different choices.",
      "Crop prices by crop, region, and market.",
      "Public AI advisor for crops, pests, weather, and plant photos, with no account required.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Leaflet", "NASA POWER", "GPM IMERG", "FAO Crop Calendar"],
    coverImage: "/images/projects/anyar/screens/01-home.png",
    projectLogo: "/images/projects/anyar/logo.svg",
    liveDemoUrl: "https://anyar-eta.vercel.app/",
    githubUrl: "https://github.com/felixpotar66/anyar",
    teamNote:
      "The live site labels the project NASA Space Apps Challenge 2026 · Magway. Team name, student names, and roles were not published.",
    screenshots: [
      {
        src: "/images/projects/anyar/screens/01-home.png",
        alt: "Anyar home screen over Magway fields with the heading Know your land. Plan your future.",
        caption: "Live home screen from anyar-eta.vercel.app.",
      },
      {
        src: "/images/projects/anyar/screens/02-draw.png",
        alt: "Anyar field drawing map centered on Magway satellite imagery",
        caption: "Field mapping screen for drawing a farm boundary.",
      },
      {
        src: "/images/projects/anyar/screens/03-results.png",
        alt: "Anyar Magway demo farm results with crop recommendations",
        caption: "Magway demo farm results and crop options.",
      },
      {
        src: "/images/projects/anyar/screens/04-crops.png",
        alt: "Anyar crop planning page for the Magway demo farm baseline",
        caption: "Crop planning page for the demo farm baseline.",
      },
      {
        src: "/images/projects/anyar/screens/05-prices.png",
        alt: "Anyar crop prices page showing rice prices for Yangon Region",
        caption: "Crop prices page for rice in Yangon Region.",
      },
      {
        src: "/images/projects/anyar/screens/06-advisor.png",
        alt: "Anyar public AI agriculture advisor with plant health, pest, and weather prompts",
        caption: "Public AI advisor for crops, pests, and weather.",
      },
      {
        src: "/images/projects/anyar/screens/07-explore.png",
        alt: "Anyar Explore Myanmar 3D atlas showing Magway rainfall climate context",
        caption: "Explore Myanmar atlas with Magway climate context.",
      },
    ],
    demoVideo: {
      src: "/media/demos/anyar.mp4",
      poster: "/images/projects/anyar/screens/01-home.png",
      captions: "/media/demos/anyar.vtt",
      title: "Anyar live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live Anyar website.",
    },
    timeline: [
      {
        date: "15 November 2026",
        title: "Public repository created",
        detail: "The Anyar GitHub repository was created on 15 November 2026.",
      },
      {
        date: "Live site",
        title: "Magway farm planner published",
        detail: "The live site presents Anyar as NASA Space Apps Challenge 2026 · Magway.",
      },
      {
        date: "1 December 2026",
        title: "Latest public code update",
        detail: "The public Anyar repository shows a later code push after the challenge.",
      },
    ],
    achievement: {
      title: "NASA Space Apps Challenge 2026",
      event: "Magway presentation",
      date: "November 2026",
      confirmed: false,
      detail:
        "The live site labels Anyar as NASA Space Apps Challenge 2026 · Magway. A named local award for this team was not confirmed in public sources.",
    },
  },
  {
    id: "lunaspis",
    slug: "lunaspis",
    title: "Lunaspis",
    award: "Youth Scientific Excellence Award",
    tagline: "Orbital transit and ISS simulator.",
    shortDescription:
      "A cooperative 3D space simulator that runs in real time, created by Team INTERFELLAS for walking a space station, flying orbital transit, and running crew missions.",
    fullDescription:
      "Lunaspis was built by Team INTERFELLAS and received the Youth Scientific Excellence Award at the NASA Space Apps Challenge Yangon 2026, presented by the Myanmar Space Agency. The live project is a cooperative 3D simulator for six players that runs in real time: visitors can walk the space station, team up with friends, and build a space mission. The public site includes orbital transit, an ISS interior, crew roles, and team rooms.",
    problemStatement:
      "Orbital motion and space station operations are difficult to picture from textbook descriptions alone. Lunaspis was developed as an interactive simulator so visitors can explore orbital transit and the International Space Station through the project’s live website.",
    solutionStatement:
      "Lunaspis turns those operations into a live cooperative simulator: visitors can open the flight deck, follow a mission guide, join a crew, and explore orbital transit and the station in the browser.",
    objectives: [
      "Present orbital transit and ISS concepts through an interactive 3D simulator.",
      "Give visitors a live project they can open, join with friends, and explore directly.",
      "Share a space science experience that students built for the Yangon local event.",
    ],
    keyFeatures: [
      "Walkable space station interior and orbital transit simulation.",
      "Team rooms for up to six players, with crew roles for Earth and space teams.",
      "Mission flow covering briefing, crew setup, and launch.",
      "Voice communication for the whole crew and a public live website for exploring the project.",
    ],
    technologies: ["Three.js", "Express", "Socket.IO", "WebRTC", "WebGL"],
    coverImage: "/images/projects/lunaspis/screens/01-flight-deck.png",
    projectLogo: "/images/projects/lunaspis/logo.svg",
    liveDemoUrl: "https://lunaspis.com",
    githubUrl: "https://github.com/DevHuang1/lunaspis",
    teamName: "INTERFELLAS",
    teamMembers: [
      { name: "Thu Ta Sitt", role: unpublishedRole },
      { name: "Lu Maw Aung", role: unpublishedRole },
      { name: "Yin Min Htike", role: unpublishedRole },
      { name: "Ye Hein Thuta Aung", role: unpublishedRole },
      { name: "Kaung Htet Thar", role: unpublishedRole },
      { name: "Yan Myo Thura Ko", role: unpublishedRole },
    ],
    teamNote: "These names were published by Team INTERFELLAS. Individual project roles were not published.",
    screenshots: [
      {
        src: "/images/projects/lunaspis/screens/01-flight-deck.png",
        alt: "Lunaspis flight deck with Earth and the station structure behind the mission controls",
        caption: "Live flight deck from lunaspis.com.",
      },
      {
        src: "/images/projects/lunaspis/screens/02-guide.png",
        alt: "Lunaspis how-to-play guide showing seven mission desks",
        caption: "How-to-play guide for the seven mission desks.",
      },
    ],
    demoVideo: {
      src: "/media/demos/lunaspis.mp4",
      poster: "/images/projects/lunaspis/screens/01-flight-deck.png",
      captions: "/media/demos/lunaspis.vtt",
      title: "Lunaspis live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live Lunaspis website.",
    },
    timeline: [
      challengeOpen,
      {
        date: "14 November 2026",
        title: "Public repository created",
        detail: "The Lunaspis GitHub repository was created during the challenge.",
      },
      {
        date: "15 November 2026",
        title: "Challenge build published",
        detail: "The public repository’s last recorded push during the challenge weekend was on 15 November 2026.",
      },
      {
        date: "19 November 2026",
        title: "Youth Scientific Excellence Award",
        detail: "Team INTERFELLAS publicly shared that Lunaspis received the Youth Scientific Excellence Award.",
      },
      awardDay,
    ],
    achievement: {
      title: "Youth Scientific Excellence Award",
      event: "NASA Space Apps Challenge Yangon 2026",
      date: "19 November 2026",
      confirmed: true,
      detail:
        "Team INTERFELLAS received the Youth Scientific Excellence Award for Lunaspis, presented by the Myanmar Space Agency.",
    },
  },
  {
    id: "garvesty",
    slug: "garvesty",
    title: "Garvesty",
    award: "Outstanding Solution Award",
    tagline: "Seasonal crop-rotation support for the Ayeyarwady Delta, built on NASA Earth data.",
    shortDescription:
      "A bilingual decision-support tool that helps rice farmers in Myanmar’s Ayeyarwady Delta compare dry-season crop rotations with NASA observations.",
    fullDescription:
      "Garvesty was built for NASA Space Apps Challenge 2026, challenge 07, Field Shift: Adapting Farms with NASA Data. Public award posts name the team Phantom6. The repository README and submission notes use the name Team Garvesty. The live site is a public demo with no login. It builds a field profile from NASA POWER, GPM IMERG, SMAP, and MODIS, then ranks rice-to-rice, rice-to-mung-bean, and rice-to-black-gram options. The project ranks options. It does not predict yield, profit, or prices.",
    problemStatement:
      "Rice farmers in the Ayeyarwady Delta need a practical way to inspect NASA Earth observations for a specific field and compare dry-season rotations after the monsoon harvest. Grid-cell satellite values are easy to misread as field measurements, and missing readings should stay visible.",
    solutionStatement:
      "Garvesty turns those records into a live workspace: visitors can open a demo field, inspect labelled NASA values, compare three rotations, try what-if scenarios, and follow a simulated 3D season. Every environmental value shows its dataset and status, and missing data stays missing.",
    objectives: [
      "Present NASA Earth observation data for Ayeyarwady Delta fields in a clear, explorable interface.",
      "Help visitors compare rice-to-rice, rice-to-mung-bean, and rice-to-black-gram rotations for a selected field.",
      "Keep unavailable or incomplete observations visible as missing data rather than invented values.",
      "Support both English and Myanmar in the project experience.",
    ],
    keyFeatures: [
      "Home dashboard for four demo fields in Myaungmya, Pathein, Bogale, and Twante, with a recommended dry-season crop.",
      "My Fields map, farmer measurements, and labelled NASA POWER, IMERG, SMAP, and MODIS conditions.",
      "Simulated 3D field view of the rice harvest and the next crop, labelled SIMULATED.",
      "Crop Planner that ranks three rotations and shows reasons, missing information, and a cited fertiliser guide.",
      "Scenario controls for irrigation, planting delay, residual moisture, drainage, and dry-season rainfall.",
      "Analysis log that visualises the nine analysis steps, and an English and Myanmar interface.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "Leaflet",
      "Three.js",
      "NASA POWER",
      "GPM IMERG",
      "SMAP",
      "MODIS",
    ],
    coverImage: "/images/projects/garvesty/screens/01-home.png",
    projectLogo: "/images/projects/garvesty/garvesty-logo.png",
    liveDemoUrl: "https://velluz-dev.github.io/NASA/",
    githubUrl: "https://github.com/Alphathanlwin/NASA",
    teamName: "Phantom6",
    teamMembers: [{ name: "Aung Thanlwin Oo", role: "Team lead" }],
    teamNote:
      "Aung Thanlwin Oo publicly identified himself as the Phantom6 team lead and a UIT computer science student. He named teammates in a LinkedIn post, but that published list does not separate the names, so this page does not split them. Individual roles besides the published lead were not confirmed. The repository README and submission notes use the name Team Garvesty.",
    screenshots: [
      {
        src: "/images/projects/garvesty/screens/01-home.png",
        alt: "Garvesty home screen for the Myaungmya demo field with a satellite map and a black gram recommendation",
        caption: "Live home screen from velluz-dev.github.io/NASA.",
      },
      {
        src: "/images/projects/garvesty/screens/02-fields.png",
        alt: "Garvesty My Fields page with the Myaungmya demo field map and environmental conditions",
        caption: "My Fields page for the Myaungmya demo field.",
      },
      {
        src: "/images/projects/garvesty/screens/03-field-view.png",
        alt: "Garvesty simulated 3D field view with rice ready for harvest and ranked next-crop options",
        caption: "Simulated 3D field view labelled SIMULATED.",
      },
      {
        src: "/images/projects/garvesty/screens/04-planner.png",
        alt: "Garvesty Crop Planner recommending black gram after monsoon rice",
        caption: "Crop Planner recommendation after the six farmer questions.",
      },
      {
        src: "/images/projects/garvesty/screens/05-scenarios.png",
        alt: "Garvesty Scenarios page comparing rotations after a 14-day planting delay",
        caption: "Scenario comparison after a 14-day planting delay.",
      },
      {
        src: "/images/projects/garvesty/screens/06-analysis.png",
        alt: "Garvesty Analysis log showing the nine labelled analysis steps",
        caption: "Analysis log of the nine labelled steps.",
      },
    ],
    demoVideo: {
      src: "/media/demos/garvesty.mp4",
      poster: "/images/projects/garvesty/screens/01-home.png",
      captions: "/media/demos/garvesty.vtt",
      title: "Garvesty live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live Garvesty website.",
    },
    timeline: [
      {
        date: "13 November 2026",
        title: "Public repository created",
        detail: "The Garvesty GitHub repository was created on 13 November 2026.",
      },
      challengeOpen,
      {
        date: "19 November 2026",
        title: "Outstanding Solution Award",
        detail:
          "Aung Thanlwin Oo and YOUTHs publicly shared that Team Phantom6 received the Outstanding Solution Award for Garvesty.",
      },
      awardDay,
      {
        date: "20 November 2026",
        title: "Global judging stage",
        detail: "Aung Thanlwin Oo publicly shared that Garvesty was moving forward to the Global Judging Stage.",
      },
      {
        date: "24 November 2026",
        title: "Latest public code update",
        detail: "The public Garvesty repository shows a later code push after the challenge.",
      },
    ],
    achievement: {
      title: "Outstanding Solution Award",
      event: "NASA Space Apps Challenge Yangon 2026",
      date: "19 November 2026",
      confirmed: true,
      detail:
        "Team Phantom6 received the Outstanding Solution Award for Garvesty. Aung Thanlwin Oo and YOUTHs publicly shared the award. The Myanmar Space Agency listed Outstanding Solution Award among the Yangon outstanding awards.",
    },
  },
  {
    id: "orbitbridge",
    slug: "orbitbridge",
    title: "OrbitBridge: Space Mission Architect",
    award: "Honorable Mention Award",
    tagline: "Design a spacecraft, plan its mission, and operate it in Earth orbit.",
    shortDescription:
      "An educational satellite mission sandbox where visitors plan a mission, assemble a spacecraft, check flight readiness, and operate the craft in Earth orbit.",
    fullDescription:
      "OrbitBridge: Space Mission Architect is the showcase name for the live project titled OrbitBridge: Mission Architect. Team Push2Mars built it for NASA Space Apps Challenge 2026. The live site is a Godot 4 WebAssembly game with no login. Players move from Mission Control through Mission Creator, Spacecraft Builder, Flight Readiness, Mission Operations, and Debrief. Five prepared missions are available: Estuary Watch, Tropical Forest Watch, Polar Ice Survey, Communication, and Weather Monitoring. The repository README states that orbits, coverage, and many component values are simplified educational illustrations, not physical forecasts.",
    problemStatement:
      "Satellite mission design combines objectives, budgets, spacecraft parts, launch limits, power, storage, and ground contact. Those trade-offs are hard to inspect without a single place to try a design and see the result.",
    solutionStatement:
      "OrbitBridge turns that loop into a playable sandbox: visitors can start from a preset or a custom mission, choose spacecraft parts, resolve readiness checks, operate the craft, and review a scored debrief before trying another design.",
    objectives: [
      "Let visitors plan a satellite mission with an objective, targets, duration, and budget.",
      "Show how spacecraft parts, mass, power, and launch choices affect flight readiness.",
      "Let visitors operate a simplified Earth-orbit mission and review the calculated result.",
      "Support both English and Myanmar in the project experience.",
    ],
    keyFeatures: [
      "Mission Control with a custom mission start and five prepared presets.",
      "Mission Creator for name, objective, targets, observation goals, duration, and budget, with an illustrative orbit preview.",
      "Spacecraft Builder for bus, instrument, solar panels, battery, radio, storage, launcher, and orbit, with a 3D preview.",
      "Flight Readiness checks for configuration, budget, mass, launcher capacity, and power.",
      "Mission Operations for observations, data return, energy, and storage during a simulated orbit.",
      "Debrief with score, goal explanations, run history, retry, and design comparison, plus English and Myanmar.",
    ],
    technologies: ["Godot 4", "GDScript", "WebAssembly"],
    coverImage: "/images/projects/orbitbridge/screens/01-home.png",
    projectLogo: "/images/projects/orbitbridge/orbitbridge-logo.png",
    liveDemoUrl: "https://orbitbridge-mission-architect.netlify.app",
    githubUrl: "https://github.com/taite-ang-saiyin/orbitbridge-mission-architect",
    teamName: "Push2Mars",
    teamMembers: [{ name: "Thiri Shwe Sin Htun", role: unpublishedRole }],
    teamNote:
      "Thiri Shwe Sin Htun publicly identified herself as a Push2Mars teammate and named the project OrbitBridge Mission Architect. The full roster and individual roles were not published.",
    screenshots: [
      {
        src: "/images/projects/orbitbridge/screens/01-home.png",
        alt: "OrbitBridge home screen with Start Mission, Settings, and Quit over Earth at night",
        caption: "Live home screen from orbitbridge-mission-architect.netlify.app.",
      },
      {
        src: "/images/projects/orbitbridge/screens/02-mission-control.png",
        alt: "OrbitBridge Mission Control with Earth orbit preview and five mission presets",
        caption: "Mission Control with custom start and prepared presets.",
      },
      {
        src: "/images/projects/orbitbridge/screens/03-mission-creator.png",
        alt: "OrbitBridge Mission Creator for the Estuary Watch preset with a polar orbit preview",
        caption: "Mission Creator after choosing the Estuary Watch preset.",
      },
      {
        src: "/images/projects/orbitbridge/screens/04-spacecraft-builder.png",
        alt: "OrbitBridge Satellite Builder with a 3D spacecraft preview and body and solar panel choices",
        caption: "Satellite Builder with the default starter design.",
      },
      {
        src: "/images/projects/orbitbridge/screens/05-flight-readiness.png",
        alt: "OrbitBridge Flight Readiness checklist with passing checks for Estuary Watch",
        caption: "Flight Readiness checks before launch.",
      },
      {
        src: "/images/projects/orbitbridge/screens/06-mission-operations.png",
        alt: "OrbitBridge Mission Operations showing Estuary Watch paused over Earth",
        caption: "Mission Operations with orbit playback and resource totals.",
      },
      {
        src: "/images/projects/orbitbridge/screens/07-debrief.png",
        alt: "OrbitBridge Mission debrief showing Estuary Watch reached all goals with a score of 100",
        caption: "Mission debrief after Estuary Watch reached all goals.",
      },
    ],
    demoVideo: {
      src: "/media/demos/orbitbridge.mp4",
      poster: "/images/projects/orbitbridge/screens/01-home.png",
      captions: "/media/demos/orbitbridge.vtt",
      title: "OrbitBridge live walkthrough",
      note: "No team-published demonstration video was found. This silent walkthrough was recorded from the live OrbitBridge website.",
    },
    timeline: [
      {
        date: "11 November 2026",
        title: "Public repository created",
        detail: "The OrbitBridge GitHub repository was created on 11 November 2026.",
      },
      challengeOpen,
      {
        date: "15 November 2026",
        title: "Challenge build published",
        detail: "The public repository’s last recorded push during the challenge weekend was on 15 November 2026.",
      },
      {
        date: "19 November 2026",
        title: "Honorable Mention Award",
        detail:
          "Thiri Shwe Sin Htun publicly shared that Team Push2Mars received an Honorable Mention Award for OrbitBridge Mission Architect.",
      },
      awardDay,
      {
        date: "Live site",
        title: "Mission Architect published",
        detail: "The playable WebAssembly build is published at orbitbridge-mission-architect.netlify.app.",
      },
    ],
    achievement: {
      title: "Honorable Mention Award",
      event: "NASA Space Apps Challenge Yangon 2026",
      date: "19 November 2026",
      confirmed: true,
      detail:
        "Team Push2Mars received an Honorable Mention Award for OrbitBridge Mission Architect. Thiri Shwe Sin Htun publicly shared the award on 19 November 2026. The Myanmar Space Agency award report listed the special and outstanding awards and did not name this honorable mention.",
    },
  },
  {
    id: "astromed",
    slug: "astromed",
    title: "AstroMed — Intelligent Healthcare Beyond Earth's Reach",
    award: "Global Nominee · Best Presentation Award",
    tagline: "Intelligent Healthcare Beyond Earth's Reach",
    shortDescription:
      "An offline-first astronaut health console for Mars-transit crews, with a daily self-check, 3D body map, AI co-pilot, space weather, and mission oversight portals.",
    fullDescription:
      "AstroMed was built by Team Planet Coders for NASA Space Apps Challenge Yangon 2026. The live site is an offline-first healthcare platform for astronauts when real-time medical help from Earth is unavailable. Crew members sign in to a personal console, complete a daily self-check, inspect an interactive 3D body map, follow vital signs, and ask an on-device AI co-pilot. Habitat pages show cabin air, radiation, exercise, sleep, and live NOAA space weather. Flight surgeons, commanders, ground control, and a super admin use dedicated oversight portals. The live demo requires one of the published demo accounts.",
    problemStatement:
      "On a Mars transit, a crew can be about twenty light-minutes from Earth. Instant medical support is unavailable, so astronauts need a way to check their own health, understand organ-specific spaceflight risks, and keep working when the link to Earth is down.",
    solutionStatement:
      "AstroMed turns NASA space-health research into a signed-in mission console. Astronauts record daily readings, review a 3D body map filtered by RIDGE hazards, watch vitals and habitat conditions, and get guidance from an offline AI co-pilot. Oversight roles can follow assigned crews, answer the hotline, and manage mission groups.",
    objectives: [
      "Help astronauts assess their own health when real-time support from Earth is unavailable.",
      "Show organ-specific spaceflight risks on an interactive 3D body map.",
      "Keep medical guidance available offline through an on-device AI co-pilot and a local sync queue.",
      "Give commanders, flight surgeons, ground control, and administrators separate mission portals.",
    ],
    keyFeatures: [
      "Daily self-check for blood pressure, blood sugar, temperature, mood, sleep, and hydration.",
      "Interactive 3D human body map with RIDGE hazard filters and organ-specific guidance.",
      "Personalized vital monitoring with ECG, heart rate, SpO₂, and HRV.",
      "Offline AI medical co-pilot with a deterministic fallback when the on-device model cannot load.",
      "Habitat and routine view with cabin air, radiation, exercise, sleep, and live NOAA space weather.",
      "Hotline to Earth, offline sync queue, and role portals for crew, oversight, and super admin.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "WebLLM",
      "Prisma",
      "PostgreSQL",
      "NOAA SWPC",
    ],
    coverImage: "/images/projects/astromed/screens/01-login.png",
    projectLogo: "/images/projects/astromed/astromed-logo.png",
    liveDemoUrl: "https://astro-med-ashy.vercel.app/login",
    githubUrl: "https://github.com/Planet-Coders/AstroMed",
    teamName: "Planet Coders",
    teamMembers: [
      { name: "Kay Thi Lwin", role: unpublishedRole },
      { name: "Pwint Wai Wai Tha", role: unpublishedRole },
      { name: "Ye Min Khant", role: unpublishedRole },
      { name: "Myo Set Paing", role: unpublishedRole },
      { name: "Myint Myat Aung", role: unpublishedRole },
    ],
    teamNote:
      "These names appear in public posts about Team Planet Coders and AstroMed. The official Space Apps team page describes a team of five. Individual roles were not published on that page.",
    screenshots: [
      {
        src: "/images/projects/astromed/screens/01-login.png",
        alt: "AstroMed login landing page with the headline Healthy all the way to Mars",
        caption: "Live login landing page from astro-med-ashy.vercel.app.",
      },
      {
        src: "/images/projects/astromed/screens/02-signin.png",
        alt: "AstroMed crew access panel with email and password fields",
        caption: "Crew sign-in panel. The live demo requires a published demo account.",
      },
      {
        src: "/images/projects/astromed/screens/03-vitals.png",
        alt: "AstroMed astronaut My vitals console for John with heart rate, SpO2, and ECG",
        caption: "Astronaut My vitals console after signing in as John.",
      },
      {
        src: "/images/projects/astromed/screens/04-body.png",
        alt: "AstroMed interactive 3D body map with organ status and RIDGE hazards",
        caption: "Interactive 3D body map for organ-specific risk assessment.",
      },
      {
        src: "/images/projects/astromed/screens/05-daily.png",
        alt: "AstroMed daily self-check with guided health readings",
        caption: "Daily self-check on the astronaut console.",
      },
      {
        src: "/images/projects/astromed/screens/06-habitat.png",
        alt: "AstroMed habitat and routine page with cabin air, radiation, space weather, exercise, and sleep",
        caption: "Habitat and routine with cabin conditions and live space weather.",
      },
      {
        src: "/images/projects/astromed/screens/07-oversight.png",
        alt: "AstroMed flight surgeon crew oversight dashboard for MTV-1",
        caption: "Flight surgeon oversight portal for the MTV-1 crew.",
      },
      {
        src: "/images/projects/astromed/screens/08-admin.png",
        alt: "AstroMed super admin console listing mission groups MTV-1, MTV-2, and SIM-1",
        caption: "Super admin console for mission groups and accounts.",
      },
    ],
    demoVideo: {
      src: "/media/demos/astromed.mp4",
      poster: "/images/projects/astromed/screens/03-vitals.png",
      captions: "/media/demos/astromed.vtt",
      title: "AstroMed live walkthrough",
      note: "No team-published demonstration video was found on the live site. This silent walkthrough was recorded from the live AstroMed website after signing in with a demo account.",
    },
    demoCredentials: {
      password: "password",
      note: "The live AstroMed site requires sign-in. Use any of these published demo accounts. The password for every account is password.",
      accounts: [
        { role: "Astronaut", email: "john@aahms.demo" },
        { role: "Flight Surgeon", email: "surgeon@aahms.demo" },
        { role: "Mission Commander", email: "vance@aahms.demo" },
        { role: "Ground Control", email: "ground@aahms.demo" },
        { role: "Super Admin", email: "admin@aahms.demo" },
      ],
    },
    timeline: [
      {
        date: "14 November 2026",
        title: "Public repository created",
        detail: "The AstroMed GitHub repository was created on 14 November 2026.",
      },
      challengeOpen,
      {
        date: "15 November 2026",
        title: "Challenge build published",
        detail: "The public repository’s last recorded push during the challenge weekend was on 15 November 2026.",
      },
      {
        date: "19 November 2026",
        title: "Best Presentation Award",
        detail:
          "Kay Thi Lwin and Pwint Wai Wai Tha publicly shared that Team Planet Coders received the Best Presentation Award for AstroMed at the Yangon local event.",
      },
      awardDay,
      {
        date: "Global judging",
        title: "Global Nominee",
        detail:
          "The official NASA Space Apps Challenge team page lists Planet Coders as a Global Nominee for the 2026 challenge.",
      },
      {
        date: "Live site",
        title: "Mission console published",
        detail: "The live demo is published at astro-med-ashy.vercel.app and opens on the login page.",
      },
    ],
    achievement: {
      title: "Global Nominee and Best Presentation Award",
      event: "NASA Space Apps Challenge 2026",
      date: "19 November 2026",
      confirmed: true,
      detail:
        "Team Planet Coders received the Best Presentation Award for AstroMed at NASA Space Apps Challenge Yangon 2026. Kay Thi Lwin and Pwint Wai Wai Tha publicly shared the local award. The Myanmar Space Agency listed Best Presentation Award among the Yangon outstanding awards. The official Space Apps team page lists Planet Coders as a Global Nominee.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { previous, next };
}

export function getProjectsByTechnology(technology: string) {
  return projects.filter((project) => project.technologies.includes(technology));
}

export function getAwardProjects() {
  return projects.filter((project) => project.achievement.confirmed);
}
