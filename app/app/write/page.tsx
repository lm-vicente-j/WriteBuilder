"use client";

import { useUIStore } from "@/store/uiStore";
import { useRef } from "react";

export default function Editor() {
  const { draft, setDraft, showNumbering } = useUIStore();
  const numbers = useRef<HTMLDivElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const lines = draft.split("\n");
  const wordCount = draft.match(/\S+/g)?.length ?? 0;

  return (
    <div className="manuscript">
      <div className="paper">
        <div className="paper-title">
          <h1>Untitled manuscript</h1>
          <span className="status-label">Draft</span>
        </div>
        <div className="draft-body">
          {showNumbering && (
            <div
              className="line-numbers"
              aria-hidden
              ref={(element) => {
                numbers.current = element;
                if (element && editor.current)
                  element.scrollTop = editor.current.scrollTop;
              }}
            >
              {lines.map((text, i) => (
                <div key={i}>
                  <span>{i + 1}</span>
                  {text || "\u200b"}
                </div>
              ))}
            </div>
          )}
          <textarea
            ref={editor}
            aria-label="Manuscript"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onScroll={(e) => {
              if (numbers.current)
                numbers.current.scrollTop = e.currentTarget.scrollTop;
            }}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            placeholder="Start writing…"
          />
        </div>
      </div>
      <footer className="editor-status">
        <span>
          Lines <b>{lines.length}</b>
        </span>
        <span>
          Words <b>{wordCount}</b>
        </span>
        <span>
          Characters <b>{draft.length}</b>
        </span>
        <span className="session-status">Session only</span>
      </footer>
    </div>
  );
}
