import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  center?: boolean;
  fullHeight?: boolean;
}

export default function Section({
  id,
  children,
  className = "",
  center = true,
  fullHeight = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${fullHeight ? "min-h-screen" : ""} flex ${center ? "items-center" : "items-start"} ${className}`}
    >
      {children}
    </section>
  );
}