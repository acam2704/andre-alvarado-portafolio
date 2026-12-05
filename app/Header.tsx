"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LanguageSwitch, useLang } from "./Language";
import { SafeImage } from "./SafeImage";

/* Imágenes del menú: public/images/menu-<sección>.jpg */
const sections = [
  { id: "about", en: "About", es: "Sobre mí", mark: "AA", noteEn: "A way of thinking", noteEs: "Una forma de pensar" },
  { id: "learning", en: "Learning", es: "Formación", mark: "✳", noteEn: "Where I keep learning", noteEs: "Donde sigo aprendiendo" },
  { id: "community", en: "Community", es: "Comunidad", mark: "∞", noteEn: "Knowledge, shared", noteEs: "Conocimiento compartido" },
  { id: "insights", en: "Insights", es: "Análisis", mark: "↗", noteEn: "Meaning within data", noteEs: "Sentido en los datos" },
  { id: "projects", en: "Projects", es: "Proyectos", mark: "⌗", noteEn: "Experiments and questions", noteEs: "Experimentos y preguntas" },
  { id: "skills", en: "Skills", es: "Habilidades", mark: "⌁", noteEn: "Tools and ideas", noteEs: "Herramientas e ideas" },
  { id: "contact", en: "Contact", es: "Contacto", mark: "@", noteEn: "Let’s connect", noteEs: "Conectemos" },
];

export function Header({ home = false }: { home?: boolean }) {
  const { t } = useLang();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const prefix = home ? "" : "/";

  useEffect(() => {
    if (!home) return;
    const spy = () => {
      let current = "";
      let best = -Infinity;
      sections.forEach(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 160 && top > best) {
          best = top;
          current = id;
        }
      });
      setActive(current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    return () => window.removeEventListener("scroll", spy);
  }, [home]);

  return (
    <>
      <header className="nav">
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <nav className="navlinks">
          {sections.map((s) => (
            <div className="nav-item" key={s.id}>
              <a href={`${prefix}#${s.id}`} className={active === s.id ? "active" : ""}>
                {t(s.en, s.es)}
              </a>
              <div className="nav-preview" aria-hidden="true">
                <div className="nav-preview-image">
                  <span>{s.mark}</span>
                  <SafeImage src={`/images/menu-${s.id}.jpg`} alt="" />
                </div>
                <p>{t(s.noteEn, s.noteEs)}</p>
              </div>
            </div>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSwitch />
          <a className="nav-cta" href={`${prefix}#contact`}>
            {t("Let’s connect", "Conectemos")} <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-btn"
            onClick={() => setMenu(!menu)}
            aria-label={t("Toggle menu", "Abrir o cerrar menú")}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {menu && (
        <div className="mobile-menu">
          {sections.map((s) => (
            <a onClick={() => setMenu(false)} href={`${prefix}#${s.id}`} key={s.id}>
              <span className="mobile-thumb">
                {s.mark}
                <SafeImage src={`/images/menu-${s.id}.jpg`} alt="" />
              </span>
              {t(s.en, s.es)}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
