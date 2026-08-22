import Link from "next/link";
import {
    ArrowRight,
    ChevronDownIcon,
    CircleHelp
} from "lucide-react";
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
            { label: "Overview", href: "#overview" }
        ]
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
        <nav className="flex flex-col w-64 shrink-0 bg-zinc-900 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
            <h2 className="font-semibold uppercase text-sm px-3 py-2 tracking-wider">User Guide</h2>
            <ul className="space-y-1">
                {NAV_ITEMS.map((e, i) => {
                    return (
                        <li key={i}>
                            <a
                                href={e.href}
                                className="cursor-pointer flex w-full items-center justify-between px-3 py-2 text-sm font-medium rounded-md text-left transition-colors duration-150 hover:bg-zinc-800 hover:text-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            >
                                <span>{e.label}</span>
                                {e.hasSubmenu && (
                                    <ChevronDownIcon className="w-4 h-4 shrink-0 text-zinc-500 transition-transform group-hover:text-amber-500" />
                                )}
                            </a>
                            {e.subItems && (
                                <ul className="space-y-1 pl-3">
                                    {e.subItems.map((sub, j) => (
                                        <li key={j}>
                                            <a
                                                href={sub.href}
                                                className="cursor-pointer flex w-full items-center justify-between px-3 py-1.5 text-xs font-medium rounded-md text-left transition-colors duration-150 hover:bg-zinc-800 hover:text-amber-500 text-zinc-400">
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
        <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-100 font-mono text-sm antialiased flex flex-col justify-between scroll-smooth">
            <header className="w-full top-0 sticky z-40 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-sm px-6 py-3.5">
                <div className="mx-auto flex max-w-5xl items-center justify-between">
                    <Link href="/" className="font-mono text-sm font-semibold tracking-tight text-zinc-100 hover:text-amber-400 transition-colors">
                        WriteBuilder
                    </Link>

                    <nav className="flex items-center gap-1.5 sm:gap-2.5 text-xs font-mono">
                        <Link
                            href="/faq"
                            className="flex items-center gap-1.5 px-2.5 py-1 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded transition-colors"
                        >
                            <CircleHelp size={13} className="text-zinc-400" />
                            <span>FAQ</span>
                        </Link>
                        <a
                            href="https://github.com/lm-vicente-j/WriteBuilder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-2.5 py-1 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded transition-colors"
                        >
                            <svg
                                className="h-3.5 w-3.5 fill-current text-zinc-400"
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
                            className="ml-2 flex items-center gap-1.5 rounded border border-amber-600/40 bg-amber-500/10 px-3 py-1.5 text-xs font-mono text-amber-300 transition-all hover:bg-amber-500 hover:text-amber-950"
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