import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Wraps text in a design-tool style selection box with corner handles. */
const SelectBox = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn("select-box", className)}>
    <i aria-hidden="true" />
    <i aria-hidden="true" />
    <i aria-hidden="true" />
    <i aria-hidden="true" />
    {children}
  </span>
);

export default SelectBox;
