import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AwardCarousel } from "@/components/AwardCarousel";
import { FaqList } from "@/components/FaqList";
import { GroundTrack } from "@/components/GroundTrack";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";
import { TaglineReveal } from "@/components/TaglineReveal";
import { faqJsonLd } from "@/lib/faq";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />

      <section className="hero" aria-labelledby="hero-title">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker caption-1">University of Information Technology · Yangon</p>
            <h1 className="heading-1 hero-title" id="hero-title">
              <span className="hero-line">Four student tools</span>
              <span className="hero-line">for Earth and orbit</span>
            </h1>
            <p className="hero-sub body-8">
              Teams from the University of Information Technology built them for the NASA Space Apps Challenge. Open
              each project and try its live website.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary button-md" href="/projects">
                See the projects
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-proof body-6">
              ChainSa won the Best Innovation Award. Lunaspis won the Youth Scientific Excellence Award. No account is
              needed, and every live website opens in a new tab.
            </p>
            <p className="hero-credit caption-5">Earth at night imagery: NASA Scientific Visualization Studio</p>
          </div>
          <GroundTrack />
        </div>
      </section>

      <section className="tagline-section" aria-label="Showcase tagline">
        <div className="container">
          <TaglineReveal lines={["They turned open data", "into four working tools."]} />
        </div>
      </section>

      <AwardCarousel />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <h2 className="heading-2" id="projects-title">
                What you can try
              </h2>
              <p className="body-7">
                Four projects from UIT teams. Each project page gives the award, the goal, and the link to the live
                website.
              </p>
            </div>
            <ProjectGrid />
          </Reveal>
        </div>
      </section>

      <section className="band" aria-labelledby="how-title">
        <div className="container band-grid">
          <Reveal className="band-intro">
            <h2 className="heading-2 text-on-strong" id="how-title">
              From this page to the team&apos;s website
            </h2>
            <p className="body-7">The showcase is a directory. Each team still builds and runs its own project.</p>
          </Reveal>
          <Reveal>
            <ol className="steps">
              <li>
                <span className="step-no caption-4 mono">01</span>
                <div>
                  <h3 className="title-2">Open a project</h3>
                  <p className="body-3">Read the award, the goal, the main features, and the tools the team used.</p>
                </div>
              </li>
              <li>
                <span className="step-no caption-4 mono">02</span>
                <div>
                  <h3 className="title-2">Read the project file</h3>
                  <p className="body-3">Team, tools, and source code, where the team shared them.</p>
                </div>
              </li>
              <li>
                <span className="step-no caption-4 mono">03</span>
                <div>
                  <h3 className="title-2">Open the live site</h3>
                  <p className="body-3">The live link opens the team&apos;s own website in a new tab.</p>
                </div>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <h2 className="heading-2" id="faq-title">
              Questions people ask
            </h2>
            <p className="body-7">Short answers about the teams, the awards, and the live websites.</p>
          </Reveal>
          <Reveal>
            <FaqList />
          </Reveal>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="cta-title">
        <div className="container">
          <Reveal className="final-cta-inner">
            <h2 className="heading-2" id="cta-title">
              Start with one of the four projects
            </h2>
            <p className="body-7">Read the project file, then open the team&apos;s live website.</p>
            <Link className="button button--primary button-md" href="/projects">
              See the projects
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            <p className="final-cta-note body-6">No account needed. Every live site opens in a new tab.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
