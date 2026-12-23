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
  showTagline = true,
}: LogoProps) {
  const textLight = isDark || variant === "light";
  const iconSize = size === "sm" ? 28 : size === "lg" ? 44 : 38;

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105 shrink-0"
      >
        <polygon points="50,15 20,68 50,55" fill="#00C8FF" />
        <polygon points="20,68 50,85 50,55" fill="#EC4899" />
        <polygon points="50,15 50,85 80,68" fill="#FACC15" />
        <polygon points="50,30 35,62 50,55" fill="#0284C7" opacity="0.4" />
        <polygon points="50,55 65,62 50,75" fill="#EAB308" opacity="0.6" />
      </svg>

      <div className="flex flex-col">
        <span
          className={`text-xl font-black tracking-tight leading-none ${
            textLight ? "text-white" : "text-slate-900"
          }`}
        >
          idea<span className="text-blue-600">print</span>
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-medium tracking-wider uppercase transition-colors ${
              textLight ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Print your imagination
          </span>
        )}
      </div>
    </Link>
  );
}
