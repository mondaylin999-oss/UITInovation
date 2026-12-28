export type Project = {
  id: string;
  slug: string;
  title: string;
  award: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  objectives: string[];
  keyFeatures: string[];
  technologies: string[];
  coverImage: string;
  projectLogo: string;
  liveDemoUrl: string | null;
  githubUrl?: string;
  teamName?: string;
  teamMembers?: string[];
  detailsPending?: boolean;
};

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
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet",
      "NASA POWER",
    ],
    coverImage: "/images/projects/chainsa/cover.svg",
    projectLogo: "/images/projects/chainsa/chainsa-logo.png",
    liveDemoUrl: "https://chainsa.vercel.app/",
    githubUrl: "https://github.com/mondaylin999-oss/ChainSa",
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
    coverImage: "/images/projects/moonbound/cover.svg",
    projectLogo: "/images/projects/moonbound/logo.svg",
    liveDemoUrl: "https://stardevsnasa.vercel.app/",
    githubUrl: "https://github.com/Zagaw/Build_A_Junior_Astronaut_Mission_Trainer",
    teamName: "Star Devs",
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
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Leaflet",
      "NASA POWER",
      "GPM IMERG",
      "FAO Crop Calendar",
    ],
    coverImage: "/images/projects/anyar/cover.svg",
    projectLogo: "/images/projects/anyar/logo.svg",
    liveDemoUrl: "https://anyar-eta.vercel.app/",
    githubUrl: "https://github.com/felixpotar66/anyar",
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
    coverImage: "/images/projects/lunaspis/cover.svg",
    projectLogo: "/images/projects/lunaspis/logo.svg",
    liveDemoUrl: "https://lunaspis.com",
    githubUrl: "https://github.com/DevHuang1/lunaspis",
    teamName: "INTERFELLAS",
    teamMembers: [
      "Thu Ta Sitt",
      "Lu Maw Aung",
      "Yin Min Htike",
      "Ye Hein Thuta Aung",
      "Kaung Htet Thar",
      "Yan Myo Thura Ko",
    ],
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
