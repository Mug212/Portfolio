const STACK = [
  "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "JavaScript",
  "Python", "SQL", "Tailwind CSS", "Gemini API", "Power BI", "Git & GitHub",
];

/** Endless strip of the tools Mohammad works with. */
const TechMarquee = () => (
  <section aria-label="Tech stack" className="border-y border-border bg-card/40 py-6 backdrop-blur-sm">
    <div className="marquee overflow-hidden">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {STACK.map((t) => (
              <li key={t} className="flex items-center gap-8 px-4 font-display text-2xl font-semibold text-muted-foreground md:text-3xl">
                <span className="whitespace-nowrap transition-colors hover:text-foreground">{t}</span>
                <span className="text-primary" aria-hidden="true">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default TechMarquee;
