
import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  FileSpreadsheet,
  Github,
  Globe2,
  GraduationCap,
  PenLine,
  Ship,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const GITHUB = "https://github.com/Mug212";

const Projects = () => {
  const projects: Project[] = [
    {
      title: "AI JobShield",
      tag: "AI · Fraud detection",
      description: "Checks job posts for scam signs, marks the evidence inside the text and links posts that reuse the same phone, email, website or payment ID. Combines 12 rules, a text model and a fraud-network graph into one explained risk score, plus company checks, resume matching and interview practice.",
      technologies: ["React", "TypeScript", "FastAPI", "scikit-learn", "NetworkX", "SQLAlchemy"],
      liveUrl: "https://ai-jobshield-kzuo.onrender.com",
      githubUrl: `${GITHUB}/AI-JobShield`,
      icon: ShieldCheck,
    },
    {
      title: "FlashPass Reservation Engine",
      tag: "Backend · High concurrency",
      description: "A ticket reservation engine built for flash sales. Atomic Redis Lua locks stop overselling, idempotency keys stop double charges, and a sweeper worker returns expired holds to stock. In a 100-request burst for 10 tickets it sold exactly 10, with 0% over-allocation.",
      technologies: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "Prisma", "Express"],
      liveUrl: "",
      githubUrl: `${GITHUB}/flashpass-engine`,
      icon: Ticket,
    },
    {
      title: "Global Event Radar",
      tag: "Real-time · 3D globe",
      description: "A live 3D globe showing earthquakes, wildfires, storms, flights, satellites, ships and breaking news in one place, with an AI brief for any region you click. Pulls from USGS, NASA EONET, OpenSky, CelesTrak and GDELT over WebSockets.",
      technologies: ["CesiumJS", "Node.js", "Express", "WebSockets", "satellite.js", "Claude API"],
      liveUrl: "https://mug212.github.io/Portfolio/demos/event-radar/",
      githubUrl: `${GITHUB}/event-radar`,
      icon: Globe2,
    },
    {
      title: "Al Fatima Online Quran Academy",
      tag: "Full-stack · LMS",
      description: "A full learning platform for an online Quran academy with admin, teacher, student and parent dashboards. Handles batches, attendance, Hifz progress, recorded homework with teacher feedback, quizzes, automatic monthly fees with Razorpay, email receipts and push notifications in English, Urdu and Hindi.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "Razorpay"],
      liveUrl: "https://al-fatima-academy.onrender.com",
      githubUrl: `${GITHUB}/Al-Fatima-Online-Quran-Academy`,
      icon: GraduationCap,
    },
    {
      title: "Writify",
      tag: "Full-stack · AI writing",
      description: "A writing assistant that summarizes text, helps draft documents and saves them to your account. Credit-based AI actions that never charge for failed requests, private documents per user, and CI on every push.",
      image: "projects/writify.png",
      technologies: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB", "OpenAI API"],
      liveUrl: "",
      githubUrl: `${GITHUB}/Writify`,
      icon: PenLine,
    },
    {
      title: "Muhasabah",
      tag: "Mobile · Offline-first",
      description: "A private, offline-first mobile app for daily spiritual self-accountability. Tracks prayers, adhkar and Quran reading, shows prayer times by location with reminders, and builds day to year reports exported as PDF. PIN or fingerprint lock, no account, 7 languages.",
      technologies: ["React Native", "Expo", "TypeScript", "SQLite", "Zustand"],
      liveUrl: "https://expo.dev/artifacts/eas/GSqnuTqfPlKttVilJPMKrwv8pw4EQh6jOQI6L4flytg.apk",
      liveLabel: "Download APK",
      githubUrl: `${GITHUB}/Muhasabah`,
      icon: Smartphone,
    },
    {
      title: "Hormuz Tracker",
      tag: "Real-time · Dashboard",
      description: "A live dashboard for shipping traffic through the Strait of Hormuz: 150 tankers, container ships and LNG carriers moving along the real shipping lanes, with oil and shipping stock prices and the latest news beside the map.",
      technologies: ["React", "Vite", "Leaflet", "Node.js", "WebSockets", "Finnhub"],
      liveUrl: "https://mug212.github.io/Portfolio/demos/hormuz-tracker/",
      githubUrl: `${GITHUB}/hormuz-tracker`,
      icon: Ship,
    },
    {
      title: "AI SEO Dashboard",
      tag: "AI · Marketing",
      description: "A full-stack AI marketing companion built with Next.js, React, and Tailwind CSS. Integrates the Google Gemini API to dynamically generate structured SEO metadata and targeted promotional copy from user inputs, with optimized API routes, client-side validation, and structured JSON parsing for clean UI rendering.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      technologies: ["Next.js", "React", "Tailwind CSS", "Gemini API", "Node.js"],
      liveUrl: "",
      githubUrl: "",
      icon: Sparkles,
    },
    {
      title: "Luxury Fragrance E-Commerce Platform",
      tag: "Full-stack · E-commerce",
      description: "Full-stack MERN e-commerce platform with a seamless, dynamic UX. Implemented global state management for real-time cart updates and persistent user sessions, with secure REST APIs and a responsive product catalog.",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=300&fit=crop",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      liveUrl: "",
      githubUrl: "",
      icon: ShoppingBag,
    },
    {
      title: "Student Performance Analysis System",
      tag: "Data · Analytics",
      description: "End-to-end analytics solution using SQL and Power BI. Built advanced SQL queries for data extraction and cleaning, paired with Power BI DAX formulas to surface real-time performance percentages and grade distributions.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      technologies: ["SQL", "Power BI", "DAX", "Data Analytics", "Excel"],
      liveUrl: "",
      githubUrl: "",
      icon: BarChart3,
    },
    {
      title: "Mewar University Result Management System",
      tag: "Web app · Education",
      description: "A responsive web application for managing university results, providing an efficient interface for students and administrators to access and manage academic records.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&h=300&fit=crop",
      technologies: ["Python", "HTML5", "CSS3", "SQL", "Web Development"],
      liveUrl: "http://65.108.229.11:5000/",
      githubUrl: "",
      icon: FileSpreadsheet,
    }
  ];

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          comment="selected work"
          title="Featured"
          highlight="Projects"
          subtitle="Full-stack apps, AI tools, real-time dashboards and mobile apps I have built"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center" data-reveal>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 px-6">
            <Github size={18} aria-hidden="true" />
            More on GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

type Project = {
  title: string;
  tag: string;
  description: string;
  image?: string;
  technologies: string[];
  liveUrl: string;
  liveLabel?: string;
  githubUrl: string;
  icon: LucideIcon;
};

const resolveImage = (src: string) =>
  /^https?:\/\//.test(src) ? src : `${import.meta.env.BASE_URL}${src}`;

const isRealLink = (url: string) => Boolean(url) && url !== "#";


const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = project.icon;
  const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <article
      data-reveal
      style={{ transitionDelay: `${(index % 2) * 0.12}s` }}
      className="panel group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_24px_60px_-30px_hsl(var(--primary)/0.6)]"
    >
      {/* window bar */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">~/projects/{slug}</span>
      </div>

      <div className="relative aspect-[16/8] overflow-hidden bg-secondary">
        {!project.image || imgFailed ? (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-primary/25 via-secondary to-accent/20">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(hsl(var(--primary) / 0.35) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden="true"
            />
            <Icon className="relative text-primary transition-transform duration-500 group-hover:scale-110" size={52} aria-hidden="true" />
            <span className="relative px-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{project.technologies.slice(0, 3).join(" · ")}</span>
          </div>
        ) : (
          <img
            src={resolveImage(project.image)}
            alt={project.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">{project.tag}</span>
        <h3 className="mb-3 text-2xl font-normal text-foreground">{project.title}</h3>
        <p className="mb-5 leading-relaxed text-muted-foreground">{project.description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3">
          {isRealLink(project.liveUrl) ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary h-11 px-5">
              {project.liveLabel ?? "Live Demo"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            !isRealLink(project.githubUrl) && (
              <span className="inline-flex h-11 items-center rounded-[var(--radius)] border border-dashed border-border px-5 font-mono text-xs text-muted-foreground">
                Live demo coming soon
              </span>
            )
          )}
          {isRealLink(project.githubUrl) && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${isRealLink(project.liveUrl) ? "btn-ghost" : "btn-primary"} h-11 px-5`}
            >
              <Github size={16} aria-hidden="true" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Projects;
