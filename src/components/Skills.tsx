
import { Code, Server, Database } from "lucide-react";
import SectionHeading from "./SectionHeading";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code,
      skills: [
        { name: "React.js", level: 88 },
        { name: "JavaScript", level: 85 },
        { name: "HTML5", level: 92 },
        { name: "CSS3", level: 90 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Next.js", level: 80 }
      ]
    },
    {
      title: "Backend & Data",
      icon: Server,
      skills: [
        { name: "Node.js", level: 82 },
        { name: "Express.js", level: 80 },
        { name: "Python", level: 88 },
        { name: "MongoDB", level: 82 },
        { name: "SQL / MySQL", level: 85 },
        { name: "Gemini API", level: 78 }
      ]
    },
    {
      title: "Tools & Foundations",
      icon: Database,
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Power BI", level: 78 },
        { name: "Excel", level: 80 },
        { name: "OOP", level: 85 },
        { name: "DBMS", level: 85 },
        { name: "Computer Networks", level: 78 }
      ]
    }
  ];

  return (
    <section id="skills" className="relative border-y border-border bg-secondary/30 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          comment="what I work with"
          title="Technical"
          highlight="Skills"
          subtitle="Comprehensive skill set across programming, cybersecurity, and professional development"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              data-reveal
              className="panel overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
              style={{ transitionDelay: `${categoryIndex * 0.12}s` }}
            >
              <div className="flex items-center gap-3 border-b border-border bg-secondary/50 px-6 py-4">
                <category.icon className="text-primary" size={20} aria-hidden="true" />
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-4 p-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-foreground">{skill.name}</span>
                      <span className="font-mono text-xs text-primary">{skill.level}%</span>
                    </div>
                    <div
                      className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out [[data-theme=terminal]_&]:bg-primary"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
