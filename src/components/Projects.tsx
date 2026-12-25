
import { useState } from "react";
import { ArrowUpRight, Code2, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";

const Projects = () => {
  const projects = [
    {
      title: "AI SEO Dashboard",
      description: "A full-stack AI marketing companion built with Next.js, React, and Tailwind CSS. Integrates the Google Gemini API to dynamically generate structured SEO metadata and targeted promotional copy from user inputs, with optimized API routes, client-side validation, and structured JSON parsing for clean UI rendering.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      technologies: ["Next.js", "React", "Tailwind CSS", "Gemini API", "Node.js"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Luxury Fragrance E-Commerce Platform",
      description: "Full-stack MERN e-commerce platform with a seamless, dynamic UX. Implemented global state management for real-time cart updates and persistent user sessions, with secure REST APIs and a responsive product catalog.",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=300&fit=crop",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Student Performance Analysis System",
      description: "End-to-end analytics solution using SQL and Power BI. Built advanced SQL queries for data extraction and cleaning, paired with Power BI DAX formulas to surface real-time performance percentages and grade distributions.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      technologies: ["SQL", "Power BI", "DAX", "Data Analytics", "Excel"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Mewar University Result Management System",
      description: "A responsive web application for managing university results, providing an efficient interface for students and administrators to access and manage academic records.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&h=300&fit=crop",
      technologies: ["Python", "HTML5", "CSS3", "SQL", "Web Development"],
      liveUrl: "http://65.108.229.11:5000/",
      githubUrl: "#"
    }
  ];

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          comment="selected work"
          title="Featured"
          highlight="Projects"
          subtitle="A showcase of my work in web development, cybersecurity, and programming"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

const isRealLink = (url: string) => Boolean(url) && url !== "#";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [imgFailed, setImgFailed] = useState(false);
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
        {imgFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 via-secondary to-accent/20">
            <Code2 className="text-primary" size={44} aria-hidden="true" />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 text-2xl font-semibold text-foreground">{project.title}</h3>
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
              Live Demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex h-11 items-center rounded-[var(--radius)] border border-dashed border-border px-5 font-mono text-xs text-muted-foreground">
              Live demo coming soon
            </span>
          )}
          {isRealLink(project.githubUrl) && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost h-11 px-5">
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
