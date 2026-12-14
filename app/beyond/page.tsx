import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PersonalMosaic from "../PersonalMosaic";

export default function BeyondPage() {
  return (
    <main>
      <header className="nav">
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <nav className="navlinks">
          <Link href="/#about">About</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <Link className="nav-cta" href="/#contact">
          Let’s connect <ArrowUpRight size={15} />
        </Link>
      </header>

      <div className="wrap beyond-wrap">
        <Link href="/#learning" className="back-link">
          <ArrowLeft size={15} />
          Back to the timeline
        </Link>

        <PersonalMosaic />
      </div>

      <footer className="footer wrap">
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <p>Always learning. Always questioning. Always building.</p>

        <Link href="/#projects">PROJECTS ↑</Link>

        <span>© 2026</span>
      </footer>
    </main>
  );
}
