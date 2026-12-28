import Link from "next/link";
import { GroundTrack } from "@/components/GroundTrack";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="hero-kicker">NASA Space Apps Challenge · Yangon</p>
            <h1>Four student missions from Yangon.</h1>
            <p className="hero-lead">
              Teams from the University of Information Technology built these projects with open NASA data. They read
              Myanmar&apos;s land and weather, train junior astronauts for a lunar mission, and simulate life on a
              space station.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-solid" href="#projects">
                See the projects
              </Link>
              <Link className="btn btn-line" href="/about">
                About the showcase
              </Link>
            </div>
          </div>
          <GroundTrack />
        </div>
      </section>

      <section className="section section-rule" id="projects">
        <div className="container">
          <div className="section-head">
            <h2>Four teams. Four working websites.</h2>
            <p>Open a project to read its award, goal, features, and tools. Each project page links to the team&apos;s live website.</p>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <section className="band" aria-labelledby="how-title">
        <div className="container band-grid">
          <div className="band-intro">
            <h2 id="how-title">A directory, not a rebuild.</h2>
            <p>
              The showcase gathers the teams&apos; work in one place. Each project keeps its own website, built and run
              by its team.
            </p>
            <Link className="btn btn-light" href="/projects">
              Browse all projects
            </Link>
          </div>
          <ol className="steps">
            <li>
              <span className="step-no">01</span>
              <div>
                <h3>Open a project</h3>
                <p>Read the award, the goal, the main features, and the tools the team used.</p>
              </div>
            </li>
            <li>
              <span className="step-no">02</span>
              <div>
                <h3>Check the team</h3>
                <p>Where a team shared its members or source code, the project page lists them.</p>
              </div>
            </li>
            <li>
              <span className="step-no">03</span>
              <div>
                <h3>Visit the live site</h3>
                <p>Use the live site link to open the team&apos;s own website in a new tab.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <h2>Built at UIT, in Yangon.</h2>
          <div className="about-copy">
            <p className="about-lead">
              The University of Information Technology brings these projects together for the NASA Space Apps
              Challenge. Each one shows what students can do with open data, careful research, and teamwork.
            </p>
            <Link className="link-arrow" href="/about">
              About the showcase
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
