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
    <nav
      aria-label="Studio navigation"
      className="fixed left-5 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-[8px] border border-[#344052] bg-[#101c2d]/95 p-2 shadow-[0_12px_32px_rgba(2,9,23,0.55)] backdrop-blur-sm"
    >
      {MODULES.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`group relative flex h-[72px] w-[72px] flex-col items-center justify-center rounded-[5px] px-2 outline-none transition-colors duration-150 hover:no-underline ${
              isActive
                ? "bg-[var(--kilyxe-selected-fill)] hover:bg-[var(--kilyxe-selected-focus-fill)] focus-visible:bg-[var(--kilyxe-selected-focus-fill)]"
                : "bg-transparent hover:bg-[#162438] focus-visible:bg-[var(--kilyxe-focus-surface)] active:bg-[#26364c]"
            }`}
          >
            <span
              className={`absolute top-1/2 left-0 h-7 w-0.75 -translate-y-1/2 rounded-full transition-colors duration-150 ${
                isActive
                  ? "bg-[var(--kilyxe-action)] opacity-100"
                  : "bg-transparent opacity-0 group-hover:bg-[#526075] group-hover:opacity-60"
              }`}
            />

            <div
              className={`flex h-9 w-9 items-center justify-center rounded-[5px] transition-colors duration-150 ${
                isActive
                  ? "text-[#7cdbd2]"
                  : "text-[#7c899c] group-hover:text-[#f5f7fa]"
              }`}
            >
              <item.icon
                size={20}
                strokeWidth={isActive ? 1.75 : 1.5}
                aria-hidden="true"
              />
            </div>

            <span
              className={`mt-1 text-center text-[10px] leading-none font-medium tracking-wide transition-colors duration-150 ${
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
    </nav>
  );
}
