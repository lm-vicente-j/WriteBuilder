"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  GitFork,
  FileText,
  BookMarked,
  CircleHelp
} from "lucide-react";
import { useState, useEffect } from "react";
import Footer from "@/components/Footer";

const ROLES = [
  "Novelists",
  "Mangakas",
  "Screenwriters",
  "Storytellers",
  "Worldbuilders",
  "Game Writers"
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"timeline" | "write">("timeline");
  const [selectedNode, setSelectedNode] = useState<string>("node-1");
  const [prose, setProse] = useState(
    "The rain broke against the arched glass of the observatory, drumming a rhythm that drowned out the hum of the city below. Kael pressed his palm against the copper console.\n\nThe timeline sequence was already unspooling: twelve minutes before the archives ignited, seven before the signal reached the outer rim."
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseDelay = 1800;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDelay);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }, 300);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const nodes = [
    {
      id: "node-1",
      title: "Act I: Inciting Incident",
      x: 20,
      y: 85,
      w: 155,
      h: 64,
      chapter: "Chapter 1",
      sample: "The rain broke against the arched glass of the observatory, drumming a rhythm that drowned out the hum of the city below. Kael pressed his palm against the copper console.\n\nThe timeline sequence was already unspooling: twelve minutes before the archives ignited, seven before the signal reached the outer rim."
    },
    {
      id: "node-2",
      title: "Act II: Turning Point",
      x: 235,
      y: 25,
      w: 155,
      h: 64,
      chapter: "Chapter 4",
      sample: "Seline stood at the edge of the suspended platform, her cipher-blade unholstered. The council's seal had been breached from within.\n\n'If you trigger the sequence now,' she warned, 'you sever the temporal bridge for every sector beyond the perimeter.'"
    },
    {
      id: "node-3",
      title: "Act II: The Descent",
      x: 235,
      y: 145,
      w: 155,
      h: 64,
      chapter: "Chapter 6",
      sample: "Deep within the lower conduits, the energy surge manifested as localized gravity fractures. Loose bolts drifted upward like embers in reverse.\n\nKael calibrated the dampener field, watching the chronometer tick down by milliseconds."
    },
    {
      id: "node-4",
      title: "Act III: The Climax",
      x: 450,
      y: 85,
      w: 155,
      h: 64,
      chapter: "Chapter 9",
      sample: "Light flooded the fractured chamber as the celestial beacon aligned. Every alternate thread dissolved into a single present.\n\nThere was no going back to the old world. The architecture of history had been rewritten."
    }
  ];

  const edges = [
    { from: "node-1", to: "node-2" },
    { from: "node-1", to: "node-3" },
    { from: "node-2", to: "node-4" },
    { from: "node-3", to: "node-4" }
  ];

  const handleSelectNode = (nodeId: string) => {
    setSelectedNode(nodeId);
    const n = nodes.find((item) => item.id === nodeId);
    if (n) {
      setProse(n.sample);
    }
  };

  const activeNodeData = nodes.find((n) => n.id === selectedNode) || nodes[0];
  const wordCount = prose.trim() ? prose.trim().split(/\s+/).length : 0;
  const lineCount = Math.max(prose.split("\n").length, 1);

  return (
    <div className="min-h-screen bg-[#0b1420] text-[#f5f7fa] selection:bg-[#0753f5]/35 selection:text-white font-mono text-sm antialiased flex flex-col justify-between">

      {/* Header */}
      <header className="w-full border-b border-[#344052] bg-[#101c2d] px-6 py-3.5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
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
            <a
              href="https://kilyxe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[4px] px-1.5 py-1 font-mono text-[11px] text-[#7c899c] hover:text-[#78c5ff] transition-colors"
            >
              by Kilyxe
            </a>
          </div>

          <nav className="flex items-center gap-2 text-xs font-mono">

            <Link
              href="/user-guide"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[#c5d0df] hover:text-white hover:bg-[#162438] rounded-[4px] transition-colors"
            >
              <BookMarked size={13} className="text-[#78c5ff]" />
              <span>User Guide</span>
            </Link>
            <Link
              href="/user-guide#faq"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[#c5d0df] hover:text-white hover:bg-[#162438] rounded-[4px] transition-colors"
            >
              <CircleHelp size={13} className="text-[#7cdbd2]" />
              <span>FAQ</span>
            </Link>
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

      {/* Hero & Interactive Showcase */}
      <main className="mx-auto max-w-5xl px-6 py-12 flex-1 flex flex-col justify-center w-full">

        {/* Title & Tagline */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-[#b9c7da]">
            Open Source · MIT License ·{" "}
            <a
              href="https://kilyxe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#78c5ff] hover:underline underline-offset-4"
            >
              Kilyxe
            </a>
          </p>
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#344052] bg-[#101c2d] px-3 py-1 text-xs font-mono text-[#b9c7da] mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5938]" />
            <span>Built for</span>
            <span className="font-semibold text-[#7cdbd2] min-w-25 text-left inline-block">
              {displayText}
              <span className="inline-block w-1.5 h-3 bg-[#ff5938] ml-0.5 animate-pulse align-middle" />
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.045em] text-white font-sans">
            Visual plot timeline. <span className="text-[#7cdbd2]">Pure prose.</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#c5d0df] font-sans leading-relaxed">
            Organize chronological story beats with an interactive node graph, then draft your manuscript in a distraction-free writing environment.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/app"
              className="inline-flex min-h-[36px] items-center gap-2 rounded-[6px] bg-[var(--kilyxe-action)] px-4 text-xs font-sans font-semibold text-white transition-colors hover:bg-[var(--kilyxe-action-hover)] focus-visible:bg-[var(--kilyxe-action-hover)] active:bg-[#053aa8] hover:no-underline"
            >
              <span>Launch Studio</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Live Studio Interactive Preview */}
        <div className="rounded-[8px] border border-[#344052] border-t-[3px] border-t-[var(--kilyxe-action)] bg-[#101c2d] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden">

          {/* Top Bar (matching TopToolbar) */}
          <div className="flex items-center justify-between border-b border-[#344052] bg-[#101c2d] px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 text-[#c5d0df]">
              <Image
                src="/writebuilder.svg"
                alt="WriteBuilder"
                width={20}
                height={20}
                className="shrink-0 rounded-[4px] bg-white p-0.5"
              />
              <span className="text-[#f5f7fa]">untitled</span>
              <span className="kilyxe-status-label">Draft</span>
            </div>

            {/* Tab switch */}
            <div
              role="group"
              aria-label="Studio preview mode"
              className="flex items-center gap-1 rounded-[5px] border border-[#344052] bg-[#0b1420] p-0.5"
            >
              <button
                type="button"
                aria-pressed={activeTab === "timeline"}
                onClick={() => setActiveTab("timeline")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-[4px] text-xs transition-colors cursor-pointer ${activeTab === "timeline"
                    ? "bg-[var(--kilyxe-action)] text-white font-semibold hover:bg-[var(--kilyxe-action-hover)] focus-visible:bg-[var(--kilyxe-action-hover)]"
                    : "text-[#c5d0df] hover:text-white hover:bg-[#162438] focus-visible:bg-[var(--kilyxe-focus-surface)]"
                  }`}
              >
                <GitFork size={12} />
                <span>Timeline</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === "write"}
                onClick={() => setActiveTab("write")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-[4px] text-xs transition-colors cursor-pointer ${activeTab === "write"
                    ? "bg-[var(--kilyxe-action)] text-white font-semibold hover:bg-[var(--kilyxe-action-hover)] focus-visible:bg-[var(--kilyxe-action-hover)]"
                    : "text-[#c5d0df] hover:text-white hover:bg-[#162438] focus-visible:bg-[var(--kilyxe-focus-surface)]"
                  }`}
              >
                <FileText size={12} />
                <span>Write</span>
              </button>
            </div>
          </div>

          {/* Canvas or Editor Area */}
          <div className="min-h-[300px] sm:min-h-[340px] bg-[#0b1420] relative flex flex-col justify-between">

            {/* View 1: Connected 2D Node Canvas */}
            {activeTab === "timeline" && (
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between relative overflow-hidden select-none">
                {/* Grid */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #1b2b42 1px, transparent 1px), linear-gradient(to bottom, #1b2b42 1px, transparent 1px)",
                    backgroundSize: "24px 24px"
                  }}
                />

                {/* 2D Canvas Container with perfectly aligned SVG & Nodes */}
                <div className="relative w-full h-[240px] overflow-hidden my-auto">

                  {/* SVG Connecting Edges */}
                  <svg className="absolute inset-0 h-full w-full pointer-events-none z-0">
                    {edges.map((e, idx) => {
                      const fromN = nodes.find((n) => n.id === e.from)!;
                      const toN = nodes.find((n) => n.id === e.to)!;

                      // Node 1 right port -> Node 2 left port
                      const startX = fromN.x + fromN.w;
                      const startY = fromN.y + fromN.h / 2;
                      const endX = toN.x;
                      const endY = toN.y + toN.h / 2;
                      const cpX = (startX + endX) / 2;
                      const isSelected = selectedNode === e.from || selectedNode === e.to;

                      return (
                        <g key={idx}>
                          <path
                            d={`M ${startX} ${startY} C ${cpX} ${startY}, ${cpX} ${endY}, ${endX} ${endY}`}
                            fill="none"
                            stroke={isSelected ? "#00a8a0" : "#344052"}
                            strokeWidth={isSelected ? "2.5" : "1.75"}
                            strokeDasharray={isSelected ? undefined : "4 3"}
                            className="transition-all duration-200"
                          />
                          {/* Visible Port Junction Dots */}
                          <circle cx={startX} cy={startY} r="3" fill={isSelected ? "#ff5938" : "#526075"} />
                          <circle cx={endX} cy={endY} r="3" fill={isSelected ? "#ff5938" : "#526075"} />
                        </g>
                      );
                    })}
                  </svg>

                  {/* 2D Nodes */}
                  <div className="relative z-10 h-full w-full">
                    {nodes.map((node) => {
                      const isSelected = selectedNode === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectNode(node.id)}
                          style={{
                            position: "absolute",
                            left: `${node.x}px`,
                            top: `${node.y}px`,
                            width: `${node.w}px`,
                            height: `${node.h}px`
                          }}
                          className={`cursor-pointer rounded-[8px] border p-2.5 text-left transition-colors flex flex-col justify-between ${isSelected
                              ? "border-[#344052] border-t-[3px] border-t-[var(--kilyxe-accent)] bg-[#162a48] hover:bg-[#1b3459] focus-visible:bg-[#1e3963]"
                              : "border-[#344052] bg-[#101c2d] hover:bg-[#162438] focus-visible:bg-[var(--kilyxe-focus-surface)]"
                            }`}
                        >
                          {/* Port handles */}
                          <div className={
                            isSelected
                              ? "absolute -left-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-[#78c5ff] bg-[var(--kilyxe-action)] text-white font-bold text-xs flex items-center justify-center font-mono"
                              : "absolute -left-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-[#526075] bg-[#162438] text-[#78c5ff] text-xs flex items-center justify-center font-mono"
                          }>
                            +
                          </div>

                          <div className="text-xs font-semibold text-[#f5f7fa] truncate w-full">{node.title}</div>
                          <div className="text-xs text-[#7cdbd2]">{node.chapter}</div>

                          <div className={
                            isSelected
                              ? "absolute -right-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-[#78c5ff] bg-[var(--kilyxe-action)] text-white font-bold text-xs flex items-center justify-center font-mono"
                              : "absolute -right-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-[#526075] bg-[#162438] text-[#78c5ff] text-xs flex items-center justify-center font-mono"
                          }>
                            +
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-10 pt-2 border-t border-[#344052] text-xs text-[#c5d0df] flex justify-between items-center">
                  <span>Selected Node: <strong className="text-[#7cdbd2]">{activeNodeData.title}</strong></span>
                  <Link href="/app/timeline" className="text-[#78c5ff] hover:underline">
                    Open Timeline Canvas →
                  </Link>
                </div>
              </div>
            )}

            {/* View 2: Write Prose Editor */}
            {activeTab === "write" && (
              <div className="p-6 flex-1 flex flex-col justify-between font-serif">
                <div className="flex gap-4">
                  <div className="flex flex-col text-right font-mono text-xs text-[#7c899c] select-none pr-3 border-r border-[#243347] leading-relaxed">
                    {Array.from({ length: lineCount }, (_, i) => (
                      <span key={i}>{i + 1}</span>
                    ))}
                  </div>
                  <textarea
                    value={prose}
                    onChange={(e) => setProse(e.target.value)}
                    className="w-full flex-1 resize-none bg-transparent text-sm sm:text-base leading-relaxed text-[#f5f7fa] caret-[#ff5938] outline-none selection:bg-[#0753f5]/35 selection:text-white placeholder:text-[#526075]"
                    rows={6}
                  />
                </div>

                {/* Bottom Bar (matching Editor footer) */}
                <div className="mt-4 pt-2 border-t border-[#344052] font-mono text-xs text-[#7c899c] flex justify-between items-center">
                  <div className="flex gap-4">
                    <span>Ln <span className="text-[#f5f7fa]">{lineCount}</span></span>
                    <span>Words <span className="text-[#f5f7fa]">{wordCount}</span></span>
                    <span>Chars <span className="text-[#f5f7fa]">{prose.length}</span></span>
                  </div>
                  <div className="text-[#7c899c]">
                    {prose.length === 0 ? "Listo para escribir" : "Escribiendo…"}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Core Features */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-[8px] border border-[#344052] border-t-[3px] border-t-[var(--kilyxe-action)] bg-[#101c2d] p-5">
            <div className="text-[#78c5ff] font-bold mb-1">/timeline</div>
            <div className="text-[#f5f7fa] font-semibold mb-1">2D Plot Node Canvas</div>
            <p className="text-[#c5d0df] font-sans text-xs">
              Connect story beats, chapters, and multi-thread arcs on an interactive grid.
            </p>
          </div>

          <div className="rounded-[8px] border border-[#344052] border-t-[3px] border-t-[var(--kilyxe-accent)] bg-[#101c2d] p-5">
            <div className="text-[#7cdbd2] font-bold mb-1">/write</div>
            <div className="text-[#f5f7fa] font-semibold mb-1">Distraction-Free Editor</div>
            <p className="text-[#c5d0df] font-sans text-xs">
              Focus on prose with calibrated serif typography, line numbers, and live telemetry.
            </p>
          </div>
        </div>

        {/* Kilyxe Open Source Strip */}
        <div className="mt-4 flex flex-col gap-3 rounded-[8px] border border-[#344052] border-l-[3px] border-l-[var(--kilyxe-critical)] bg-[#101c2d] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-[#b9c7da]">
              Kilyxe Open Source
            </p>
            <p className="mt-1 font-sans text-xs text-[#c5d0df]">
              WriteBuilder is an open-source application by Kilyxe — software built for precision.
            </p>
          </div>
          <a
            href="https://kilyxe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-2 py-1 font-sans text-xs font-semibold text-[#78c5ff] hover:underline underline-offset-4"
          >
            <span>Explore Kilyxe</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </main>

      <Footer/>

    </div>
  );
}
