import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import MazeGame from "../../../MazeGame";

export default async function MazePlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== "maze") notFound();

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

      <div className="wrap">
        <Link href="/projects/maze" className="back-link">
          <ArrowLeft size={15} />
          Back to the Maze project
        </Link>

        <div className="detail-hero maze-play-hero">
          <p className="eyebrow">PLAYABLE / PYGAME WINDOW</p>
          <h1>Maze Solver</h1>
          <p>
            The original Python/pygame window running in the browser: pick a difficulty and
            generator (Prim or Backtracker), move with WASD or arrows, reveal the BFS/DFS
            solution, or let the Q-learning bot try.
          </p>
        </div>

        <MazeGame />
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
