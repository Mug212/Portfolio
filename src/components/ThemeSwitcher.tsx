import { Flame, Moon, Sun, Terminal } from "lucide-react";
import { THEMES, useTheme, type Theme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const ICONS: Record<Theme, typeof Moon> = { ember: Flame, midnight: Moon, daylight: Sun, terminal: Terminal };

const ThemeSwitcher = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme();

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(i + (e.key === "ArrowRight" ? 1 : THEMES.length - 1)) % THEMES.length];
    setTheme(next.id);
    (e.currentTarget.querySelector(`[data-theme-option="${next.id}"]`) as HTMLButtonElement | null)?.focus();
  };

  const current = THEMES.findIndex((t) => t.id === theme);
  const next = THEMES[(current + 1) % THEMES.length];
  const CurrentIcon = ICONS[theme];

  return (
    <>
    {/* phones: one button that steps through the themes */}
    <button
      type="button"
      onClick={() => setTheme(next.id)}
      aria-label={`Theme: ${THEMES[current]?.label}. Switch to ${next.label}`}
      className={cn(
        "flex h-11 items-center gap-2 rounded-[var(--radius)] border border-border bg-card/70 px-3 font-mono text-xs text-foreground sm:hidden",
        className,
      )}
    >
      <CurrentIcon size={16} className="text-primary" aria-hidden="true" />
      {THEMES[current]?.label}
    </button>
    <div
      role="radiogroup"
      aria-label="Colour theme"
      onKeyDown={onKeyDown}
      className={cn(
        "hidden items-center gap-1 rounded-[calc(var(--radius)+4px)] sm:inline-flex border border-border bg-card/70 p-1 backdrop-blur-sm",
        className,
      )}
    >
      {THEMES.map((t) => {
        const Icon = ICONS[t.id];
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.hint}
            title={t.label}
            tabIndex={active ? 0 : -1}
            data-theme-option={t.id}
            onClick={() => setTheme(t.id)}
            className={cn(
              "flex h-9 items-center gap-1.5 rounded-[var(--radius)] px-2.5 font-mono text-xs transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <Icon size={15} aria-hidden="true" />
            <span className="hidden xl:inline">{t.label}</span>
          </button>
        );
      })}
    </div>
    </>
  );
};

export default ThemeSwitcher;
