import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src={site.logo} alt="University of Information Technology logo" width={52} height={52} />
            <div>
              <strong>{site.university}</strong>
              <p>NASA Space Apps Challenge project showcase</p>
              <p>{site.address}</p>
            </div>
          </div>
          <div>
            <strong>Explore</strong>
            <div className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/about">About</Link>
            </div>
          </div>
          <div>
            <strong>University</strong>
            <div className="footer-links">
              <a href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
                uit.edu.mm
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} University of Information Technology. UIT Innovation showcase.</p>
      </div>
    </footer>
  );
}
