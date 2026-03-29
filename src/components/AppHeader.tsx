import Link from "next/link";
import React from "react";

interface AppHeaderProps {
  title: string;
  icon?: string;
  iconFill?: boolean;
  backHref?: string;
  rightActions?: React.ReactNode;
  className?: string;
}

export default function AppHeader({
  title,
  icon,
  iconFill = false,
  backHref,
  rightActions,
  className = "",
}: AppHeaderProps) {
  return (
    <header className={`app-header glass flex justify-between items-center px-5 py-3 sticky top-0 z-50 ${className}`}>
      <div className="flex items-center gap-2">
        {backHref ? (
          <Link href={backHref} className="text-[#735a30]">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
        ) : icon ? (
          <span
            className="material-symbols-outlined text-[#735a30]"
            style={iconFill ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {icon}
          </span>
        ) : null}
        <h1 className="serif-title font-bold text-[#735a30] text-base tracking-tight">
          {title}
        </h1>
      </div>
      {rightActions && <div className="flex items-center gap-3">{rightActions}</div>}
    </header>
  );
}
