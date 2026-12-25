import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled || isOpen ? "border-b border-border bg-background/85 shadow-lg backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          <a href="#home" className="group flex items-baseline gap-1 font-mono text-base font-medium text-foreground sm:text-lg">
            <span className="text-primary" aria-hidden="true">~/</span>
            <span className="hidden sm:inline">
              Mohammad <span className="text-primary">Umair Ganie</span>
            </span>
            <span className="sm:hidden" aria-label="Mohammad Umair Ganie">
              mohammad<span className="text-primary">-umair</span>
            </span>
            <span className="caret hidden text-primary sm:inline" aria-hidden="true" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 rounded-full border border-border bg-card/70 px-2 py-1 backdrop-blur-md md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative rounded-full px-3 py-2 font-mono text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                <span className="text-primary/60 transition-colors group-hover:text-primary" aria-hidden="true">.</span>
                {link.name.toLowerCase()}
                <span className="absolute -bottom-0.5 left-3 right-3 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] text-muted-foreground hover:text-foreground md:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="pb-3 md:hidden">
            <div className="space-y-1 border-t border-border pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block rounded-[var(--radius)] px-3 py-3 font-mono text-sm text-muted-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-primary" aria-hidden="true">&gt; </span>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
