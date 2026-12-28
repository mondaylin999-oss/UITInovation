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
      "ChainSa, also presented as Myanmar EarthLens, is a team project from the NASA Space Apps Challenge Yangon 2026. It uses NASA Earth observation data so visitors can explore environmental conditions across Myanmar, including rainfall, temperature, and soil moisture. The live application combines a local map, observation charts, and evidence-grounded assistance.",
    problemStatement:
      "NASA climate and Earth observation records are valuable, but they are difficult for many students, communities, and local decision-makers to inspect directly. ChainSa was developed to make those observations easier to find, compare, and understand for places in Myanmar.",
    objectives: [
      "Present NASA Earth observation data for Myanmar in a clear, explorable interface.",
      "Help visitors inspect rainfall, temperature, soil moisture, and related conditions by place.",
      "Keep unavailable or incomplete observations visible as missing data rather than invented values.",
      "Support both English and Myanmar in the project experience.",
    ],
    keyFeatures: [
      "Interactive map of Myanmar states and regions, with township selection.",
      "NASA POWER observations for precipitation, air temperature, soil wetness, solar radiation, and wind.",
      "Charts, descriptive statistics, and observed-trend views for a selected place and date range.",
      "Evidence-grounded chat that answers from retrieved NASA facts.",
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
    liveDemoUrl: "https://chainsa.vercel.app",
  },
  {
    id: "astromed",
    slug: "astromed",
    title: "AstroMed",
    award: "Best Presentation Award",
    tagline: "Healthy all the way to Mars.",
    shortDescription:
      "An offline-first astronaut health monitoring console designed for missions where real-time medical support from Earth is delayed or unavailable.",
    fullDescription:
      "AstroMed was built by Team Planet Coders for the NASA Space Apps Challenge Yangon 2026 and received the Best Presentation Award. The team described it as an offline-first astronaut health monitoring console grounded in NASA-STD-3001, NASA’s five spaceflight hazards known as RIDGE, and SpaceX Inspiration4 baseline data from NASA OSDR. It is a research and educational prototype, not official NASA or medical advice.",
    problemStatement:
      "On a Mars transit, astronauts can be about twenty light-minutes from Earth and cannot rely on an immediate conversation with a ground flight surgeon. AstroMed was developed so crew members can review health changes and follow traceable guidance when real-time Earth support is unavailable.",
    objectives: [
      "Help astronauts monitor health changes during delayed or interrupted communication with Earth.",
      "Present spaceflight health risks in a form crew, commanders, and flight surgeons can review.",
      "Keep mission guidance traceable to published NASA health and hazard references used by the team.",
    ],
    keyFeatures: [
      "Guided daily self-checks and telemetry views for measures such as ECG, HRV, and SpO₂.",
      "Trend alerts over 7, 14, and 30 days, compared with personal pre-flight baselines.",
      "Interactive 3D body map filtered by RIDGE spaceflight hazards.",
      "Cabin context, including ppCO₂, radiation, NOAA space weather, exercise logs, and a cognitive alertness test.",
      "Offline AI flight-surgeon co-pilot with a deterministic fallback, plus oversight views for commanders and ground doctors.",
    ],
    technologies: [
      "IndexedDB",
      "Llama 3.2",
      "NASA OSDR",
      "NOAA space weather",
      "NASA-STD-3001",
    ],
    coverImage: "/images/projects/astromed/cover.svg",
    projectLogo: "/images/projects/astromed/logo.svg",
    liveDemoUrl: null,
    teamName: "Planet Coders",
  },
  {
    id: "garvesty",
    slug: "garvesty",
    title: "Garvesty",
    award: "Outstanding Solution Award",
    tagline: "Climate-adaptive crop rotation support for smallholder farmers.",
    shortDescription:
      "An interactive decision-support platform that turns NASA Earth observations, local soil profiles, and farmer priorities into field-specific crop rotation recommendations.",
    fullDescription:
      "Garvesty was built by Team Phantom6 for the NASA Space Apps Challenge Yangon 2026 and received the Outstanding Solution Award. The team described it as a climate-adaptive platform that helps smallholder farmers review crop rotation options before planting. Garvesty also advanced to the global judging stage of the NASA Space Apps Challenge.",
    problemStatement:
      "Smallholder farmers need practical ways to compare crop choices against local soil, climate, and field conditions. Garvesty was developed so those farmers can inspect recommendations and try rotation scenarios before making a real planting decision.",
    objectives: [
      "Recommend crops that fit a field’s geographical and environmental conditions.",
      "Make the reasoning behind a rotation recommendation transparent to the farmer.",
      "Let farmers simulate crop rotation strategies before planting.",
    ],
    keyFeatures: [
      "Field-specific crop rotation recommendations.",
      "Use of NASA Earth observations together with local soil profiles and farmer priorities.",
      "Interactive 3D simulation of crop rotation scenarios.",
      "Support for comparing planting strategies before a real-world decision.",
    ],
    technologies: ["NASA Earth observations"],
    coverImage: "/images/projects/garvesty/cover.svg",
    projectLogo: "/images/projects/garvesty/logo.svg",
    liveDemoUrl: null,
    teamName: "Phantom6",
  },
  {
    id: "lunaspis",
    slug: "lunaspis",
    title: "Lunaspis",
    award: "Youth Scientific Excellence Award",
    tagline: "Orbital transit and ISS simulator.",
    shortDescription:
      "An orbital transit and International Space Station simulator created by Team INTERFELLAS for the NASA Space Apps Challenge Yangon 2026.",
    fullDescription:
      "Lunaspis was built by Team INTERFELLAS and received the Youth Scientific Excellence Award at the NASA Space Apps Challenge Yangon 2026, presented by the Myanmar Space Agency. The live project site identifies Lunaspis as an orbital transit and ISS simulator. The team described the work as a solution recognized for its potential to create meaningful, positive impact.",
    problemStatement:
      "Orbital motion and space-station operations are difficult to picture from textbook descriptions alone. Lunaspis was developed as an interactive simulator so visitors can explore orbital transit and the International Space Station through the project’s live website.",
    objectives: [
      "Present orbital transit and ISS concepts through an interactive simulator.",
      "Give visitors a live project they can open and explore directly.",
      "Share a student-built space science experience from the Yangon local event.",
    ],
    keyFeatures: [
      "Orbital transit simulation.",
      "International Space Station simulation.",
      "Public live website for exploring the project.",
    ],
    technologies: ["Three.js"],
    coverImage: "/images/projects/lunaspis/cover.svg",
    projectLogo: "/images/projects/lunaspis/logo.svg",
    liveDemoUrl: "https://lunaspis.com",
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
  {
    id: "project-five",
    slug: "project-five",
    title: "Project details pending",
    award: "Award details pending",
    tagline: "This showcase card is reserved for the fifth award-winning project.",
    shortDescription:
      "The project name, award title, description, and live website will be published here when they are confirmed.",
    fullDescription:
      "This page is reserved for one of the six award-winning projects in the UIT Innovation showcase. The confirmed project name, award, description, and live website have not been published yet.",
    problemStatement:
      "The problem statement will be published when the confirmed project information is available.",
    objectives: [
      "Confirmed project objectives will be published with the project record.",
    ],
    keyFeatures: [
      "Confirmed project features will be published with the project record.",
    ],
    technologies: [],
    coverImage: "/images/projects/project-five/cover.svg",
    projectLogo: "/images/projects/project-five/logo.svg",
    liveDemoUrl: null,
    detailsPending: true,
  },
  {
    id: "project-six",
    slug: "project-six",
    title: "Project details pending",
    award: "Award details pending",
    tagline: "This showcase card is reserved for the sixth award-winning project.",
    shortDescription:
      "The project name, award title, description, and live website will be published here when they are confirmed.",
    fullDescription:
      "This page is reserved for one of the six award-winning projects in the UIT Innovation showcase. The confirmed project name, award, description, and live website have not been published yet.",
    problemStatement:
      "The problem statement will be published when the confirmed project information is available.",
    objectives: [
      "Confirmed project objectives will be published with the project record.",
    ],
    keyFeatures: [
      "Confirmed project features will be published with the project record.",
    ],
    technologies: [],
    coverImage: "/images/projects/project-six/cover.svg",
    projectLogo: "/images/projects/project-six/logo.svg",
    liveDemoUrl: null,
    detailsPending: true,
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
