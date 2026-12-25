import { ArrowUpRight, Download, Eye, FolderGit2, Github, Linkedin, Mail } from "lucide-react";
import SelectBox from "./SelectBox";

const RESUME_URL = `${import.meta.env.BASE_URL}Mohammad_Umair_Ganie_Resume.pdf`;
const RESUME_PREVIEW_URL = `${import.meta.env.BASE_URL}resume.html`;

/** A small editor window that introduces Mohammad as a typed object. */
const CodeCard = () => (
  <div
    className="panel h-full w-full overflow-hidden text-left shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.45)]"
  >
    <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
      <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
      <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
      <span className="ml-3 font-mono text-xs text-muted-foreground">developer.ts</span>
    </div>
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
      <code>
        <span className="text-tok-com">{"// hello, world"}</span>
        {"\n"}
        <span className="text-tok-kw">const</span> <span className="text-tok-fn">developer</span>
        <span className="text-muted-foreground"> = {"{"}</span>
        {"\n  "}
        <span className="text-tok-key">name</span>
        <span className="text-muted-foreground">: </span>
        <span className="text-tok-str">"Mohammad Umair Ganie"</span>
        <span className="text-muted-foreground">,</span>
        {"\n  "}
        <span className="text-tok-key">role</span>
        <span className="text-muted-foreground">: </span>
        <span className="text-tok-str">"Full Stack Developer"</span>
        <span className="text-muted-foreground">,</span>
        {"\n  "}
        <span className="text-tok-key">stack</span>
        <span className="text-muted-foreground">: [</span>
        <span className="text-tok-str">"React"</span>
        <span className="text-muted-foreground">, </span>
        <span className="text-tok-str">"Node"</span>
        <span className="text-muted-foreground">, </span>
        <span className="text-tok-str">"Express"</span>
        <span className="text-muted-foreground">, </span>
        <span className="text-tok-str">"MongoDB"</span>
        <span className="text-muted-foreground">],</span>
        {"\n  "}
        <span className="text-tok-key">alsoSpeaks</span>
        <span className="text-muted-foreground">: [</span>
        <span className="text-tok-str">"Python"</span>
        <span className="text-muted-foreground">, </span>
        <span className="text-tok-str">"SQL"</span>
        <span className="text-muted-foreground">],</span>
        {"\n  "}
        <span className="text-tok-key">education</span>
        <span className="text-muted-foreground">: </span>
        <span className="text-tok-str">"B.Tech CSE, Mewar University"</span>
        <span className="text-muted-foreground">,</span>
        {"\n  "}
        <span className="text-tok-key">location</span>
        <span className="text-muted-foreground">: </span>
        <span className="text-tok-str">"Baramulla, J&amp;K"</span>
        <span className="text-muted-foreground">,</span>
        {"\n"}
        <span className="text-muted-foreground">{"};"}</span>
        {"\n\n"}
        <span className="text-tok-fn">developer</span>
        <span className="text-muted-foreground">.</span>
        <span className="text-tok-fn">build</span>
        <span className="text-muted-foreground">(</span>
        <span className="text-tok-str">"something great"</span>
        <span className="text-muted-foreground">);</span>
        <span className="caret" aria-hidden="true" />
      </code>
    </pre>
  </div>
);

const Hero = () => {
  const downloadResume = () => {
    const a = document.createElement('a');
    a.href = RESUME_URL;
    a.download = 'Mohammad_Umair_Ganie_Resume.pdf';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const socials = [
    { href: "https://github.com/Mug212", label: "GitHub", Icon: Github },
    { href: "https://www.linkedin.com/in/mohammad-umair-194364196", label: "LinkedIn", Icon: Linkedin },
    { href: "mailto:my953547@gmail.com", label: "Email", Icon: Mail },
  ];

  // Figures taken from the About section of this site.
  const stats = [
    { value: "35%", label: "Faster page loads", note: "React lazy loading, code-splitting and DB indexing at NIT Srinagar" },
    { value: "15%", label: "Better user retention", note: "From a smoother React/Next.js UI with Redux" },
    { value: "7.5", label: "CGPA", note: "B.Tech in Computer Science Engineering, Mewar University" },
  ];

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" aria-hidden="true" />
            <span className="text-primary">~/portfolio</span>
            <span aria-hidden="true">$</span> whoami
          </p>
          <h1 className="mb-6 text-[2.5rem] font-light leading-[1.08] text-foreground sm:text-6xl lg:text-7xl">
            Hi, I'm{" "}
            <SelectBox className="mt-2 px-2 sm:px-3">
              <span className="text-gradient">Mohammad Umair Ganie</span>
            </SelectBox>
          </h1>
          <h2 className="mb-7 font-mono text-lg font-medium text-muted-foreground md:text-2xl">
            <span className="text-primary" aria-hidden="true">&gt; </span>
            <span className="caret">Full Stack Developer</span>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Computer Science Engineering student with hands-on experience building responsive web
            applications, RESTful systems, and data-driven solutions. Proficient in Python, JavaScript,
            React.js, Node.js, Express.js, SQL, and MongoDB.
          </p>

          <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              <FolderGit2 size={18} aria-hidden="true" />
              View My Projects
            </a>
            <button type="button" className="btn-ghost w-full sm:w-auto" onClick={downloadResume}>
              <Download size={18} aria-hidden="true" />
              Download Resume
            </button>
            <a href={RESUME_PREVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full sm:w-auto">
              <Eye size={18} aria-hidden="true" />
              Preview Resume
            </a>
          </div>

          <div className="flex justify-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* bento: code window beside key numbers */}
        <div className="mx-auto mt-20 grid max-w-6xl gap-4 rounded-[calc(var(--radius)+10px)] border border-border bg-card/40 p-3 backdrop-blur-sm sm:p-4 lg:grid-cols-[1.15fr_1fr]" data-reveal>
          <CodeCard />
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.label} className="panel flex flex-col justify-between gap-6 p-5">
                <div>
                  <p className="font-display text-5xl font-light text-primary">{s.value}</p>
                  <p className="mt-1 text-base font-medium text-foreground">{s.label}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.note}</p>
              </div>
            ))}
            <a
              href="#contact"
              className="panel group flex flex-col justify-between gap-6 border-primary/40 bg-primary/10 p-5 transition-colors hover:bg-primary/20"
            >
              <p className="font-display text-2xl font-normal uppercase leading-tight text-foreground">
                Let's build something together
              </p>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary text-primary transition-all group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
