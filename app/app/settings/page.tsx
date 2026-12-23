"use client";

import { useUIStore } from "@/store/uiStore";

export default function Settings() {
  const { showNumbering, setShowNumbering, snapToGrid, setSnapToGrid } =
    useUIStore();
  return (
    <div className="studio-intro">
      <div>
        <p className="eyebrow">Settings</p>
        <h1>Studio preferences</h1>
        <p>These options apply during this session.</p>
        <fieldset className="preferences">
          <legend>Write</legend>
          <label>
            <input
              type="checkbox"
              checked={showNumbering}
              onChange={(e) => setShowNumbering(e.target.checked)}
            />
            Show line numbers
          </label>
        </fieldset>
        <fieldset className="preferences">
          <legend>Timeline</legend>
          <label>
            <input
              type="checkbox"
              checked={snapToGrid}
              onChange={(e) => setSnapToGrid(e.target.checked)}
            />
            Snap events to the grid
          </label>
        </fieldset>
      </div>
    </div>
  );
}
