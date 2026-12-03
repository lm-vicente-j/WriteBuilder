"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  BookIcon,
  BookTypeIcon,
  ClapperboardIcon,
  ClockFadingIcon,
  SettingsIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react";

interface NavModule {
  name: string;
  href: string;
  icon: LucideIcon;
}

const MODULES: NavModule[] = [
  {
    name: "Dashboard",
    href: "/app",
    icon: BookIcon,
  },
  {
    name: "Write",
    href: "/app/write",
    icon: BookTypeIcon,
  },
  {
    name: "Timeline",
    href: "/app/timeline",
    icon: ClockFadingIcon,
  },
  {
    name: "Storyboard",
    href: "/app/storyboard",
    icon: ClapperboardIcon,
  },
  {
    name: "Characters",
    href: "/app/characters",
    icon: UsersRoundIcon,
  },
  {
    name: "Settings",
    href: "/app/settings",
    icon: SettingsIcon,
  },
];

export default function MenuBar() {
  const pathname = usePathname();

  return (
    <div className="fixed left-5 top-1/2 z-50 flex w-18 -translate-y-1/2 flex-col items-center rounded-none border border-[#344052] bg-[#101c2d]/95 py-3 shadow-[4px_4px_0_0_rgba(7,83,245,0.28)] backdrop-blur-sm">
      {MODULES.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className="group relative flex w-full flex-col items-center justify-center py-2.5 outline-none transition-colors duration-200 hover:no-underline"
          >
            <span
              className={`absolute top-1/2 left-0 h-7 w-0.75 -translate-y-1/2 rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-[#0753f5] opacity-100"
                  : "bg-transparent opacity-0 group-hover:bg-[#526075] group-hover:opacity-60"
              }`}
            />

            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 ${
                isActive
                  ? "border-[#0753f5] bg-[#162438] text-[#7cdbd2] shadow-inner"
                  : "border-transparent bg-transparent text-[#7c899c] group-hover:bg-[#1e3048] group-hover:text-[#f5f7fa]"
              }`}
            >
              <item.icon
                size={22}
                strokeWidth={isActive ? 1.75 : 1.5}
                className="transition-transform duration-200 group-hover:scale-[1.04]"
              />
            </div>

            <span
              className={`mt-1.5 text-center text-[10px] leading-none font-medium tracking-wide transition-colors duration-200 ${
                isActive
                  ? "text-[#f5f7fa]"
                  : "text-[#7c899c] group-hover:text-[#c5d0df]"
              }`}
            >
              {item.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
