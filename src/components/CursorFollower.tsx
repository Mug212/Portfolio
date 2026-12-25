import { useEffect, useRef } from "react";

/** A soft ring that trails the mouse and grows over links. Only on mouse/trackpad devices. */
const CursorFollower = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el || !fine || still) return;

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as Element | null;
      el.dataset.hover = t?.closest("a, button, [role=radio], input, textarea") ? "1" : "";
      el.style.opacity = "1";
    };
    const leave = () => (el.style.opacity = "0");
    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-8 w-8 rounded-full border border-primary/70 bg-primary/10 mix-blend-normal transition-[width,height,background-color,opacity] duration-300 data-[hover='1']:h-14 data-[hover='1']:w-14 data-[hover='1']:bg-primary/20 md:block"
    />
  );
};

export default CursorFollower;
