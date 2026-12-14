import type { ReactNode } from "react";
import { kalam } from "./kalam";

interface HandwrittenLabelProps {
  children: ReactNode;
}

export function HandwrittenLabel({ children }: HandwrittenLabelProps) {
  return <span className={`${kalam.className} handwritten-label`}>{children}</span>;
}
