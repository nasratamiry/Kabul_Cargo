import { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  variant?: "default" | "muted" | "tint" | "primary";
  className?: string;
}

const VARIANT_STYLES = {
  default: "bg-white",
  muted: "bg-section-gray",
  tint: "bg-primary/5",
  primary: "bg-primary text-white",
} as const;

export function Section({
  children,
  variant = "default",
  className = "",
}: SectionProps) {
  return (
    <section
      className={`py-20 ${VARIANT_STYLES[variant]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
