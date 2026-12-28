import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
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
        <h1 className="heading-2">About the showcase</h1>
        <p className="page-lead body-8">
          One place to find the UIT student projects that took part in the NASA Space Apps Challenge, and to open each
          team&apos;s live work.
        </p>
      </section>

      <div className="container about-layout">
        <Reveal>
          <hr className="rule" />
          <section className="about-section" aria-labelledby="purpose-title">
            <h2 className="heading-4" id="purpose-title">
              Purpose
            </h2>
            <p className="body-7">
              This platform brings together innovative projects developed by students of the University of Information
              Technology for the NASA Space Apps Challenge. Each project shows the creativity, collaboration, technical
              skills, and problem solving ability of our students as they address challenges in the real world through
              technology and innovation.
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="guide-title">
            <h2 className="heading-4" id="guide-title">
              How to use this site
            </h2>
            <p className="body-7">
              Start on the project list, open a project page, and use the live link to visit the team&apos;s own
              website. This showcase does not rebuild those projects. It is the central directory for discovering them.
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="university-title">
            <h2 className="heading-4" id="university-title">
              University
            </h2>
            <p className="body-7">
              {site.university} is located at {site.address}. The official website is{" "}
              <a className="text-link" href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
                uit.edu.mm
              </a>
              .
            </p>
          </section>

          <hr className="rule" />
          <section className="about-section" aria-labelledby="foundations-title">
            <h2 className="heading-4" id="foundations-title">
              How this site is built
            </h2>
            <p className="body-7">
              The site uses the UIT teal identity from the university logo. It has Poppins headings, Lora body text, and a
              light and dark token set.{" "}
              <Link className="text-link" href="/foundations">
                Open the foundations page
              </Link>{" "}
              to see every colour, spacing step, radius, text style, and button state.
            </p>
          </section>
          <hr className="rule" />
        </Reveal>
      </div>
    </>
  );
}
