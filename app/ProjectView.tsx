"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Header } from "./Header";
import { useLang } from "./Language";
import { ScrollEffects, Typewriter } from "./Effects";

export function ProjectView({ p }: { p: Project }) {
  const { t } = useLang();

  return (
    <main>
      <ScrollEffects />
      <Header />

      <div className="wrap project-detail">
        <Link href="/#projects" className="back-link">
          <ArrowLeft size={15} />
          {t("Back to all projects", "Volver a los proyectos")}
        </Link>

        <div className="detail-hero">
          <p className="eyebrow">
            <Typewriter text={`${t("PROJECT", "PROYECTO")} ${p.number} / ${p.status.toUpperCase()}`} />
          </p>

          <h1>{p.title}</h1>

          <p>{p.subtitle}</p>

          <div className="detail-meta">
            {p.category.map((c) => (
              <span key={c}>{c}</span>
            ))}

            <span>{p.year}</span>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-content">
            <section data-reveal>
              <h2>{t("Context & problem", "Contexto y problema")}</h2>
              <p>{p.problem}</p>
            </section>

            <section data-reveal>
              <h2>{t("Objective", "Objetivo")}</h2>
              <p>{p.goal}</p>
            </section>

            <section data-reveal>
              <h2>{t("Approach", "Enfoque")}</h2>

              <ul>
                {p.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section data-reveal>
              <h2>{t("Results & outcome", "Resultados")}</h2>
              <p>{p.outcome}</p>
            </section>

            <section data-reveal>
              <h2>{t("What I learned", "Lo que aprendí")}</h2>
              <p>{p.learning}</p>
            </section>

            <section data-reveal>
              <h2>{t("Evidence & documentation", "Evidencia y documentación")}</h2>

              <div className="evidence-box">
                <div className="project-evidence">
                  {p.evidence.map((e) => (
                    <article key={e.url} className="evidence-item">
                      <h3>{e.title}</h3>
                      <p>{e.description}</p>

                      {e.type === "image" && (
                        <a href={e.url} target="_blank" rel="noopener noreferrer">
                          <img
                            src={e.url}
                            alt={e.title}
                            className="evidence-image"
                          />
                        </a>
                      )}

                      {e.type !== "image" && (
                        <a href={e.url} target="_blank" rel="noopener noreferrer">
                          {t("View evidence", "Ver evidencia")} <ArrowUpRight size={14} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <aside className="detail-side">
            <h3>{t("TOOLS & TECHNOLOGIES", "HERRAMIENTAS Y TECNOLOGÍAS")}</h3>

            <div className="tag-row">
              {p.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <h3>{t("PROJECT LINKS", "ENLACES DEL PROYECTO")}</h3>

            {p.links.map((l) => (
              <a
                href={l.url}
                key={l.label}
                target={l.url === "#" ? undefined : "_blank"}
                rel="noreferrer"
              >
                {l.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </aside>
        </div>
      </div>

      <footer className="footer wrap" data-reveal>
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <p>{t("Always learning. Always questioning. Always building.", "Siempre aprendiendo. Siempre preguntando. Siempre construyendo.")}</p>

        <Link href="/#projects">{t("PROJECTS ↑", "PROYECTOS ↑")}</Link>

        <span>© 2026</span>
      </footer>
    </main>
  );
}
