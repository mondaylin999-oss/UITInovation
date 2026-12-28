import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-mark">
              <Image src={site.logo} alt="University of Information Technology logo" width={44} height={44} />
              <strong>{site.name}</strong>
            </div>
            <p>
              Award-winning NASA Space Apps Challenge projects from the University of Information Technology, Yangon.
            </p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h2>Explore</h2>
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
          </nav>
          <div className="footer-col">
            <h2>University</h2>
            <a href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
              uit.edu.mm
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{site.address}</p>
          </div>
        </div>
        <p className="copyright">
          <span>© {new Date().getFullYear()} University of Information Technology</span>
          <span>UIT Innovation showcase</span>
        </p>
      </div>
    </footer>
  );
}
