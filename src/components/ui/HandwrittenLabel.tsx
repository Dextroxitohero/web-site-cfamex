import { Kalam } from "next/font/google";
import type { ReactNode } from "react";

const kalam = Kalam({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

interface HandwrittenLabelProps {
  children: ReactNode;
}

export function HandwrittenLabel({ children }: HandwrittenLabelProps) {
  return <span className={`${kalam.className} handwritten-label`}>{children}</span>;
}
