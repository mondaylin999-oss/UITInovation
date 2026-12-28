import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectGrid } from "@/components/ProjectGrid";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="hero-kicker">
            <Image src={site.logo} alt="" width={42} height={42} priority />
            {site.universityShort} · Yangon, Myanmar
          </p>
          <h1>University of Information Technology</h1>
          <p className="hero-event">NASA Space Apps Challenge</p>
          <p className="hero-tagline">Celebrating Innovation, Creativity &amp; Student Excellence.</p>
          <p>
            This platform showcases six award-winning student projects in one place, so visitors can discover the work,
            understand each project, and open its live website.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">
              Explore Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-secondary" href="/about">
              About the showcase
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Project showcase</p>
            <h2>Six award-winning projects</h2>
            <p>Browse each project, read its purpose and features, then open the team’s live website.</p>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">About this platform</p>
            <h2>A university showcase of student innovation</h2>
          </div>
          <div className="about-panel">
            <p>
              This platform brings together six innovative projects developed by students of the University of Information
              Technology for the NASA Space Apps Challenge. Each project represents the creativity, collaboration,
              technical skills, and problem-solving capabilities of our students in addressing real-world challenges
              through technology and innovation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
