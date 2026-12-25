
import { Code, Database, Globe, Server } from "lucide-react";
import SectionHeading from "./SectionHeading";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React.js, Next.js, JavaScript, HTML5, CSS3, Tailwind CSS"
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Node.js, Express.js, REST APIs, Python, Gemini API"
    },
    {
      icon: Database,
      title: "Databases & Data",
      description: "MongoDB, SQL, MySQL, Power BI, DBMS fundamentals"
    },
    {
      icon: Globe,
      title: "Tools & Practices",
      description: "Git, GitHub, OOP, Computer Networks, Software Engineering"
    }
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading comment="about me" title="About" highlight="Me" />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6" data-reveal>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              I'm Mohammad Umair Ganie, a Full Stack Developer and Computer Science Engineering student
              at Mewar University (B.Tech, CGPA 7.5). I build responsive web applications, RESTful systems,
              and data-driven solutions end-to-end.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              During my Full Stack Developer internship at NIT Srinagar, I cut page load times by 35%
              with React lazy loading, code-splitting, and MongoDB/SQL indexing, and improved user
              retention by 15% with a seamless React/Next.js UI backed by Redux state management.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              I enjoy turning ideas into production-ready products — from AI-powered SEO dashboards
              built on the Gemini API to full-stack e-commerce platforms on the MERN stack.
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4">
              <span className="chip">React.js</span>
              <span className="chip">Node.js</span>
              <span className="chip">Express.js</span>
              <span className="chip">MongoDB</span>
              <span className="chip">Python</span>
              <span className="chip">SQL</span>
              <span className="chip">Tailwind CSS</span>
              <span className="chip">Power BI</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2" data-reveal>
            {highlights.map((item, index) => (
              <div 
                key={index}
                className="panel group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius)] bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
