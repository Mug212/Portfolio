import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import SectionHeading from "./SectionHeading";
import SelectBox from "./SelectBox";

const fieldClass =
  "h-12 border-input bg-background/60 font-mono text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-primary";

const Contact = () => {
  const details = [
    { icon: Mail, label: "Email", value: "my953547@gmail.com", href: "mailto:my953547@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 9682316060", href: "tel:+919682316060" },
    { icon: MapPin, label: "Location", value: "Binner Baramulla, Jammu and Kashmir" },
  ];

  return (
    <section id="contact" className="relative border-t border-border bg-secondary/30 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          comment="say hello"
          title="Get In"
          highlight="Touch"
          subtitle="I'm always open to discussing new opportunities and interesting projects"
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-8" data-reveal>
            <div>
              <h3 className="mb-4 text-3xl font-semibold text-foreground">Let's work together</h3>
              <p className="leading-relaxed text-muted-foreground">
                As a fresh Computer Science graduate, I'm eager to contribute to meaningful projects 
                and grow professionally. Whether you're looking for a dedicated developer or need help 
                with cybersecurity solutions, I'd love to hear from you!
              </p>
            </div>

            <div className="space-y-4">
              {details.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius)] bg-primary/10 text-primary">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</h4>
                      <p className="break-words text-foreground">{value}</p>
                    </div>
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    className="panel flex items-center gap-4 p-4 transition-colors hover:border-primary/50"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={label} className="panel flex items-center gap-4 p-4">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel p-6 sm:p-8" data-reveal style={{ transitionDelay: "0.12s" }}>
            <p className="mb-6 font-mono text-sm text-tok-com">
              <span aria-hidden="true">// </span>drop a message
            </p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input id="c-name" type="text" placeholder="Your Name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input id="c-email" type="email" placeholder="your.email@example.com" className={fieldClass} />
                </div>
              </div>
              
              <div>
                <label htmlFor="c-subject" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Subject</label>
                <Input id="c-subject" type="text" placeholder="Project Discussion" className={fieldClass} />
              </div>
              
              <div>
                <label htmlFor="c-message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <Textarea 
                  id="c-message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  className={`${fieldClass} h-auto resize-none`}
                />
              </div>
              
              <button type="submit" className="btn-primary w-full">
                <Send size={16} aria-hidden="true" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* closing call to action */}
      <div className="mt-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8" data-reveal>
          <p className="mb-6 font-mono text-sm text-muted-foreground">
            <span className="text-primary">$</span> git commit -m "let's build something"
          </p>
          <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.08] text-foreground md:text-6xl">
            Have an idea? Let's turn it into{" "}
            <SelectBox className="px-2">
              <span className="text-gradient">production</span>
            </SelectBox>
          </h2>
          <a href="mailto:my953547@gmail.com" className="btn-primary mt-10">
            Start a conversation
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="border-t border-border py-8 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mohammad Umair Ganie. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
