import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { T } from "@/components/T";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the University of Information Technology showcase for NASA Space Apps Challenge student projects.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container page-head">
        <h1 className="heading-2">
          <T k="aboutTitle" />
        </h1>
        <p className="page-lead body-8">
          <T k="aboutLead" />
        </p>
      </section>

      <div className="container about-layout">
        <Reveal>
          <hr className="rule" />
          <section className="about-section" aria-labelledby="purpose-title">
            <h2 className="heading-4" id="purpose-title">
              <T k="purpose" />
            </h2>
            <p className="body-7">
              <T k="purposeBody" />
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="guide-title">
            <h2 className="heading-4" id="guide-title">
              <T k="howToUse" />
            </h2>
            <p className="body-7">
              <T k="howToUseBody" />
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="university-title">
            <h2 className="heading-4" id="university-title">
              <T k="university" />
            </h2>
            <p className="body-7">
              <T k="universityBody" />{" "}
              <a className="text-link" href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
                uit.edu.mm
              </a>
              .
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="foundations-title">
            <h2 className="heading-4" id="foundations-title">
              <T k="builtTitle" />
            </h2>
            <p className="body-7">
              <T k="builtBody" />{" "}
              <Link className="text-link" href="/foundations">
                <T k="openFoundations" />
              </Link>{" "}
              <T k="builtBodyEnd" />
            </p>
          </section>
          <hr className="rule" />
        </Reveal>
      </div>
    </>
  );
}
