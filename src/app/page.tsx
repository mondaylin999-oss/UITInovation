import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AwardCarousel } from "@/components/AwardCarousel";
import { FaqList } from "@/components/FaqList";
import { GroundTrack } from "@/components/GroundTrack";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";
import { T } from "@/components/T";
import { TaglineSection } from "@/components/TaglineSection";
import { faqJsonLd } from "@/lib/faq";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />

      <section className="hero" aria-labelledby="hero-title">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker caption-1">
              <T k="homeKicker" />
            </p>
            <h1 className="heading-1 hero-title" id="hero-title">
              <span className="hero-line">
                <T k="homeTitle1" />
              </span>
              <span className="hero-line">
                <T k="homeTitle2" />
              </span>
            </h1>
            <p className="hero-sub body-8">
              <T k="homeLead" />
            </p>
            <div className="hero-actions">
              <Link className="button button--primary button-md" href="/projects">
                <T k="seeProjects" />
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-proof body-6">
              <T k="homeProof" />
            </p>
            <p className="hero-credit caption-5">
              <T k="homeCredit" />
            </p>
          </div>
          <GroundTrack />
        </div>
      </section>

      <section className="tagline-section" aria-label="Showcase tagline">
        <div className="container">
          <TaglineSection />
        </div>
      </section>

      <AwardCarousel />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <h2 className="heading-2" id="projects-title">
                <T k="tryTitle" />
              </h2>
              <p className="body-7">
                <T k="tryLead" />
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
              <T k="howTitle" />
            </h2>
            <p className="body-7">
              <T k="howLead" />
            </p>
          </Reveal>
          <Reveal>
            <ol className="steps">
              <li>
                <span className="step-no caption-4 mono">01</span>
                <div>
                  <h3 className="title-2">
                    <T k="step1Title" />
                  </h3>
                  <p className="body-3">
                    <T k="step1Body" />
                  </p>
                </div>
              </li>
              <li>
                <span className="step-no caption-4 mono">02</span>
                <div>
                  <h3 className="title-2">
                    <T k="step2Title" />
                  </h3>
                  <p className="body-3">
                    <T k="step2Body" />
                  </p>
                </div>
              </li>
              <li>
                <span className="step-no caption-4 mono">03</span>
                <div>
                  <h3 className="title-2">
                    <T k="step3Title" />
                  </h3>
                  <p className="body-3">
                    <T k="step3Body" />
                  </p>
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
              <T k="faqTitle" />
            </h2>
            <p className="body-7">
              <T k="faqLead" />
            </p>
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
              <T k="ctaTitle" />
            </h2>
            <p className="body-7">
              <T k="ctaLead" />
            </p>
            <Link className="button button--primary button-md" href="/projects">
              <T k="seeProjects" />
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            <p className="final-cta-note body-6">
              <T k="ctaNote" />
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
