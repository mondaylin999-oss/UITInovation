import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the University of Information Technology showcase for NASA Space Apps Challenge award-winning student projects.",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <p className="eyebrow">{site.university}</p>
          <h1>About the showcase</h1>
        </div>
        <div className="detail-stack">
          <article className="detail-panel">
            <h2>Purpose</h2>
            <p>
              This platform brings together six innovative projects developed by students of the University of Information
              Technology for the NASA Space Apps Challenge. Each project represents the creativity, collaboration,
              technical skills, and problem-solving capabilities of our students in addressing real-world challenges
              through technology and innovation.
            </p>
          </article>
          <article className="detail-panel">
            <h2>How to use this site</h2>
            <p>
              Start with the project cards, open a project page, and use Explore Live Demo to visit the team’s existing
              website. This showcase does not rebuild those projects. It is the central directory for discovering them.
            </p>
          </article>
          <article className="detail-panel">
            <h2>University</h2>
            <p>
              {site.university} is located at {site.address}. The official university website is{" "}
              <a href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
                uit.edu.mm
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
