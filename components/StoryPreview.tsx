"use client";

import { useState } from "react";
import {
  BookOpen,
  GitFork,
  Moon,
  PenLine,
  RadioTower,
  Ship,
  Sunrise,
} from "lucide-react";

const scenes = [
  {
    title: "The crossing",
    icon: Ship,
    x: 16,
    y: 50,
    draft:
      "The last ferry left before the fog rolled in. From the stern, Nell watched the town fold itself into a single yellow light.\n\nIn her pocket was a key to a lighthouse that had been dark for twenty years.",
  },
  {
    title: "The signal",
    icon: RadioTower,
    x: 50,
    y: 27,
    draft:
      "At a quarter past midnight, the radio spoke in her father’s voice.\n\nNell set down her tea. She knew the little cough he made before saying her name. She knew, too, that the radio had no batteries.",
  },
  {
    title: "Low tide",
    icon: Moon,
    x: 50,
    y: 73,
    draft:
      "By two in the morning the sea had pulled back far enough to reveal a flight of steps.\n\nNell took the lantern down to the rocks. The first ten steps were wet. The eleventh was dusted with snow.",
  },
  {
    title: "First light",
    icon: Sunrise,
    x: 84,
    y: 50,
    draft:
      "From the mainland, the keeper saw two lights in the tower where there should have been one.\n\nHe opened the logbook to a fresh page. This time, he wrote down everything.",
  },
];

const connections = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
];

export default function StoryPreview() {
  const [selected, setSelected] = useState(1);
  const [drafts, setDrafts] = useState(() =>
    scenes.map((scene) => scene.draft),
  );
  const scene = scenes[selected];
  const draft = drafts[selected];
  const words = draft.match(/\S+/g)?.length ?? 0;

  return (
    <section className="sample" aria-label="Interactive story preview">
      <header>
        <h2>
          <BookOpen size={17} aria-hidden /> The Last Lighthouse
        </h2>
        <span className="status-label">Live demo</span>
      </header>
      <div className="sample-panes">
        <div className="sample-map">
          <div className="pane-heading">
            <GitFork size={16} aria-hidden /> Timeline
          </div>
          <div className="scene-map" role="group" aria-label="Choose a scene">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {connections.map(([a, b]) => {
                const start = scenes[a],
                  end = scenes[b];
                const mid = (start.x + end.x) / 2;
                return (
                  <path
                    key={a + "-" + b}
                    d={`M${start.x + 13} ${start.y} C${mid} ${start.y}, ${mid} ${end.y}, ${end.x - 13} ${end.y}`}
                    stroke={
                      a === selected || b === selected
                        ? "var(--kilyxe-mint)"
                        : "var(--kilyxe-line-strong)"
                    }
                    vectorEffect="non-scaling-stroke"
                    strokeWidth="2"
                    fill="none"
                  />
                );
              })}
            </svg>
            {scenes.map(({ title, icon: Icon, x, y }, index) => (
              <button
                key={title}
                type="button"
                aria-pressed={selected === index}
                aria-controls="sample-draft"
                onClick={() => setSelected(index)}
                style={{ left: x + "%", top: y + "%" }}
              >
                <span>
                  <Icon size={16} aria-hidden /> Scene 0{index + 1}
                </span>
                {title}
              </button>
            ))}
          </div>
          <small>Select a scene to read its draft.</small>
        </div>
        <div className="sample-write">
          <div className="pane-heading">
            <PenLine size={16} aria-hidden /> Write
          </div>
          <div className="sample-page">
            <h3 aria-live="polite">{scene.title}</h3>
            <textarea
              id="sample-draft"
              key={selected}
              aria-label={scene.title + " sample draft"}
              spellCheck={false}
              value={draft}
              onChange={(e) => {
                const value = e.currentTarget.value;
                setDrafts((existing) =>
                  existing.map((text, i) => (i === selected ? value : text)),
                );
              }}
            />
          </div>
          <small>
            <span>Try editing this scene</span>
            <span>
              {words} {words === 1 ? "word" : "words"}
            </span>
          </small>
        </div>
      </div>
    </section>
  );
}
