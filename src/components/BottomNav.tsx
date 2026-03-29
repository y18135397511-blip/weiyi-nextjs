"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", icon: "home", label: "首页" },
  { href: "/stories", icon: "auto_stories", label: "故事" },
  { href: "/digi-space", icon: "smart_toy", label: "数字人" },
  { href: "/family", icon: "family_restroom", label: "家庭" },
  { href: "/profile", icon: "person", label: "我的" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav sticky bottom-0 flex justify-around items-center px-3 pb-5 pt-2.5 glass z-50 rounded-t-[24px] shadow-[0_-8px_30px_rgba(37,25,12,0.06)]">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={
              isActive
                ? "flex flex-col items-center justify-center bg-gradient-to-br from-[#735a30] to-[#c4a574] text-white rounded-2xl px-5 py-2 active:scale-90 duration-300 ease-out"
                : "flex flex-col items-center justify-center text-[#25190c]/50 hover:text-[#735a30] transition-colors px-5 py-2"
            }
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-medium mt-0.5">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
