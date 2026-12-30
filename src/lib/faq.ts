export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What is the NASA Space Apps Challenge?",
    answer:
      "It is a global hackathon where teams use NASA open data to build tools and experiments. The projects here come from the Yangon event in 2026.",
  },
  {
    question: "Who built these projects?",
    answer:
      "Student teams from the University of Information Technology in Yangon built all seven. ChainSa comes from Team DUWIN, Mission: Moonbound comes from Team Star Devs, Lunaspis comes from Team INTERFELLAS, Garvesty comes from Team Phantom6, OrbitBridge comes from Team Push2Mars, and AstroMed comes from Team Planet Coders. Anyar does not list a team name on this site.",
  },
  {
    question: "Which projects won awards?",
    answer:
      "ChainSa won the Best Innovation Award, Lunaspis won the Youth Scientific Excellence Award, Garvesty won the Outstanding Solution Award, OrbitBridge received an Honorable Mention Award, and AstroMed won the Best Presentation Award and was named a Global Nominee. Mission: Moonbound and Anyar were presented for NASA Space Apps Challenge 2026.",
  },
  {
    question: "Do the projects run on this website?",
    answer:
      "No. This site is a directory. Each project page links to the team's own live website, and the link opens in a new tab.",
  },
  {
    question: "What NASA data do the projects use?",
    answer:
      "ChainSa uses NASA POWER observations. Mission: Moonbound draws on NASA SDO and NASA DONKI. Anyar uses NASA POWER, GPM IMERG, MODIS, and SMAP, plus the FAO crop calendar. Lunaspis focuses on orbital transit and the International Space Station. Garvesty uses NASA POWER, GPM IMERG, SMAP, and MODIS. OrbitBridge is an educational satellite sandbox that cites CubeSat engineering references and NASA spacecraft resources; its orbits and coverage views are labelled as illustrations. AstroMed uses NASA Human Research Program hazard summaries, NASA-STD-3001, NASA OSDR Inspiration4 baselines, and NOAA space weather feeds.",
  },
  {
    question: "Do I need an account to open a live project?",
    answer:
      "The showcase itself has no accounts and no sign in. Most live links open the team's website directly. AstroMed asks visitors to sign in with the demo accounts listed on its project page. The password for those demo accounts is password.",
  },
  {
    question: "Where is the University of Information Technology?",
    answer:
      "The university is at Parami Road, Hlaing Campus, Yangon, Myanmar. The official website is uit.edu.mm.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
