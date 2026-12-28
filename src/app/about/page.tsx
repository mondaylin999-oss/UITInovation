import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the University of Information Technology showcase for NASA Space Apps Challenge award-winning student projects.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container page-head">
        <p className="hero-kicker">{site.university}</p>
        <h1>About the showcase</h1>
        <p className="page-lead">
          One place to find the UIT student projects that took part in the NASA Space Apps Challenge, and to open each
          team&apos;s live work.
        </p>
      </section>

      <div className="container about-layout">
        <section className="about-section">
          <h2>Purpose</h2>
          <p>
            This platform brings together innovative projects developed by students of the University of Information
            Technology for the NASA Space Apps Challenge. Each project represents the creativity, collaboration,
            technical skills, and problem-solving capabilities of our students in addressing real-world challenges
            through technology and innovation.
          </p>
        </section>

        <section className="about-section">
          <h2>How to use this site</h2>
          <p>
            Start on the project list, open a project page, and use the live site link to visit the team&apos;s own
            website. This showcase does not rebuild those projects. It is the central directory for discovering them.
          </p>
        </section>

        <section className="about-section">
          <h2>University</h2>
          <p>
            {site.university} is located at {site.address}. The official university website is{" "}
            <a href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
              uit.edu.mm
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
