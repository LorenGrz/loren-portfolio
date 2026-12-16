import Image from "next/image";
import { CVDownloadModal } from "@/components/cv-download-modal";
import { SiteHeader } from "@/components/site-header";
import { ProjectsSection } from "@/components/projects-section";
import { HeroGraph } from "@/components/hero-graph";
import { ScrollGraph } from "@/components/scroll-graph";
import { HeroTerminal } from "@/components/hero-terminal";
import { ExperienceTimeline, type ExperienceItem } from "@/components/experience-timeline";
import { Reveal } from "@/components/motion/reveal";
import { contactLinks } from "@/lib/contact-links";

const skills = [
  {
    title: "Frontend",
    icon: "terminal",
    items: ["React/Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    learning: false,
  },
  {
    title: "Backend",
    icon: "dns",
    items: ["Node.js", "Next.js", "Kotlin", "Spring Boot", "FastAPI", "REST APIs", "GraphQL"],
    learning: false,
  },
  {
    title: "Datos e Infra",
    icon: "storage",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS", "GCP"],
    learning: false,
  },
  {
    title: "Herramientas",
    icon: "settings",
    items: ["Git", "GitHub", "pnpm", "ESLint", "SQL", "Linux"],
    learning: false,
  },
  {
    title: "Datos & ML",
    icon: "query_stats",
    items: ["Python", "pandas", "scikit-learn", "Análisis de datos", "Redes neuronales"],
    learning: false,
  },
  {
    title: "IA y Agentes",
    icon: "smart_toy",
    items: [
      "LLMs",
      "RAG",
      "MCP",
      "Agentes y subagentes",
      "Spec-Driven Development",
      "Amazon Bedrock",
      "Strands Agents",
      "Claude Code",
    ],
    learning: false,
  },
  {
    title: "Aprendiendo",
    icon: "auto_stories",
    items: ["Node.js/NestJS", "WebSockets", "Next.js", "React Native"],
    learning: true,
  },
];

// Real logos (CC0, fetched with taste-skill's icons.mjs into public/icons; credits in
// public/icons/icons-credits.json). Items without a logo (concepts, not products) show as text.
// "ink": a black mark, inverted on the dark ground; "tone": a dark mark with brand colour, inverted keeping the hue.
const skillIcons: Record<string, { file: string; filter?: "ink" | "tone" }> = {
  "React/Next.js": { file: "react" },
  TypeScript: { file: "typescript" },
  "Tailwind CSS": { file: "tailwindcss" },
  "HTML/CSS": { file: "html-5" },
  "Node.js": { file: "nodejs" },
  "Next.js": { file: "nextjs", filter: "ink" },
  Kotlin: { file: "kotlin" },
  "Spring Boot": { file: "spring" },
  FastAPI: { file: "fastapi" },
  GraphQL: { file: "graphql" },
  PostgreSQL: { file: "postgres" },
  MySQL: { file: "mysql", filter: "tone" },
  MongoDB: { file: "mongodb" },
  Redis: { file: "redis" },
  Docker: { file: "docker" },
  Kubernetes: { file: "kubernetes" },
  AWS: { file: "aws", filter: "tone" },
  GCP: { file: "google-cloud" },
  Git: { file: "git-icon" },
  GitHub: { file: "github", filter: "ink" },
  pnpm: { file: "pnpm", filter: "tone" },
  ESLint: { file: "eslint" },
  Linux: { file: "linux-tux" },
  Python: { file: "python" },
  pandas: { file: "pandas-icon", filter: "tone" },
  "scikit-learn": { file: "scikitlearn" },
  MCP: { file: "mcp", filter: "ink" },
  "Claude Code": { file: "claude-code" },
  "Node.js/NestJS": { file: "nestjs" },
  WebSockets: { file: "websocket", filter: "ink" },
  "React Native": { file: "react" },
};

const experience: readonly ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Reino Homecenter",
    period: "Nov 2026 - Presente",
    current: true,
    description:
      "Desarrollo aplicaciones full-stack para Reino Homecenter, trabajando en equipo y de forma presencial.",
  },
  {
    role: "Instructor Universitario",
    company: "UNSAM",
    period: "Ene 2026 - Presente",
    current: true,
    description:
      "Acompaño a equipos de alumnos avanzados de Algoritmos 3 y PHM a construir aplicaciones completas con buenas prácticas: los ayudo a elegir la base de datos adecuada para su problema y a justificarla, y a que sus proyectos queden desacoplados y mantenibles, listos para crecer. Traduzco conceptos técnicos complejos en explicaciones simples.",
  },
  {
    role: "Software Developer",
    company: "Freelance",
    period: "Ene 2025 - Presente",
    current: true,
    description:
      "Entrego aplicaciones a medida para clientes donde la IA es parte del proceso y no un agregado: automatiza tareas repetitivas y simplifica el trabajo del usuario, con soluciones seguras y costos de infraestructura acotados. En paralelo llevo mis propios productos de la idea al uso real: OpenRuleta se usó en vivo en eventos con cientos de personas.",
  },
  {
    role: "Especialista Administrativo",
    company: "FABRIC SRL",
    period: "Ene 2025 - Dic 2025",
    current: false,
    description:
      "Facturación, pagos, impuestos, sueldos y control de stock. Armé reportes operativos con consultas SQL directas sobre la base de producción, para tener la información del negocio a mano al tomar decisiones, y gestioné la contabilidad diaria con Xubio cuidando la exactitud de los datos.",
  },
  {
    role: "Servicio de Atención al Cliente",
    company: "Banco Nación",
    period: "Ene 2024 - Ene 2025",
    current: false,
    description:
      "Resolví consultas de alto volumen por canales remotos, explicando procesos bancarios a personas no técnicas y manejando información sensible de clientes con procedimientos de seguridad estrictos.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="relative pt-16">
        <ScrollGraph />
        <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden" id="inicio">
          <HeroGraph />

          <div className="relative mx-auto grid w-full max-w-container gap-10 px-page py-section lg:grid-cols-[1fr_460px] lg:items-center">
            <div className="hero-intro max-w-3xl">
              <h1
                className="text-5xl font-bold leading-[0.95] tracking-tight text-on-surface sm:text-6xl lg:text-7xl"
                style={{ fontVariationSettings: "'wdth' 120" }}
              >
                <span className="hero-line">
                  <span>Lorenzo</span>
                </span>
                <span className="hero-line">
                  <span>Graizzaro</span>
                </span>
              </h1>
              <p className="mt-5 text-xl font-medium text-on-surface sm:text-2xl">Software developer y AI Engineer</p>
              <p className="mt-3 max-w-xl text-lg leading-7 text-on-surface-variant">
                Construyo productos con IA integrada que resuelven problemas concretos, del primer boceto al uso real.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a className="button-primary" href="#projects">
                  Ver proyectos
                  <span aria-hidden className="button-arrow material-symbols-outlined text-xl leading-none">
                    arrow_downward
                  </span>
                </a>
                <a className="button-secondary" href="#contact">
                  Contacto
                </a>
                <CVDownloadModal variant="hero" />
              </div>
            </div>

            <div className="hero-aside hidden lg:block">
              <HeroTerminal />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-section" id="about">
          <Reveal className="mx-auto grid max-w-container gap-10 px-page lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <h2 className="section-title">Sobre mí</h2>
              <div className="mt-6 space-y-4 text-base leading-7 text-on-surface-variant">
                <p>
                  Soy un apasionado de la tecnología y la vuelco en productos con IA integrada. Me enfoco en el
                  problema antes que en la herramienta: filtrar lo urgente entre cientos de notificaciones, convertir
                  apuntes en práctica de estudio o detectar fraude con menos falsas alarmas.
                </p>
                <p>
                  Como instructor universitario en UNSAM acompaño a equipos de alumnos en sus decisiones de arquitectura, y
                  participo en la comunidad tech en eventos como KCD, Ekoparty, Nerdearla, Data Saturday LATAM y muchos
                  otros más.
                </p>
                <p>
                  Fuera del código juego al básquet y a los videojuegos. Del básquet me llevo el juego en equipo; de los
                  videojuegos, la curiosidad por entender cómo está hecho lo que uso.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-outline-variant bg-surface p-5">
                <h3 className="text-base font-semibold">Educación</h3>
                <div className="mt-3 space-y-4">
                  <div>
                    <p className="text-on-surface-variant">Tecnicatura en Programación Informática</p>
                    <p className="mt-0.5 font-semibold">Universidad Nacional de San Martín</p>
                    <p className="mt-0.5 text-sm text-on-surface-variant">Buenos Aires, Jul 2026</p>
                  </div>
                  <div className="border-t border-outline-variant pt-4">
                    <p className="text-on-surface-variant">
                      Licenciatura en Desarrollo de Software <span className="text-primary">(en curso)</span>
                    </p>
                    <p className="mt-0.5 font-semibold">Universidad Nacional de San Martín</p>
                    <p className="mt-0.5 text-sm text-on-surface-variant">Buenos Aires</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
              <div className="relative w-64 sm:w-full sm:max-w-xs">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-outline">
                  <Image
                    alt="Lorenzo Graizzaro"
                    className="zoom-img object-cover"
                    fill
                    sizes="(min-width: 640px) 320px, 256px"
                    src="/me.jpg"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-container px-page py-section" id="skills">
          <Reveal>
            <h2 className="section-title">Habilidades</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {skills.map((group) => (
                <article
                  className={`card-outline rounded-xl p-5 ${group.learning ? "border-dashed border-primary/40 sm:col-span-2 lg:col-span-3" : ""}`}
                  key={group.title}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[22px] text-primary">{group.icon}</span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const icon = skillIcons[item];
                      return (
                        <li className="skill-tile" data-learning={group.learning} key={item}>
                          {icon && (
                            // eslint-disable-next-line @next/next/no-img-element -- static export, unoptimized SVG
                            <img
                              alt=""
                              className="skill-icon"
                              data-filter={icon.filter}
                              height={20}
                              loading="lazy"
                              src={`/icons/${icon.file}.svg`}
                              width={20}
                            />
                          )}
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <ProjectsSection />

        <section className="mx-auto max-w-container px-page py-section" id="experience">
          <Reveal>
            <h2 className="section-title">Experiencia</h2>
          </Reveal>
          <ExperienceTimeline items={experience} />
        </section>

        <section className="bg-surface-container-low py-section" id="contact">
          <Reveal className="mx-auto max-w-container px-page">
            <h2 className="section-title">Contacto</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-on-surface-variant">
              Estoy disponible para entrevistas técnicas y conversaciones sobre aplicaciones web prácticas.
            </p>
            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3 max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
              {contactLinks.map((link) => (
                <a
                  className="contact-link"
                  href={link.href}
                  key={link.label}
                  {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="material-symbols-outlined">{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface py-8">
        <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-page">
          <p className="font-semibold">Lorenzo Graizzaro</p>
          <a
            className="link-arrow text-on-surface-variant transition-colors hover:text-primary"
            href="https://github.com/LorenGrz/lorengrz.github.io"
            rel="noreferrer"
            target="_blank"
          >
            <span className="link-draw">Código del sitio en GitHub</span>
          </a>
        </div>
      </footer>
    </>
  );
}
