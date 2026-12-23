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
    <nav aria-label="Studio" className="module-nav">
      {MODULES.map(({ name, icon: Icon, href }) => (
        <Link
          key={href}
          href={href}
          title={name}
          aria-label={name}
          aria-current={pathname === href ? "page" : undefined}
        >
          <Icon size={20} aria-hidden />
          <span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}
