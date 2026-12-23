import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDownIcon, CircleHelp } from "lucide-react";
import Footer from "@/components/Footer";

import GettingStarted from "./GettingStarted";
import Dashboard from "./Dashboard";
import Write from "./Write";
import Timeline from "./Timeline";
import Storyboard from "./Storyboard";
import Characters from "./Characters";
import Storage from "./Storage";
import Settings from "./Settings";
import Migrate from "./Migrate";
import Faq from "./Faq";

interface indexItem {
  label: string;
  hasSubmenu?: boolean;
  subItems?: indexItem[];
  href?: string;
}

const NAV_ITEMS: indexItem[] = [
  {
    label: "Getting Started",
    href: "#getting-started",
    hasSubmenu: true,
    subItems: [
      { label: "Quick Start", href: "#quick-start" },
      { label: "Overview", href: "#overview" },
    ],
  },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Write", href: "#write" },
  { label: "Timeline", href: "#timeline" },
  { label: "Storyboard", href: "#storyboard" },
  { label: "Characters", href: "#characters" },
  { label: "Settings", href: "#settings" },
  { label: "Migrate from other apps", href: "#migrate" },
  { label: "Storage", href: "#storage" },
  { label: "FAQ", href: "#faq" },
];

function DocsIndex() {
  return (
    <nav className="flex flex-col w-64 shrink-0 border-r border-[#344052] bg-[#101c2d] sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
      <h2 className="font-semibold uppercase text-sm px-3 py-2 tracking-wider text-[#b9c7da]">
        User Guide
      </h2>
      <ul className="space-y-1">
        {NAV_ITEMS.map((e, i) => {
          return (
            <li key={i}>
              <a
                href={e.href}
                className="cursor-pointer flex w-full items-center justify-between px-3 py-2 text-sm font-medium rounded-[4px] text-left text-[#c5d0df] transition-colors duration-150 hover:bg-[#162438] hover:text-[#7cdbd2] hover:no-underline focus-visible:bg-[var(--kilyxe-focus-surface)] focus-visible:text-white"
              >
                <span>{e.label}</span>
                {e.hasSubmenu && (
                  <ChevronDownIcon className="w-4 h-4 shrink-0 text-[#7c899c] transition-colors group-hover:text-[#7cdbd2]" />
                )}
              </a>
              {e.subItems && (
                <ul className="space-y-1 pl-3">
                  {e.subItems.map((sub, j) => (
                    <li key={j}>
                      <a
                        href={sub.href}
                        className="cursor-pointer flex w-full items-center justify-between px-3 py-1.5 text-xs font-medium rounded-[4px] text-left transition-colors duration-150 hover:bg-[#162438] hover:text-[#7cdbd2] hover:no-underline focus-visible:bg-[var(--kilyxe-focus-surface)] focus-visible:text-white text-[#7c899c]"
                      >
                        <span>{sub.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function UserGuide() {
  return (
    <div className="min-h-screen bg-[#0b1420] text-[#f5f7fa] selection:bg-[#0753f5]/35 selection:text-white font-mono text-sm antialiased flex flex-col justify-between scroll-smooth">
      <header className="w-full top-0 sticky z-40 border-b border-[#344052] bg-[#101c2d]/95 backdrop-blur-sm px-6 py-3.5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[4px] px-1.5 py-1 font-sans text-sm font-bold tracking-[-0.03em] text-white hover:text-[#7cdbd2] hover:no-underline transition-colors"
          >
            <Image
              src="/writebuilder.svg"
              alt=""
              width={24}
              height={24}
              className="rounded-[4px] bg-white p-0.5"
              priority
            />
            WriteBuilder
          </Link>

          <nav className="flex items-center gap-2 text-xs font-mono">
            <a
              href="#faq"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[#c5d0df] hover:text-white hover:bg-[#162438] rounded-[4px] transition-colors"
            >
              <CircleHelp size={13} className="text-[#7cdbd2]" />
              <span>FAQ</span>
            </a>
            <a
              href="https://github.com/lm-vicente-j/WriteBuilder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[#c5d0df] hover:text-white hover:bg-[#162438] rounded-[4px] transition-colors"
            >
              <svg
                className="h-3.5 w-3.5 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
            <Link
              href="/app"
              className="ml-1 inline-flex min-h-[32px] items-center gap-1.5 rounded-[5px] border border-[#526075] bg-[#162438] px-3 text-xs font-sans font-semibold text-white transition-colors hover:bg-[#26364c] active:bg-[#1c2e48] hover:no-underline"
            >
              <span>Open App</span>
              <ArrowRight size={13} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-row flex-1 w-full">
        <DocsIndex />
        <div className="flex-1 p-6 space-y-10 overflow-y-auto max-w-4xl">
          <GettingStarted />
          <Dashboard />
          <Write />
          <Timeline />
          <Storyboard />
          <Characters />
          <Settings />
          <Migrate />
          <Storage />
          <Faq />
        </div>
      </main>

      <Footer />
    </div>
  );
}
