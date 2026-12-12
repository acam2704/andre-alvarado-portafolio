"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowDown,
  Code2,
  Brain,
  ChartNoAxesCombined,
  Users,
  ChevronRight,
  ExternalLink,
  Database,
  Globe,
  Wrench,
  Award,
  MapPin,
} from "lucide-react";

import { projects } from "@/data/projects";
import { ScrollEffects } from "./Effects";
import MusicSection from "./MusicSection";
import { SafeImage } from "./SafeImage";

const categories = [
  "All",
  "Machine Learning",
  "Data Analysis",
  "Software Development",
  "Algorithms",
  "Web Development",
  "Engineering",
];

const projectCovers: Record<string, string> = {
  maze: "/projects/maze%20python/images/maze-menu.png",
  garden: "/projects/covers/garden.svg",
  "expo-tech": "/projects/covers/expo-tech.svg",
};

type LearningPhoto = { src: string | null; alt: string; featured?: boolean };

type LearningItem = {
  id: string;
  kind: "bar" | "point";
  axisPosition: number;
  axisWidth?: number;
  lane: number;
  date?: string;
  startDate?: string;
  endDate?: string;
  period: string;
  duration?: number;
  title: string;
  organization: string;
  location: string;
  subtitle: string;
  description: string;
  diploma?: string;
  motto?: string;
  values: string[];
  highlights: string[];
  subjects?: string[];
  certificates?: string[];
  callsToAction?: { title: string; text: string }[];
  mission?: string;
  vision?: string;
  objective?: string;
  website?: string;
  mapQuery?: string;
  photos: LearningPhoto[];
};

const learningTimeline: LearningItem[] = [
  {
    id: "coar",
    kind: "bar",
    axisPosition: 0,
    axisWidth: 66.7,
    lane: 1,
    startDate: "JAN 2024",
    endDate: "DEC 2025",
    period: "JAN 2024 — DEC 2025",
    duration: 67,
    title: "Comunidad Oscar Arnulfo Romero (COAR)",
    organization: "Complejo Educativo Católico Monseñor Oscar Arnulfo Romero (C.E.C)",
    location: "Zaragoza, La Libertad Este, El Salvador",
    subtitle: "Título de Bachillerato",
    description:
      "Formación integral que fortaleció mi disciplina académica, espiritualidad y compromiso con la transformación de mi entorno.",
    motto: "Educación que evangeliza, humaniza y libera",
    values: ["Fraternidad", "Solidaridad", "Disciplina", "Amor", "Respeto", "Fe"],
    highlights: ["Líder", "Empático", "Crítico", "Cooperador", "Cómplice", "Íntegro", "Solidario", "Dialogador"],
    subjects: ["Lenguaje y Literatura", "Matemática", "Ciencias Naturales", "Estudios Sociales y Cívica", "Idioma Extranjero", "Informática", "Orientación para la Vida", "Moral, Urbanidad y Cívica", "Seminarios", "Curso de Habilitación Laboral"],
    mission: "Ser una institución católica que prepara la vida con una atención integral a niños, niñas y adolescentes en riesgo social en un ambiente de familia, para que sean hombres y mujeres con valores cristianos que contribuyan a transformar su entorno familiar y construir una sociedad más humana.",
    vision: "Brindar una atención integral a niños, niñas y adolescentes en riesgo social protegiendo su dignidad como personas capaces de vivir en comunidad, fomentando la fe, los valores evangélicos, la convivencia fraterna y una cultura de paz.",
    objective: "Promover la defensa y garantía de los derechos de niñas, niños, adolescentes y jóvenes, coordinando esfuerzos con otras instancias y brindando una atención integral para proteger su dignidad y fomentar los valores cristianos de caridad, justicia y fe.",
    website: "https://arzobispadosansalvador.org/sobre-nosotros/curia/vicaria-episcopal-promocion-humana/coar/",
    mapQuery: "Complejo Educativo Católico Monseñor Oscar Arnulfo Romero Zaragoza La Libertad El Salvador",
    photos: [
      { src: "/places/coar/profesores cantando.jpg", alt: "Profesores cantando en un evento institucional" },
      { src: "/places/coar/mesas para cena en cancha de futbol.jpg", alt: "Mesa comunitaria preparada en la cancha" },
      { src: "/places/coar/evento institucional.jpg", alt: "Evento institucional en el CEC" },
      { src: null, alt: "Espacio reservado para una foto grupal" },
    ],
  },
  {
    id: "superate",
    kind: "bar",
    axisPosition: 0,
    axisWidth: 100,
    lane: 0,
    startDate: "JAN 2024",
    endDate: "DEC 2026",
    period: "JAN 2024 — DEC 2026",
    duration: 100,
    title: "Centro ¡Supérate! Fundación Frech",
    organization: "Programa empresarial ¡Supérate!",
    location: "Antiguo Cuscatlán, La Libertad, El Salvador",
    subtitle: "Inglés · Informática · Valores",
    description:
      "Diplomado de tres años enfocado en excelencia académica, inglés, informática y desarrollo personal a través de trabajo colaborativo y proyectos.",
    diploma: "Diplomado de 3 años de estudio en inglés, informática y valores",
    motto: "Transformando vidas vía educación",
    certificates: ["Microsoft Office Specialist: Excel Expert", "Microsoft Office Specialist: Excel Associate", "TOEIC"],
    callsToAction: [
      { title: "Walk the Extra Mile", text: "Hacer más de lo esperado y asumir cada desafío con iniciativa y excelencia." },
      { title: "Raise the Bar", text: "Elevar constantemente el nivel personal y colectivo para crecer con propósito." },
      { title: "Giving Back", text: "Retribuir conocimientos y oportunidades a la comunidad mediante servicio y colaboración." },
    ],
    values: ["Integridad", "Solidaridad", "Superación", "Excelencia", "Liderazgo"],
    highlights: ["Escuchador activo", "Líder", "Solidario", "Paciente", "Íntegro", "Tolerante", "Resolución de conflictos", "Proactivo", "Iniciativo", "Comunicación efectiva", "Empático"],
    mission: "Ser un programa de excelencia académica que contribuya a elevar el nivel educativo de la juventud centroamericana y brindarles nuevas y mejores oportunidades de vida mediante una capacitación de alta calidad en inglés, informática y valores.",
    vision: "Desarrollar jóvenes con potencial y deseo de superación personal para que, mediante una formación integral, puedan optar a mejores oportunidades de formación profesional y trabajo, mejorando su calidad de vida y entorno.",
    website: "https://superate.org",
    mapQuery: "Supérate Fundación Frech Antiguo Cuscatlán Calle Circunvalación El Salvador",
    photos: [
      { src: "/places/superate frech/Foto Promocion 2024.jpg", alt: "Promoción de 2024", featured: true },
      { src: "/places/superate frech/Foto Grupo Expo Logros.jpg", alt: "Estudiantes en Expo Logros" },
      { src: "/places/superate frech/Foto con amigos día San Valentín.jpg", alt: "Actividad grupal con amigos" },
      { src: null, alt: "Espacio reservado para una foto dinámica" },
    ],
  },
  {
    id: "kodigo",
    kind: "bar",
    axisPosition: 80.6,
    axisWidth: 13.9,
    lane: 1,
    startDate: "JUN 2026",
    endDate: "OCT 2026",
    period: "JUN — OCT 2026",
    duration: 14,
    title: "Kódigo Academy",
    organization: "Academia de Tecnología Creativa",
    location: "Virtual",
    subtitle: "Python Analyst",
    description:
      "Formación práctica orientada al análisis de datos, programación en Python y construcción de soluciones de inteligencia artificial.",
    diploma: "Python & AI Basics",
    motto: "Academia de Tecnología Creativa",
    certificates: [],
    values: [],
    highlights: ["Analista de datos", "Programador lógico en Python", "Manipulación ética de datos", "Análisis estadístico y exploratorio", "Modelos de Machine Learning", "Visualizaciones e informes ejecutivos"],
    mission: "Información institucional no publicada.",
    vision: "Información institucional no publicada.",
    website: "https://kodigo.org",
    photos: [],
  },
  {
    id: "hackathon",
    kind: "point",
    axisPosition: 29.2,
    lane: 3,
    date: "NOV 2024",
    period: "NOV 2024",
    title: "Hackathon",
    organization: "Centro ¡Supérate! Fundación Frech",
    location: "El Salvador",
    subtitle: "Experiencia tecnológica",
    description: "Participación en una Hackathon realizada en noviembre de 2024 como parte de las experiencias más importantes de la formación en ¡Supérate!",
    values: ["Trabajo colaborativo", "Iniciativa", "Resolución de problemas"],
    highlights: ["Trabajo en equipo", "Innovación", "Tecnología", "Desarrollo creativo"],
    photos: [{ src: null, alt: "Espacio reservado para fotos del Hackathon 2024" }],
  },
  {
    id: "expo-logros",
    kind: "point",
    axisPosition: 56.9,
    lane: 2,
    date: "SEP 2025",
    period: "SEP 2025",
    title: "Expo de Logros",
    organization: "Centro ¡Supérate! Fundación Frech",
    location: "El Salvador",
    subtitle: "Presentación de logros y proyectos",
    description: "Participación en la Expo de Logros de septiembre de 2025, compartiendo proyectos y avances adquiridos durante la formación.",
    values: ["Excelencia", "Comunicación", "Liderazgo"],
    highlights: ["Presentación", "Proyectos", "Trabajo académico", "Comunicación efectiva"],
    photos: [{ src: "/places/superate frech/Foto Grupo Expo Logros.jpg", alt: "Estudiantes en la Expo de Logros", featured: true }],
  },
  {
    id: "expo-tech",
    kind: "point",
    axisPosition: 84.7,
    lane: 3,
    date: "JUL 2026",
    period: "JUL 2026",
    title: "EXPO TECH",
    organization: "Centro ¡Supérate! Fundación Frech",
    location: "El Salvador",
    subtitle: "Experiencia tecnológica",
    description: "Participación en EXPO TECH en julio de 2026, presentando soluciones y proyectos tecnológicos desarrollados durante el programa.",
    values: ["Innovación", "Excelencia", "Superación"],
    highlights: ["Tecnología", "Demostración", "Presentación", "Trabajo colaborativo"],
    photos: [{ src: null, alt: "Espacio reservado para fotos de EXPO TECH 2026" }],
  },
  {
    id: "techo",
    kind: "point",
    axisPosition: 18.1,
    lane: 2,
    date: "JUL 2024",
    period: "JUL 2024",
    title: "Recolecta de TECHO",
    organization: "TECHO",
    location: "Semáforo cerca al Casino Colonial, Antiguo Cuscatlán",
    subtitle: "Campaña de recolección",
    description: "Participación en una recolecta desarrollada en el semáforo cercano al Casino Colonial en Antiguo Cuscatlán.",
    mapQuery: "Casino Colonial Antiguo Cuscatlán El Salvador",
    values: ["Solidaridad", "Empatía", "Servicio"],
    highlights: ["Participación comunitaria", "Trabajo en equipo", "Recolección", "Servicio social"],
    photos: [{ src: null, alt: "Espacio reservado para fotos de la recolecta de TECHO" }],
  },
  {
    id: "math-competition",
    kind: "point",
    axisPosition: 39.5,
    lane: 2,
    date: "07 MAR 2025",
    period: "07 MAR 2025",
    title: "Competencia de Matemática",
    organization: "Academia Británica Cuscatleca",
    location: "Santa Tecla, El Salvador",
    subtitle: "Competencia académica",
    description: "Participación en una competencia de matemática realizada el 7 de marzo de 2025 en la Academia Británica Cuscatleca.",
    mapQuery: "Academia Británica Cuscatleca Santa Tecla El Salvador",
    values: ["Disciplina", "Razonamiento", "Perseverancia"],
    highlights: ["Matemática", "Resolución de problemas", "Razonamiento lógico", "Competencia académica"],
    photos: [{ src: null, alt: "Espacio reservado para fotos de la competencia matemática" }],
  },
  {
    id: "coding-competition",
    kind: "point",
    axisPosition: 87.3,
    lane: 4,
    date: "13 AGO 2026",
    period: "13 AGO 2026",
    title: "Competencia de Python y C++",
    organization: "Escuela Superior de Economía y Negocios (ESEN)",
    location: "El Salvador",
    subtitle: "Competencia de programación",
    description: "Participación en una competencia de programación con Python y C++, realizada el 13 de agosto de 2026 en la ESEN.",
    mapQuery: "Escuela Superior de Economía y Negocios ESEN El Salvador",
    values: ["Lógica", "Creatividad", "Perseverancia"],
    highlights: ["Python", "C++", "Algoritmos", "Resolución de problemas", "Competencia tecnológica"],
    photos: [{ src: null, alt: "Espacio reservado para fotos de la competencia de programación" }],
  },
  {
    id: "attendance-system",
    kind: "point",
    axisPosition: 81.9,
    lane: 2,
    date: "JUN 2026",
    period: "JUN 2026",
    title: "Sistema de toma de asistencias",
    organization: "Centro ¡Supérate! Fundación Frech",
    location: "Antiguo Cuscatlán, La Libertad, El Salvador",
    subtitle: "Desarrollo de software",
    description: "Participación en el desarrollo de un sistema de toma de asistencias para el centro ¡Supérate! Fundación Frech durante junio de 2026.",
    mapQuery: "Supérate Fundación Frech Antiguo Cuscatlán Calle Circunvalación El Salvador",
    values: ["Responsabilidad", "Colaboración", "Utilidad social"],
    highlights: ["Análisis", "Desarrollo de software", "Datos", "Automatización", "Asistencia"],
    photos: [{ src: null, alt: "Espacio reservado para fotos del sistema de asistencias" }],
  },
];

const skills = [
  {
    name: "Programming",
    icon: Code2,
    summary: "Languages and logic for building solutions and automating work.",
    items: ["Python", "JavaScript", "PHP", "SQL"],
  },
  {
    name: "Web",
    icon: Globe,
    summary: "The building blocks behind accessible, responsive web experiences.",
    items: [
      "HTML5",
      "CSS3",
      "React",
      "Next.js · learning",
      "Node.js",
      "Tailwind CSS",
    ],
  },
  {
    name: "Data & AI",
    icon: Brain,
    summary: "Methods for exploring patterns, relationships and useful predictions.",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "K-Means",
      "KNN",
      "PCA",
      "Linear Regression",
      "Deep Learning · learning",
    ],
  },
  {
    name: "Databases",
    icon: Database,
    summary: "Structured data, relational models and the queries that connect them.",
    items: ["MySQL", "Relational modeling", "SQL"],
  },
  {
    name: "Tools",
    icon: Wrench,
    summary: "A practical toolkit for building, analyzing and organizing projects.",
    items: [
      "Git & GitHub",
      "VS Code",
      "Jupyter",
      "XAMPP",
      "Excel MOS Expert",
      "Power Apps",
      "Dataverse",
      "Arduino",
    ],
  },
  {
    name: "Ways of working",
    icon: Users,
    summary: "The habits that help me learn with others and work through challenges.",
    items: [
      "Analytical thinking",
      "Autonomous learning",
      "Perseverance",
      "Collaboration",
      "Empathy",
      "Active listening",
      "Leadership",
      "Organization",
    ],
  },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [openSkill, setOpenSkill] = useState("Data & AI");
  const [selectedLearning, setSelectedLearning] = useState("coar");
  const [menu, setMenu] = useState(false);
  const [homeUnlocked, setHomeUnlocked] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);

  useEffect(() => {
    if (!homeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHomeOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [homeOpen]);
  const [puzzleStep, setPuzzleStep] = useState(0);
  const [puzzleYearOrder, setPuzzleYearOrder] = useState<string[]>([]);
  const [homeAnswers, setHomeAnswers] = useState<Record<string, string>>({});

  const shown = useMemo(
    () =>
      projects.filter(
        (p) => filter === "All" || p.category.includes(filter)
      ),
    [filter]
  );
  const selectedSkill =
    skills.find((skill) => skill.name === openSkill) ?? skills[0];
  const SelectedSkillIcon = selectedSkill?.icon ?? Brain;
  const selectedSkillItems = selectedSkill?.items ?? [];
  const selectedLearningItem =
    learningTimeline.find((item) => item.id === selectedLearning) ?? learningTimeline[0];
  const hasInstitutional = Boolean(
    selectedLearningItem.mission &&
      !selectedLearningItem.mission.startsWith("Información institucional")
  );

  const nav = [
    ["About", "about"],
    ["Music", "music"],
    ["Learning", "learning"],
    ["Community", "community"],
    ["Insights", "insights"],
    ["Projects", "projects"],
    ["Skills", "skills"],
    ["Contact", "contact"],
  ];

 const portfolioLinks = {
  name: "André Camilo Alvarado Mendoza",
  email: "andrecalvarado2704@gmail.com",
  phone: "+503 6191 8826",

  github: "https://github.com/acam2704",
  linkedin: "https://www.linkedin.com/in/andr%C3%A9-alvarado-441016446",

  ingenia: "https://github.com/acam2704/Projects",
  maze: "https://github.com/acam2704/Maze-Python",
  fedeUsefulData: "https://github.com/acam2704/FEDE-USEFUL-DATA",

  // AI Challenge
  neuralNetworks:
    "https://drive.google.com/file/d/1LMVTzuEDNsnz688WXg4BAfyxIBWomEum/view?usp=sharing",

  cnnVision:
    "https://drive.google.com/file/d/1j_fUe1IxyMus6Pyl-YtaAFNG__KohfKZ/view?usp=sharing",

  aiEthics:
    "https://drive.google.com/file/d/1rr318EotQVhPBegb8QnzdpfwTmMpK0G3/view?usp=sharing",

  // Hotspots Comerciales
  kmeansClustering:
    "https://drive.google.com/file/d/1ZX9SDOPdcOKEkG23S_eJOHCNGBWCx1_6/view?usp=sharing",

  knn:
    "https://colab.research.google.com/drive/1FPEhIQQqnQUx7e78OsRlIms-c8ty7OLZ?usp=sharing",

  // Regression
  logisticRegression:
    "https://colab.research.google.com/drive/1a-yxGpBeZ5q9rv3TZ_9GzYBjg_wZ6VR8?usp=sharing",

  wineRegression:
    "https://drive.google.com/file/d/1uWKY7SDPFaBlbUqBAbWFZzOUv5QEqjPm/view?usp=sharing",

  randomForest:
    "https://colab.research.google.com/drive/1tneZiQYjK262ssoCbhGrCdkuYFXNQvpw?usp=sharing",


  hotspotsAnalysis:
    "https://colab.research.google.com/drive/1jjX8Z8jUIOV_UkAKSEcBFzHIGYQDWGeB?usp=sharing",

  hotspotsDataCleaning:
    "https://colab.research.google.com/drive/1eziCQpo0E9mO4HELJtjuo-gB1xd8lq7L?usp=sharing",

  // Certificates
  excelExpert:
    "https://www.credly.com/badges/f6df5983-92c2-450c-8aca-299f9326a42b/public_url",

  excelAssociate:
    "https://www.credly.com/badges/125e2056-6c7e-42e6-a82a-72b857d67107/public_url",

  kodigoCertificate: "/certificates/kodigo diploma.pdf",
  telusCertificate: "/certificates/telus conversation.pdf",

  // Attendance System
  attendanceExcel: "/projects/attendance/project.xlsm",
  attendancePreview: "/projects/attendance/preview.png",
};

  return (
    <main id="top">
      <ScrollEffects />
      {/* NAVIGATION */}

      <header className="nav">
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <nav className="navlinks">
          {nav.map(([n, id]) => (
            <a key={id} href={`#${id}`}>
              {n}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Let’s connect <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      {/* MOBILE MENU */}

      {menu && (
        <div className="mobile-menu">
          {nav.map(([n, id]) => (
            <a
              onClick={() => setMenu(false)}
              href={`#${id}`}
              key={id}
            >
              {n}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}

      <section className="hero wrap">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow">
            <span className="pulse" />
            PORTFOLIO · 2026
          </div>

          <h1>
            Understanding is
            <br />
            <em>the first step</em>
            <br />
            to building.
          </h1>

          <p className="hero-desc">
            Curious mind. Analytical approach. Human purpose.
            <br />
            I explore technology, data and ideas to turn complex
            problems into practical solutions.
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href="#projects">
              Explore my work <ArrowDown size={16} />
            </a>

            <a className="btn-secondary" href="#about">
              A little about me
            </a>
          </div>

          <div className="hero-meta">
            <span>BASED IN EL SALVADOR</span>
            <span>OPEN TO LEARNING & COLLABORATION</span>
          </div>
        </div>

        <div className="hero-art" data-reveal="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <a
            href="#about"
            className="core"
            aria-label="Discover more about me"
          >
            <span>AA</span>
            <small>IDEAS IN MOTION</small>
          </a>

          <a href="#insights" className="node node-data">
            <ChartNoAxesCombined />
            <span>INSIGHTS</span>
          </a>

          <a href="#projects" className="node node-code">
            <Code2 />
            <span>PROJECTS</span>
          </a>

          <a href="#community" className="node node-people">
            <Users />
            <span>COMMUNITY</span>
          </a>

          <a href="#learning" className="node node-science">
            <Brain />
            <span>LEARNING</span>
          </a>

          <div className="art-label">
            Curiosity → Analysis → Creation → Impact
          </div>
        </div>
      </section>

      {/* TICKER */}

      <div className="ticker" data-reveal>
        <span>LEARNING BY UNDERSTANDING</span>
        <b>✳</b>
        <span>BUILDING BY DOING</span>
        <b>✳</b>
        <span>DESIGNING WITH PURPOSE</span>
        <b>✳</b>
        <span>LEARNING BY UNDERSTANDING</span>
      </div>

      {/* ABOUT */}

      <section className="section wrap about" id="about">
        <div className="section-head" data-reveal>
          <p className="eyebrow">01 / ABOUT ME</p>

          <h2>
            More than code.
            <br />
            <em>A way of thinking.</em>
          </h2>
        </div>

        <div className="about-grid" data-reveal="from-right">
          <div className="about-text">
            <p className="lead">
              I’m a curious learner who enjoys understanding how
              things work, connecting ideas, and turning complex
              problems into practical solutions.
            </p>

            <p>
              My interests lie at the intersection of software
              development, data analysis, artificial intelligence
              and engineering. I enjoy building—but I also want
              to understand the logic behind what I build, explore
              alternatives, and make technology easier to use and
              understand.
            </p>

            <p>
              Beyond technical work, I value empathy,
              collaboration, perseverance and continuous learning.
              Knowledge becomes more meaningful when it can be
              shared and used to help others.
            </p>

            <a className="text-link" href="#journey">
              Explore my journey <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="principles">
            <div className="principle">
              <span>01</span>

              <div>
                <h3>Curiosity</h3>
                <p>
                  I don’t just want to know what works. I want to
                  understand why.
                </p>
              </div>
            </div>

            <div className="principle">
              <span>02</span>

              <div>
                <h3>Analysis</h3>
                <p>
                  Every problem has a structure worth discovering.
                </p>
              </div>
            </div>

            <div className="principle">
              <span>03</span>

              <div>
                <h3>Empathy</h3>
                <p>
                  A solution is better when people can actually use it.
                </p>
              </div>
            </div>

            <div className="principle">
              <span>04</span>

              <div>
                <h3>Perseverance</h3>
                <p>
                  Progress is built one problem at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MusicSection />

      {/* PROJECTS */}

      <section className="section section-soft" id="projects">
        <div className="wrap">
          <div className="section-head projects-head" data-reveal>
            <div>
              <p className="eyebrow">02 / SELECTED WORK</p>

              <h2>
                Projects, experiments
                <br />
                <em>and questions.</em>
              </h2>
            </div>

            <p className="section-note">
              A collection of things I’ve explored, built,
              learned from and continue to improve.
            </p>
          </div>

          <div className="filters" data-reveal="from-left">
            {categories.map((c) => (
              <button
                key={c}
                className={filter === c ? "filter active" : "filter"}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {shown.map((p) => {
              const preview =
                p.evidence.find((item) => item.type === "image")?.url ??
                projectCovers[p.slug];

              return (
                <Link
                  className={`project-card ${p.accent}`}
                  href={`/projects/${p.slug}`}
                  key={p.slug}
                  data-reveal
                >
                  <div className="project-visual has-preview">
                    <Image
                      src={preview}
                      alt={`${p.title} project preview`}
                      fill
                      sizes="(max-width: 520px) 100vw, (max-width: 850px) 50vw, (max-width: 1100px) 33vw, 25vw"
                      className="project-preview-image"
                    />
                    <span className="project-num">
                      {p.number} / CASE
                    </span>

                    <div className={`visual-mark mark-${p.slug}`}>
                      <span>
                        {p.slug === "hotspots"
                          ? "SV"
                          : p.slug === "ai-challenge"
                          ? "K"
                          : p.slug === "regression"
                          ? "↗"
                          : p.slug === "maze"
                          ? "⌗"
                          : p.slug === "attendance"
                          ? "◷"
                          : p.slug === "garden"
                          ? "⌁"
                          : "↔"}
                      </span>
                    </div>

                    <span className="visual-type">
                      {p.category[0].toUpperCase()}
                    </span>
                  </div>

                  <div className="project-info">
                    <div className="project-top">
                      <span>{p.category.join(" · ")}</span>
                      <ArrowUpRight size={18} />
                    </div>

                    <h3>{p.title}</h3>

                    <p>{p.subtitle}</p>

                    <div className="tag-row">
                      {p.tools.slice(0, 4).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CERTIFICATES & PROJECT RESOURCES */}

          <div className="education-heading project-resources-heading" data-reveal>
            <p className="eyebrow">PROJECTS / CERTIFICATES / RESOURCES</p>

            <h2>
              Explore my work
              <br />
              <em>beyond the portfolio.</em>
            </h2>
          </div>

          <div className="education-cards" data-reveal>
            <div>
              <span className="eyebrow">MICROSOFT · CREDENTIAL</span>

              <h3>Excel Expert</h3>

              <p>
                Microsoft Office Specialist certification.
              </p>

              <a
                className="text-link"
                href={portfolioLinks.excelExpert}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify credential <ExternalLink size={16} />
              </a>
            </div>

            <div>
              <span className="eyebrow">MICROSOFT · CREDENTIAL</span>

              <h3>Excel Associate</h3>

              <p>
                Microsoft Office Specialist certification.
              </p>

              <a
                className="text-link"
                href={portfolioLinks.excelAssociate}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify credential <ExternalLink size={16} />
              </a>
            </div>

            <div>
              <span className="eyebrow">KODIGO · CERTIFICATE</span>

              <h3>Programming Training</h3>

              <p>
                Certificate of completion from Kódigo Academy.
              </p>

              <a
                className="text-link"
                href={portfolioLinks.kodigoCertificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate <ExternalLink size={16} />
              </a>
            </div>

            <div>
              <span className="eyebrow">TELUS · CERTIFICATE</span>

              <h3>English Conversations</h3>

              <p>
                Certificate related to participation in
                TELUS English conversation sessions.
              </p>

              <a
                className="text-link"
                href={portfolioLinks.telusCertificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate <ExternalLink size={16} />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* INSIGHTS */}

      <section className="section wrap insights-section" id="insights">
        <div className="section-head insights-heading" data-reveal>
          <p className="eyebrow">DATA & RESEARCH / EL SALVADOR</p>

          <div className="insights-heading-row">
            <h2>
              One question.
              <br />
              <em>Several data lenses.</em>
            </h2>
            <p className="section-note">
              A research spotlight on how data can make access and place
              easier to understand.
            </p>
          </div>
        </div>

        <div className="about-grid insights-feature" data-reveal="from-left">
          <div className="insights-feature-copy">
            <span className="insights-index">RESEARCH SPOTLIGHT / 01</span>
            <h3>How does ATM availability relate to people and place?</h3>
            <p>
              Hotspots Comerciales explores ATM distribution alongside
              population, rurality and other territorial factors across
              El Salvador.
            </p>

            <div className="insights-tags" aria-label="Research lenses">
              <span>ATM distribution</span>
              <span>Population</span>
              <span>Territory</span>
            </div>

            <Link className="insights-link" href="/projects/hotspots">
              Explore Hotspots Comerciales <ArrowUpRight size={16} />
            </Link>
          </div>

          <div
            className="insights-visual"
            role="img"
            aria-label="Exploratory analysis connecting ATM distribution, population and territory to a question about access."
          >
            <div className="insights-visual-topline">
              <span>ANALYSIS LENSES</span>
              <span>EXPLORATORY WORK</span>
            </div>

            <div className="insights-lens-diagram">
              <span className="insights-orbit insights-orbit-outer" />
              <span className="insights-orbit insights-orbit-inner" />
              <div className="insights-lens insights-lens-territory">
                <span>01</span>
                <strong>Territory</strong>
              </div>
              <div className="insights-lens insights-lens-population">
                <span>02</span>
                <strong>Population</strong>
              </div>
              <div className="insights-lens insights-lens-services">
                <span>03</span>
                <strong>ATM access</strong>
              </div>
              <div className="insights-lens-core">
                <ChartNoAxesCombined size={25} aria-hidden="true" />
                <strong>ACCESS</strong>
                <span>the question</span>
              </div>
            </div>

            <div className="insights-visual-footer">
              <span>HOTSPOTS COMERCIALES</span>
              <span>EL SALVADOR · 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}

      <section className="section section-soft community-section" id="community">
        <div className="wrap">
          <div className="section-head community-heading" data-reveal>
            <p className="eyebrow">COMMUNITY / PEER LEARNING</p>

            <div className="community-heading-row">
              <h2>
                Learning is better
                <br />
                <em>when it travels.</em>
              </h2>
              <p className="section-note">
                I make space for questions, shared understanding and progress
                that lasts beyond one answer.
              </p>
            </div>
          </div>

          <div className="about-grid community-feature" data-reveal="from-right">
            <div className="community-promise">
              <div className="community-promise-top">
                <span className="community-emblem">
                  <Users size={21} aria-hidden="true" />
                </span>
                <span>PEER-TO-PEER</span>
              </div>

              <h3>
                Support the person,
                <br />
                not just the answer.
              </h3>
              <p>
                Since high school, I&apos;ve helped classmates with
                mathematics and science and shared Excel, Python and
                programming concepts.
              </p>

              <div className="community-topics" aria-label="Topics I share">
                <span>Math & science</span>
                <span>Excel</span>
                <span>Python</span>
                <span>Programming</span>
              </div>
            </div>

            <div className="community-method">
              <div className="community-method-heading">
                <span>HOW I CONTRIBUTE</span>
                <span>01 — 03</span>
              </div>

              <ol className="community-steps">
                <li>
                  <span>01</span>
                  <div>
                    <h4>Listen first</h4>
                    <p>Start with what the person is trying to understand.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <h4>Adapt the explanation</h4>
                    <p>Choose an example that makes the idea feel clearer.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <h4>Work it through together</h4>
                    <p>Build understanding, not dependence on an answer.</p>
                  </div>
                </li>
              </ol>

              <Link className="community-link" href="#skills">
                Explore the skills I share <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY & EDUCATION */}

      <section className="section wrap" id="journey">
        <div className="section-head" data-reveal>
          <p className="eyebrow">03 / EXPERIENCE & EDUCATION</p>

          <h2>
            Learning is a
            <br />
            <em>continuous journey.</em>
          </h2>
        </div>

        <div className="learning-timeline" id="learning" data-reveal>
          <div className="learning-axis" aria-label="Línea de tiempo 2024 a 2026">
            <div className="learning-axis-years"><span>2024</span><span>2025</span><span>2026</span></div>
            <div className="learning-track" role="tablist" aria-label="Estudios, eventos y actividades">
              {learningTimeline.map((item) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedLearning === item.id}
                  aria-controls="learning-detail"
                  aria-label={
                    item.kind === "bar"
                      ? `${item.title}, ${item.startDate} a ${item.endDate}`
                      : item.date
                        ? `${item.title}, ${item.date}`
                        : item.title
                  }
                  className={`learning-node ${item.kind === "point" ? "learning-node-position-point" : "learning-node-position-bar"}`}
                  key={item.id}
                  onClick={() => setSelectedLearning(item.id)}
                  style={{
                    left: `${item.axisPosition}%`,
                    top: `${item.lane * 56}px`,
                    ...(item.kind === "bar" ? { width: `${item.axisWidth ?? 18}%` } : {}),
                  }}
                >
                  {item.kind === "point" ? (
                    <>
                      <span className="learning-node-point" aria-hidden="true"><span /></span>
                      {item.date && (
                        <span className="learning-node-date" aria-hidden="true">{item.date}</span>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="learning-bar-dates" aria-hidden="true">
                        <span>{item.startDate}</span>
                        <span>{item.endDate}</span>
                      </span>
                      <span className="learning-node-bar" aria-hidden="true">
                        <span className="learning-node-bar-fill" style={{ width: "100%" }} />
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          <article
            className="learning-detail"
            id="learning-detail"
            role="tabpanel"
            key={selectedLearningItem.id}
          >
            <div className="learning-detail-copy learning-story">
              <span className="eyebrow">{selectedLearningItem.period}</span>
              <h3>{selectedLearningItem.title}</h3>
              <p className="learning-place">
                <MapPin size={13} aria-hidden="true" />
                {selectedLearningItem.organization} · {selectedLearningItem.location}
              </p>

              {selectedLearningItem.motto && (
                <p className="learning-motto-big">“{selectedLearningItem.motto}”</p>
              )}
              <p className="learning-kind">{selectedLearningItem.subtitle}</p>
              <p className="learning-description">{selectedLearningItem.description}</p>

              {selectedLearningItem.diploma && (
                <p className="learning-diploma-badge">
                  <Award size={14} aria-hidden="true" /> {selectedLearningItem.diploma}
                </p>
              )}

              {(selectedLearningItem.certificates ?? []).length > 0 && (
                <div className="learning-medals" aria-label="Certificados">
                  {(selectedLearningItem.certificates ?? []).map((certificate) => (
                    <span className="learning-medal" key={certificate}>
                      {certificate}
                    </span>
                  ))}
                </div>
              )}

              {(selectedLearningItem.subjects ?? []).length > 0 && (
                <div className="learning-cloud" aria-label="Materias que estudié">
                  {(selectedLearningItem.subjects ?? []).map((subject, index) => (
                    <span key={subject} style={{ animationDelay: `${index * 35}ms` }}>{subject}</span>
                  ))}
                </div>
              )}

              <div className="learning-panels">
                {selectedLearningItem.highlights.length > 0 && (
                  <div className={`learning-panel${openPanel === "qualities" ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="learning-panel-head"
                      aria-expanded={openPanel === "qualities"}
                      aria-controls="learning-panel-qualities"
                      onClick={() => setOpenPanel((current) => (current === "qualities" ? null : "qualities"))}
                    >
                      Cualidades
                    </button>
                    <div className="learning-panel-body" id="learning-panel-qualities">
                      <div className="learning-panel-inner">
                        <div className="learning-highlights" aria-label="Cualidades">
                          {selectedLearningItem.highlights.map((highlight, index) => (
                            <span
                              key={highlight}
                              className="learning-chip"
                              style={{ animationDelay: `${index * 40}ms`, transform: `rotate(${[-2, 1.5, -1, 2][index % 4]}deg)` }}
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLearningItem.values.length > 0 && (
                  <div className={`learning-panel${openPanel === "values" ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="learning-panel-head"
                      aria-expanded={openPanel === "values"}
                      aria-controls="learning-panel-values"
                      onClick={() => setOpenPanel((current) => (current === "values" ? null : "values"))}
                    >
                      Valores
                    </button>
                    <div className="learning-panel-body" id="learning-panel-values">
                      <div className="learning-panel-inner">
                        <p className="learning-values-text">{selectedLearningItem.values.join(" · ")}</p>
                      </div>
                    </div>
                  </div>
                )}

                {(selectedLearningItem.callsToAction ?? []).length > 0 && (
                  <div className={`learning-panel${openPanel === "calls" ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="learning-panel-head"
                      aria-expanded={openPanel === "calls"}
                      aria-controls="learning-panel-calls"
                      onClick={() => setOpenPanel((current) => (current === "calls" ? null : "calls"))}
                    >
                      Llamados a la acción
                    </button>
                    <div className="learning-panel-body" id="learning-panel-calls">
                      <div className="learning-panel-inner">
                        <div className="learning-notes">
                          {(selectedLearningItem.callsToAction ?? []).map((item, index) => (
                            <div className="learning-note" key={item.title} style={{ animationDelay: `${index * 70}ms` }}>
                              <strong>{item.title}</strong>
                              <p>{item.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {hasInstitutional && (
                  <div className={`learning-panel${openPanel === "essence" ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="learning-panel-head"
                      aria-expanded={openPanel === "essence"}
                      aria-controls="learning-panel-essence"
                      onClick={() => setOpenPanel((current) => (current === "essence" ? null : "essence"))}
                    >
                      Misión · Visión · Objetivo
                    </button>
                    <div className="learning-panel-body" id="learning-panel-essence">
                      <div className="learning-panel-inner learning-essence-body">
                        {selectedLearningItem.mission && <p><strong>Su misión:</strong> {selectedLearningItem.mission}</p>}
                        {selectedLearningItem.vision && <p><strong>Su visión:</strong> {selectedLearningItem.vision}</p>}
                        {selectedLearningItem.objective && <p><strong>Su objetivo:</strong> {selectedLearningItem.objective}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {selectedLearningItem.website && (
                <a className="learning-site-link" href={selectedLearningItem.website} target="_blank" rel="noreferrer">
                  Visitar este lugar
                </a>
              )}
            </div>

            <div className="learning-detail-media">
              {selectedLearningItem.photos.length > 0 ? (
                <div className="place-gallery" aria-label={`Fotos de ${selectedLearningItem.title}`}>
                  {selectedLearningItem.photos.map((photo, index) => (
                    <figure
                      className={`place-photo ${photo.featured ? "place-photo-featured" : ""} ${photo.src ? "" : "place-photo-placeholder"}`}
                      key={`${photo.alt}-${index}`}
                    >
                      {photo.src ? <SafeImage src={photo.src} alt={photo.alt} /> : (
                        <div className="place-photo-empty" aria-label={photo.alt}><span>{String(index + 1).padStart(2, "0")}</span></div>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="place-gallery place-gallery-empty" aria-label="Espacio reservado para fotos">
                  <div className="place-photo-empty"><span>01</span></div>
                  <div className="place-photo-empty"><span>02</span></div>
                </div>
              )}

              {selectedLearningItem.mapQuery && (
                <div className="learning-map">
                  <iframe
                    title={`Mapa de ${selectedLearningItem.title}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(selectedLearningItem.mapQuery)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>
          </article>

          <div className="home-access">
            <button
              type="button"
              className="home-open-btn"
              onClick={() => setHomeOpen(true)}
              aria-haspopup="dialog"
            >
              Desde casa <ArrowUpRight size={15} />
            </button>
          </div>

          {homeOpen &&
            createPortal(
              <div className="home-modal-overlay" onClick={() => setHomeOpen(false)}>
              <div
                className="home-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="home-modal-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="home-modal-header">
                  <h2 id="home-modal-title">Desde casa</h2>
                  <button
                    type="button"
                    className="home-modal-close"
                    onClick={() => setHomeOpen(false)}
                    aria-label="Cerrar ventana"
                    autoFocus
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="home-portal">
                  {!homeUnlocked ? (
                    <div className="home-puzzle">
                      <span className="eyebrow">EASTER EGG / DESDE CASA</span>
                      <h3>Encuentra la puerta</h3>
                      {puzzleStep === 0 ? (
                        <>
                          <p className="learning-description">No tiene llaves ni bisagras, pero guarda todo lo que todavía no se ha convertido en código.</p>
                          <div className="puzzle-answer">
                            <input
                              aria-label="Respuesta del acertijo"
                              placeholder="Escribe una palabra..."
                              onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                  const answer = (event.currentTarget.value ?? "").trim().toLowerCase();
                                  if (["idea", "imaginacion", "imaginación", "proyecto"].includes(answer)) setPuzzleStep(1);
                                }
                              }}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="learning-description">Ordena los años por los que hemos pasado juntos.</p>
                          <div className="year-puzzle" aria-label="Puzzle de años">
                            {["2024", "2025", "2026"].map((year) => (
                              <button
                                type="button"
                                key={year}
                                onClick={() => {
                                  if (puzzleYearOrder.length < 3) {
                                    const next = [...puzzleYearOrder, year];
                                    setPuzzleYearOrder(next);
                                    if (next.join("-") === "2024-2025-2026") setPuzzleStep(2);
                                  }
                                }}
                              >
                                {year}
                              </button>
                            ))}
                          </div>
                          <div className="year-puzzle-result">{puzzleYearOrder.join(" · ") || "Elige el recorrido"}</div>
                          {puzzleYearOrder.length > 0 && (
                            <button type="button" className="puzzle-reset" onClick={() => setPuzzleYearOrder([])}>Reiniciar</button>
                          )}
                        </>
                      )}
                      {puzzleStep === 2 && (
                        <button type="button" className="puzzle-unlock" onClick={() => setHomeUnlocked(true)}>Abrir “Desde casa”</button>
                      )}
                      <button
                        type="button"
                        className="puzzle-skip"
                        onClick={() => { setHomeUnlocked(true); setPuzzleStep(2); }}
                      >
                        Saltar puzzle y entrar
                      </button>
                    </div>
                  ) : (
                    <div className="home-studio">
                      <span className="eyebrow">ÁREA CREATIVA / DESDE CASA</span>
                      <h3>Lo que me forma fuera de la línea</h3>
                      <p className="learning-description">Completa esta galería de recuerdos. Cada respuesta aparece como una pieza de la historia.</p>
                      <div className="home-prompts">
                        {[
                          ["Mascotas", "Quienes han compartido mi casa y cómo han cambiado mi vida."],
                          ["Experiencias", "Momentos cotidianos que me han marcado."],
                          ["Reflexiones", "Ideas que vuelven una y otra vez."],
                          ["Proyectos personales", "Lo que estoy creando sin presión externa."],
                          ["Personas", "Alguien que me haya enseñado algo importante."],
                          ["Películas", "Una película que me quedó en la cabeza."],
                          ["Libros", "Libros, ideas o autores que quiero recordar."],
                        ].map(([label, prompt], index) => (
                          <label className="home-prompt" key={label} style={{ "--prompt-delay": `${index * 45}ms` } as React.CSSProperties}>
                            <span>{String(index + 1).padStart(2, "0")} / {label}</span>
                            <textarea
                              rows={3}
                              placeholder={prompt}
                              value={homeAnswers[label] ?? ""}
                              onChange={(event) => setHomeAnswers((current) => ({ ...current, [label]: event.target.value }))}
                            />
                          </label>
                        ))}
                      </div>
                      <div className="home-progress">
                        <span>{Object.values(homeAnswers).filter((answer) => answer.trim()).length} / 7 piezas</span>
                        <div><i style={{ width: `${(Object.values(homeAnswers).filter((answer) => answer.trim()).length / 7) * 100}%` }} /></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              </div>,
              document.body,
            )}
        </div>
      </section>

      {/* SKILLS */}

      <section className="section section-soft" id="skills">
        <div className="wrap">
          <div className="section-head skills-heading" data-reveal>
            <p className="eyebrow">INTERACTIVE TOOLKIT / SKILLS IN PRACTICE</p>

            <div className="skills-heading-row">
              <h2>
                Tools I use.
                <br />
                <em>Ideas I explore.</em>
              </h2>
              <p className="section-note">
                Choose a focus area to see the tools and ways of working
                I bring to projects.
              </p>
            </div>
          </div>

          <div className="skills-layout skills-explorer" data-reveal="from-right">
            <nav className="skill-tabs" aria-label="Skill categories">
              {skills.map((skill, index) => {
                const SkillIcon = skill.icon;

                return (
                  <button
                    type="button"
                    key={skill.name}
                    onClick={() => setOpenSkill(skill.name)}
                    className={
                      openSkill === skill.name
                        ? "skill-tab selected"
                        : "skill-tab"
                    }
                    aria-pressed={openSkill === skill.name}
                  >
                    <span className="skill-tab-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="skill-tab-copy">
                      <span>{skill.name}</span>
                      <small>{skill.items.length} entries</small>
                    </span>
                    <SkillIcon size={17} aria-hidden="true" />
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                );
              })}
            </nav>

            <div className="skill-detail" aria-live="polite">
              <div className="skill-detail-topline">
                <span>SELECTED FOCUS</span>
                <span>{String(selectedSkillItems.length).padStart(2, "0")} ENTRIES</span>
              </div>

              <div className="skill-detail-title">
                <span className="skill-detail-icon">
                  <SelectedSkillIcon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h3>{selectedSkill?.name ?? openSkill}</h3>
                  <p>{selectedSkill?.summary}</p>
                </div>
              </div>

              <div className="skill-tools">
                {selectedSkillItems.map((item) => {
                  const isLearning = item.endsWith(" · learning");
                  const label = isLearning
                    ? item.replace(" · learning", "")
                    : item;

                  return (
                    <span className="skill-tool" key={item}>
                      <span className="skill-tool-dot" aria-hidden="true" />
                      <span>{label}</span>
                      {isLearning && <small>LEARNING</small>}
                    </span>
                  );
                })}
              </div>

              <div className="skill-detail-foot">
                <span>IN PRACTICE</span>
                <p>
                  A working inventory of tools I use or am actively learning,
                  not a self-assigned proficiency score.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="section wrap contact" id="contact">
        <div className="contact-box" data-reveal="from-right">
          <div>
            <p className="eyebrow">05 / CONTACT</p>

            <h2>
              Let’s build something
              <br />
              <em>meaningful.</em>
            </h2>

            <p>
              Have an idea, a project, or an opportunity?
              I’d be happy to connect, learn, collaborate
              or explore new challenges.
            </p>

            <div className="socials">
              <a href={`mailto:${portfolioLinks.email}`}>
                <Mail size={17} />
                Email
                <ArrowUpRight size={15} />
              </a>

              <a
                href={portfolioLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
                GitHub
                <ArrowUpRight size={15} />
              </a>

              <a
                href={portfolioLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} />
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://wa.me/50361918826"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer wrap" data-reveal>
        <Link href="/" className="brand">
          A<span>.</span> ALVARADO
        </Link>

        <p>Always learning. Always questioning. Always building.</p>

        <a href="#top">BACK TO TOP ↑</a>

        <span>© 2026</span>
      </footer>
    </main>
  );
}

/* CONTACT FORM */

function ContactForm() {
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setState("sending");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Could not send message.");
      }

      setState("success");
      setMessage(json.message);
      form.reset();
    } catch (err) {
      setState("error");

      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Name

        <input
          name="name"
          placeholder="Your name"
          required
          minLength={2}
          maxLength={80}
        />
      </label>

      <label>
        Email

        <input
          name="email"
          type="email"
          placeholder="you@email.com"
          required
          maxLength={254}
        />
      </label>

      <label>
        Message

        <textarea
          name="message"
          placeholder="Tell me what’s on your mind…"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
        />
      </label>

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <button
        className="btn-primary form-submit"
        disabled={state === "sending"}
      >
        {state === "sending" ? "Sending…" : "Send message"}
        <ArrowUpRight size={16} />
      </button>

      {message && (
        <p className={`form-feedback ${state}`}>
          {message}
        </p>
      )}

      <small>
        All fields are required. Your message is validated by the server.
      </small>
    </form>
  );
}