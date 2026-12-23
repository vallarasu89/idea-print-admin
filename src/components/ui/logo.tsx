import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  isDark?: boolean;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function Logo({
  className = "",
  isDark = false,
  variant,
  size = "md",
}: LogoProps) {
  const textLight = isDark || variant === "light";
  const heightClass = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";

  return (
    <Link to="/" className={`inline-flex items-center group ${className}`}>
      <img
        src="/images/idea-print-logo.avif"
        alt="Idea Print — Print your imagination"
        className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
          textLight ? "bg-white/95 rounded-lg px-2 py-1 shadow-sm" : ""
        }`}
      />
    </Link>
  );
}
