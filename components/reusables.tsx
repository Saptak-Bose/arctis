import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const GrayTitle = ({ children }: { children: Readonly<ReactNode> }) => (
  <span className="text-white/90">{children}</span>
);

export const BlueTitle = ({
  children,
  className = "",
}: {
  children: Readonly<ReactNode>;
  className?: string;
}) => (
  <span
    className={cn(
      "bg-linear-to-br font-serif from-blue-300 via-blue-400 to-blue-600 bg-clip-text text-transparent",
      className,
    )}
  >
    {children}
  </span>
);

export const SectionLabel = ({
  children,
  f = false,
}: {
  children: Readonly<ReactNode>;
  f?: boolean;
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 text-xs font-semibold text-blue-400 tracking-[0.14em] uppercase",
      !f ? "mb-4" : "",
    )}
  >
    <span className="w-4 h-px bg-blue-400" />
    {children}
    <span className="w-4 h-px bg-blue-400" />
  </span>
);

export const SectionHeading = ({
  gray,
  blue,
}: {
  gray: string;
  blue: string;
}) => (
  <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
    <GrayTitle>{gray}</GrayTitle>
    <br />
    <BlueTitle>{blue}</BlueTitle>
  </h2>
);
