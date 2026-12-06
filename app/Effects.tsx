"use client";

import { useEffect, useRef, useState } from "react";

/* Fade + movimiento al hacer scroll para todo elemento con data-reveal,
   y barra de progreso de lectura. */
export function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-visible", "");
          } else {
            e.target.removeAttribute("data-visible");
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    const watch = () =>
      document
        .querySelectorAll("[data-reveal]:not([data-visible])")
        .forEach((el) => io.observe(el));

    watch();
    root.classList.add("reveal-ready");

    // Tarjetas que aparecen después (por ejemplo, al filtrar proyectos)
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    const progress = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", progress);
      root.classList.remove("reveal-ready");
    };
  }, []);

  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}

/* Efecto de máquina de escribir para los títulos de sección. */
export function Typewriter({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) clearInterval(timer);
    }, 55);
    return () => clearInterval(timer);
  }, [seen, text]);

  return (
    <span className="typewriter" ref={ref}>
      <span className="typewriter-space">{text}</span>
      <span className={count < text.length ? "typewriter-text typing" : "typewriter-text"} aria-hidden="true">
        {text.slice(0, count)}
      </span>
    </span>
  );
}
