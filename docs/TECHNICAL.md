# WriteBuilder – Technical Feature Specification

> Target audience: developers implementing or extending the app.  
> Stack baseline: Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Zustand + Lucide.  
> Current state: Write and Timeline exist in basic form; Characters route is wired but empty; Storyboard route is wired with placeholder; no real persistence or versioning yet.

This document is the single source of truth for the product model, module responsibilities, data shapes, and cross-module contracts. Implement against it.

---

## 0. Shared Project Model, Storage & Synchronization

### feat(storage) / feat(versioning) / feat(sync) / feat(export-import)

#### Goals
- One Project is the root of truth.
- **Local-first by default**: Instant UI updates backed by immediate background disk writes.
- **Dual-Tier Storage Strategy**: Direct physical disk access as primary, with Origin Private File System (OPFS) as secondary fallback.
- **Autosave on every keyup**: Zero UI lag with guaranteed persistence.
- **Manual Git-like Snapshots via Ctrl+S**: Dedicated version-control workflow with deduplicated history graphs.
- **Non-blocking Cloud Synchronization**: Background sync with Google Drive and Dropbox.
- **Comprehensive Import/Export**: Interoperability with standard industry formats (Fountain, Final Draft, Markdown, DOCX, PDF, Scrivener).
- Characters carry their own lightweight evolution history.

---

### Dual-Tier Storage Architecture: Physical Disk vs OPFS Fallback

WriteBuilder adopts a two-tier local storage architecture to balance physical file ownership with universal browser compatibility:

```text
┌──────────────────────────────────────────────────────────────────┐
│                   Active UI State (Zustand)                      │
│                Instant In-Memory Updates (0ms lag)               │
└─────────────────────────────────┬────────────────────────────────┘
                                  │ (Non-blocking background stream)
                                  ▼
┌──────────────────────────────────────────────────────────────────┐
│                    Storage Adapter Router                        │
└──────────────────┬─────────────────────────────┬─────────────────┘
                   │ [Primary]                   │ [Secondary Fallback]
                   ▼                             ▼
┌──────────────────────────────────────┐ ┌─────────────────────────┐
│       File System Access API         │ │          OPFS           │
│   Real Physical Disk (.md files)     │ │ (Private Browser Space) │
│   + .writebuilder/ metadata DAG      │ │ Sandbox virtual storage │
└──────────────────────────────────────┘ └────────────┬────────────┘
                                                      │
                                   [Prompts User Notice & Migration]
                                   "Link Folder on Disk" Button
```

#### 1. Primary Tier: File System Access API (Direct Physical Disk Access)
- **Mechanism**: Utilizes `showDirectoryPicker()` to gain persistent access to a user-selected folder on their actual file system (e.g. `D:\Novels\MyProject\`).
- **File Layout**:
  - `manuscript.md` / `chapters/` – Real, human-readable Markdown files directly accessible via Windows Explorer, macOS Finder, Obsidian, or VS Code.
  - `.writebuilder/` – Internal project folder holding snapshot commit nodes, DAG index, and Storyboard/Character metadata (equivalent to `.git/`).
- **Benefits**: True data ownership, portable project folders, zero lock-in, and resilience against browser cache clearing.

#### 2. Secondary Tier: Origin Private File System (OPFS Fallback)
- **When Active**:
  - Browsers/platforms lacking directory picker support (e.g., Safari on iOS/macOS, Firefox, or restricted webviews).
  - Quick-start web sessions where the user begins typing before linking a local folder.
- **Characteristics**: Fast, virtualized, isolated filesystem sandboxed inside the browser engine.

#### 3. User Warning & Migration Notice (When on OPFS Fallback)
Because OPFS data is invisible in the OS file explorer and vulnerable to browser storage evictions:
- **Persistent UI Badge / Warning Banner**:
  > ⚠️ **Almacenamiento privado del navegador**: Tus archivos se están guardando en el sandbox del navegador (OPFS) y no en tu disco físico.  
  > **Acción sugerida**: Botón destacado **`[Vincular carpeta en PC]`** en la barra de estado / cabecera.
- **Seamless One-Click Migration Flow**:
  - When the user clicks **`Vincular carpeta en PC`** and selects a local directory, the system automatically copies all OPFS manuscripts, metadata, and snapshot graphs to the physical disk and smoothly transitions the active storage adapter without data loss.

---

### Project On-Disk Layout

---

### Storage & Saving Pipeline

### Autosave on Every Keyup (Zero-Lag Local Pipeline)

1. **Instant UI State (Zustand)**:
   - Every time you type a character, your text updates instantly in the active app state (`projectStore` via Zustand) with zero UI lag.
2. **Immediate Background Disk Write**:
   - Simultaneously, that change is immediately written directly to the real `.md` file on your disk (or OPFS fallback) in the background.
   - If your computer suddenly loses power or you accidentally close the tab, your physical files on disk always reflect your very last keystroke.

---

### Manual Snapshot via Ctrl+S (Version-Control Workflow)

Pressing `Ctrl+S` does not just "save" (since your typing is already auto-saved to disk); it triggers your version-control workflow:

1. **Snapshot Modal Trigger**:
   - Hitting `Ctrl+S` pops up a modal asking you for a **Title** and **Description**.
2. **Frozen Graph Node Creation**:
   - Once you submit the modal, the system captures a frozen snapshot of your workspace: it creates a new Git-like commit node in your local database, links it to your previous snapshot in the history graph (`parentId`), and deduplicates the file content so only actual changes take up space.
3. **Deduplication Engine**:
   - Content chunks are hashed (content-addressable storage); unchanged documents and assets reference existing block hashes across snapshots.

---

### Cloud Synchronization (Google Drive & Dropbox)

1. **Non-Blocking Background Sync**:
   - In the background, whenever you take a snapshot or connect to the internet, the app compares your local snapshot graph with Google Drive or Dropbox.
   - It uploads only the newly created snapshot data and files, checks for remote changes, and handles version merging without blocking your typing or freezing the interface.
2. **Conflict Resolution**:
   - Local working keystrokes are never overwritten.
   - Remote snapshot branches merge into the snapshot history DAG, allowing the user to inspect and switch between versions cleanly.

---

### Export & Import Engine

Interoperability with conventional formats and professional writing applications:

#### Export Formats:
- **Markdown (`.md`)**: Clean raw text with frontmatter metadata and companion folder bundles (compatible with Obsidian, Logseq, iA Writer, Typora).
- **Screenplay Formats**:
  - **Fountain (`.fountain`)**: Plain-text screenplay standard for screenwriters.
  - **Final Draft XML (`.fdx`)**: Industry standard for film and television production.
- **Document Formats**:
  - **PDF (`.pdf`)**: Formatted manuscript, standard screenplay layout, or multi-panel Storyboard Contact Sheets.
  - **Word / OpenDocument (`.docx`)**: Formatted manuscripts for editors and publishers.
- **Storyboard / Comic Exports**:
  - Printable Storyboard PDF sheets with shot thumbnails, camera directions, and dialogue.
  - CSV / JSON Shot Lists for production budgeting and animatic pipelines.
  - Compressed image archive (`.zip`) containing individual frame renders.
- **Project Backup (`.writebuilder` / `.json`)**: Full bundle containing all documents, characters, timeline beats, and snapshot history DAG.

#### Import Capabilities:
- **Markdown Vaults / Files (`.md`)**: Single files or folders parsed into chapters and sections.
- **Fountain (`.fountain`)**: Automatically parsed into Write scenes, sluglines, and characters.
- **Final Draft (`.fdx`)**: Imports script elements, scenes, scene numbers, and character tags.
- **Scrivener Projects (`.scriv` / XML)**: Import folder hierarchies, synopsis cards, and notes.

---

#### Core data shapes (TypeScript-oriented)

```ts
type ProjectId = string;
type EntityId = string;

interface Project {
  id: ProjectId;
  title: string;
  createdAt: string;          // ISO
  updatedAt: string;
  schemaVersion: number;      // for migrations

  script: ScriptDocument;
  timeline: TimelineDocument;
  storyboard: StoryboardDocument;
  characters: Character[];
  storageConfig: StorageConfig;
  syncConfig?: SyncConfig;
}

interface StorageConfig {
  adapter: "file-system-access" | "opfs";
  rootDirectoryName?: string;
  isFallback: boolean;        // true if running on OPFS fallback
  hasUnmigratedData: boolean;
}

interface ScriptDocument {
  content: string;            // plain text or markdown manuscript
  annotations: ScriptAnnotation[];
  history: ScriptSnapshot[];
}

interface TimelineDocument {
  nodes: EventNode[];
  edges: TimelineEdge[];
}

interface StoryboardDocument {
  scenes: StoryboardScene[];
}

interface Character {
  id: EntityId;
  name: string;
  source: CharacterSource;    // current definition
  history: CharacterVersion[]; // evolution
  relations: CharacterRelation[];
}

interface SnapshotNode {
  id: EntityId;
  projectId: ProjectId;
  parentId: EntityId | null;     // DAG link to previous snapshot
  title: string;                 // commit title (from Ctrl+S modal)
  description?: string;          // optional description/notes
  createdAt: string;             // ISO
  contentHash: string;           // SHA-256 for deduplication
  payload: ProjectSnapshotPayload; // deduplicated content block references or full payload
}

interface ProjectSnapshotPayload {
  script: ScriptDocument;
  timeline: TimelineDocument;
  storyboard: StoryboardDocument;
  characters: Character[];
}

interface SyncConfig {
  provider: "google-drive" | "dropbox" | "none";
  enabled: boolean;
  lastSyncedAt?: string;
  remoteFolderId?: string;
}

interface ExportRequest {
  format: "markdown" | "fountain" | "final-draft" | "pdf" | "docx" | "storyboard-pdf" | "project-bundle";
  includeAnnotations?: boolean;
  includeStoryboard?: boolean;
  includeCharacters?: boolean;
}

interface ImportRequest {
  format: "markdown" | "fountain" | "final-draft" | "scrivener" | "project-bundle";
  sourceData: string | ArrayBuffer;
}
```

---

## 1. Write Module

### feat(write)

#### Current baseline
- Plain `<textarea>` with optional line numbers, word/char count, Spanish placeholder.
- Footer status bar.
- Contextual toolbar actions (line numbers, tagging stub).

#### Required behaviour

**Core editing & Real-Time Autosave**
- Distraction-minimized writing surface.
- Line numbers toggle (already present).
- Live word / character / line counts.
- Preserve existing visual language (serif for body, amber caret, zinc chrome).
- Zero-lag keystroke propagation to Zustand store and parallel non-blocking disk sync.

**Mentions (`@`)**
- Trigger: typing `@`.
- Autocomplete from current project’s `characters` (name matching, multi-word supported).
- On confirm, insert a structured mention, not raw text.
- Stored as annotation:

```ts
interface ScriptAnnotation {
  id: EntityId;
  type: "mention" | "timeline-marker" | "storyboard-marker";
  start: number;          // character offset
  end: number;
  payload: {
    characterId?: EntityId;
    nodeId?: EntityId;
    shotId?: EntityId;
  };
}
```

- Hover → peek card (name + short summary + optional current state).
- Click → navigate to Character Source mode (or focus Graph if last used).
- Context menu: “Open in Graph”, “Show appearances in Timeline”, etc.
- Rename of character must rewrite all matching annotations.

**Timeline & Storyboard linking (lightweight v1)**
- User can create a marker from a selection or caret position that points to an existing or new Timeline node or Storyboard shot.
- Visual indicator in the gutter or subtle underline for linked ranges.
- From the marker: jump to the corresponding Timeline node or Storyboard shot.
- From a Timeline node or Shot: “Open linked script section” jumps back and highlights.

**Future-friendly note**
- The current textarea is sufficient for a first usable version with offset-based annotations.  
- Plan migration path to a rich editor (TipTap / Lexical / ProseMirror) when annotation density or inline rendering becomes painful. Keep the data model annotation-based so the switch is mostly a view change.

#### Toolbar / UI
- Keep existing “Líneas” and “Tagging” buttons.
- Tagging can later open a side panel of active mentions / linked nodes.
- Status bar remains the place for counts, autosave disk status indicator (`Guardado en disco` / `⚠️ Almacenamiento en navegador (OPFS)`), and “Escribiendo…” state.

#### Acceptance criteria (dev)
- [ ] Keystrokes update Zustand store with 0ms UI lag and write to local disk (or OPFS fallback) in background.
- [ ] OPFS fallback mode renders clear warning notice with working `[Vincular carpeta en PC]` migration action.
- [ ] `Ctrl+S` pops up the Snapshot modal rather than standard browser save.
- [ ] Submitting Snapshot modal records title, description, and deduplicated snapshot node in history graph.
- [ ] `@` triggers character autocomplete drawn from live project data.
- [ ] Mentions survive rename of the character.
- [ ] Clicking a mention opens the correct Character view.
- [ ] At least one direction of Write ↔ Timeline / Storyboard marker works.

---

## 2. Timeline Module

### feat(timeline)

#### Current baseline
- Custom pan/zoom canvas (`EditorCanvas`).
- `EventNode` with left/right ports, drag, snap-to-grid.
- Bezier `Edge`s.
- Hard-coded sample nodes; no real project data yet.
- Toolbar stubs: Add Event, Auto layout, Filters, Fit, Snap.

#### Required evolution

**Richer EventNode**

```ts
interface EventNode {
  id: EntityId;
  position: { x: number; y: number };
  title: string;                 // short
  description?: string;          // longer notes
  type: EventType;               // "plot" | "character-beat" | "revelation" | "transition" | ...
  linkedCharacters: LinkedCharacter[];
  storyboardSceneId?: EntityId;  // optional linked storyboard scene
  // optional script link
  scriptRange?: { start: number; end: number } | { markerId: EntityId };
  // optional evolution payload
  causesChange?: {
    characterId: EntityId;
    note: string;                // “at this point…”
  };
}

interface LinkedCharacter {
  characterId: EntityId;
  role?: string;                 // “protagonist”, “witness”, etc.
  stateNote?: string;
}

type EventType = "plot" | "character-beat" | "revelation" | "transition" | string;
```

**Visual rules**
- Node appearance varies by `type` (colour / icon / border).
- Linked characters appear as chips or small avatars on the node.
- Clicking a chip focuses the Character (Source or Graph).
- “Character beat” nodes can create / update an entry in that character’s `history`.

**Interactions to implement**
- Add node from toolbar or from port click (already partially there).
- Drag character from Characters module (or a palette) onto a node → adds to `linkedCharacters`.
- Filters (toolbar): by type, by character, “show only arcs of character X”.
- Fit-to-screen and snap-to-grid remain.
- Auto-layout is optional polish; not blocking.

**Canvas contract**
- Keep the existing hand-rolled pan/zoom + port interaction model.
- Replace hard-coded `initialNodes` / `initialEdges` with live data from `projectStore.timeline`.
- All mutations participate in automatic keystroke/state persistence and Ctrl+S snapshots.

#### Acceptance criteria
- [ ] Nodes are persisted in the Project and restored on load.
- [ ] Node has title, type, description, and linked characters.
- [ ] Linking a character is possible and visible.
- [ ] Filter by character works.
- [ ] A character-beat node can write into that character’s evolution history.
- [ ] Bidirectional jump with Write markers works in at least one direction.

---

## 3. Characters Module

### feat(characters)

#### Goals
- Not classical cards or flat lists.
- Hybrid: Graph overview + Source document for deep work.
- Characters are a living “codebase” that Write, Timeline, and Storyboard reference.
- Evolution is first-class.

#### Modes

**Graph mode (default overview)**
- Spatial canvas of characters (same interaction language as Timeline: pan/zoom, nodes, edges).
- Nodes = characters.
- Edges = typed relations (`CharacterRelation`).

```ts
interface CharacterRelation {
  id: EntityId;
  sourceId: EntityId;
  targetId: EntityId;
  type: string;                 // "family" | "rival" | "secret" | "ally" | ...
  note?: string;
}
```

- Click character → focus / open Source mode.
- Drag to create relations (ports or similar).
- Visual density should stay tool-like, not decorative.

**Source mode**
- Focused document for one character.
- Structured sections (editable):
  - Core (name, role, appearance notes…)
  - Personality / traits
  - Backstory
  - Visual references (later)
  - **Evolution / Appearances** — list of Timeline nodes and Storyboard shots where this character appears or has a `causesChange` entry, plus the notes.
- Version history of the character itself (list of `CharacterVersion`).
- Editing the source creates a new history entry when the change is meaningful.

```ts
interface CharacterSource {
  sections: Record<string, string>;
}

interface CharacterVersion {
  id: EntityId;
  createdAt: string;
  label?: string;
  sourceSnapshot: CharacterSource;
  triggeredByNodeId?: EntityId;
}
```

#### Acceptance criteria
- [ ] Graph shows characters and typed relations.
- [ ] Source mode shows structured content + Evolution list.
- [ ] Evolution list is populated from Timeline character-beats / linked nodes and Storyboard appearances.
- [ ] Edits to Source create history entries.
- [ ] Character is referenceable from Write, Timeline, and Storyboard.
- [ ] No classical card grid or flat list as the primary UI.

---

## 4. Storyboard Module

### feat(storyboard)

#### Goals
- Unified visual script & pacing surface for screenwriters, animators, and visual storytellers (manga / comics / storyboarding).
- Bridge textual action and dialogue with spatial visual composition and temporal duration (animatic pacing).
- Sequence ➔ Scene/Page ➔ Shot/Panel hierarchy.

#### Core data shapes

```ts
interface StoryboardScene {
  id: EntityId;
  title: string;                 // e.g. "INT. DINER - NIGHT" or "Page 14 - Battle"
  type: "screenplay-scene" | "comic-page" | "custom";
  order: number;
  aspectRatio: AspectRatio;      // default aspect ratio for shots in scene
  readingDirection?: "ltr" | "rtl" | "vertical"; // for comic/manga/webtoon pages
  shots: ShotNode[];
}

type AspectRatio = "16:9" | "2.39:1" | "4:3" | "9:16" | "custom";

interface ShotNode {
  id: EntityId;
  sceneId: EntityId;
  order: number;
  title?: string;                // e.g. "Shot 1A"
  
  // Visual framing & camera
  shotType: ShotType;            // "WS" | "MS" | "CU" | "ECU" | "POV" | "OTS" | "Custom"
  cameraMovement: CameraMovement;// "Static" | "Pan" | "Tilt" | "Dolly" | "Tracking" | "Handheld" | "Zoom"
  durationSeconds: number;       // for pacing & animatic playback (e.g. 3.5)
  thumbnailUrl?: string;         // sketch, placeholder, or uploaded board
  
  // Narrative & sound
  actionDescription: string;
  dialogue: ShotDialogue[];
  audioNotes?: string;           // SFX, Foley, music, or onomatopoeia
  
  // Cross-links
  linkedCharacters: EntityId[];  // characters on-screen or speaking
  timelineNodeId?: EntityId;     // associated beat
  scriptRange?: { start: number; end: number };
}

interface ShotDialogue {
  id: EntityId;
  characterId?: EntityId;
  characterName: string;
  text: string;
  type: "dialogue" | "voice-over" | "off-screen" | "caption" | "thought";
}

type ShotType = "WS" | "MS" | "MCU" | "CU" | "ECU" | "POV" | "OTS" | string;
type CameraMovement = "Static" | "Pan" | "Tilt" | "Dolly" | "Tracking" | "Crane" | "Handheld" | "Zoom" | string;
```

#### Modes

**A. Grid / Contact Sheet Mode (Default)**
- Card-based grid organized by Scene/Page.
- Visual frame thumbnail with aspect ratio preview.
- Compact metadata chips (Shot type, camera movement, estimated duration).
- Direct inline editing of Action and Dialogue blocks.
- Drag & Drop reordering of shots within and between scenes.

**B. Split View Mode (Script ↔ Storyboard Sync)**
- Dual-panel layout: Manuscript / Screenplay on the left, Shot cards on the right.
- Clicking a paragraph in the script scrolls to and focuses the matching Shot card.
- Converting script action blocks into new shot cards with one click.

**C. Animatic / Timeline Strip Mode**
- Horizontal sequence timeline where card width reflects `durationSeconds`.
- Transport controls (Play / Pause / Scrub / Loop) to preview visual pacing and scene duration.

#### Acceptance criteria
- [ ] Scenes and Shots persist in the Project model and participate in snapshots.
- [ ] Shot cards support customizable aspect ratios and camera metadata.
- [ ] Dialogue blocks in shots support `@` character mentions and link to Character records.
- [ ] Reordering shots via drag and drop updates sequence order cleanly.
- [ ] Animatic timeline calculates total scene duration accurately.

---

## 5. Cross-module Connections

### feat(links)

This is not a separate screen; it is the contract that makes the four modules a unified system.

| Direction                 | Mechanism                              | Behaviour |
|---------------------------|----------------------------------------|-----------|
| Write → Character         | `@` mention + annotation               | Autocomplete, hover peek, click → Source/Graph |
| Write → Timeline          | Marker / scriptRange on EventNode      | Jump both ways, visual indicator |
| Write → Storyboard        | Marker / scriptRange on ShotNode       | Split view sync, jump both ways |
| Timeline → Character      | `linkedCharacters` + chips             | Click chip → Character; filter canvas by character |
| Timeline → Character evo  | `causesChange` on node                 | Writes into `Character.history` |
| Timeline → Storyboard     | `storyboardSceneId` on EventNode       | Jump to corresponding scene/page storyboard |
| Storyboard → Character    | `linkedCharacters` & `ShotDialogue`    | Tracks appearances and dialogue history in Source |
| Storyboard → Timeline     | `timelineNodeId` on ShotNode           | Jump to event beat in timeline canvas |
| Character → Timeline      | Appearances list in Source             | Jump to node(s) |
| Character → Storyboard    | Shot appearances list in Source        | Jump to shot(s) |
| Character → Character     | `relations` in Graph                   | Typed edges |

All references must use stable `EntityId`s, never display names, so renames stay consistent.

---

## 6. Shared Shell & Navigation

### feat(shell)

Already present and should be preserved:
- Left floating `MenuBar`: Dashboard · Write · Timeline · Storyboard · Characters · Settings.
- Contextual `TopToolbar` that changes per route.
- Dark zinc + amber visual language.
- Layout that keeps the active module full-height under the toolbar.

#### State ownership
- `uiStore` → presentation only (snap, colours, line numbers, active storyboard view mode, snapshot modal open/close).
- `projectStore` → all durable content, local file handle, storage adapter state, history DAG, and sync status.

---

## 7. Implementation Order (recommended)

1. **feat(storage & autosave)** – Project model + Zustand project store + File System Access API (Primary) & OPFS (Fallback with UI Warning/Migration) + Ctrl+S Snapshot modal & DAG history.
2. **feat(export-import)** – Exporters (Markdown, Fountain, FDX, PDF, DOCX) and importers (Fountain, Scrivener, FDX, Markdown folders).
3. **feat(write)** – Wire existing editor to project store; add annotation layer + `@` autocomplete.
4. **feat(timeline)** – Replace hard-coded nodes with live data; enrich EventNode shape; character linking + filters.
5. **feat(storyboard)** – Scene/Shot data model; grid view; script sync split view; animatic duration preview.
6. **feat(characters)** – Graph + Source dual mode; relations; evolution list fed by Timeline and Storyboard.
7. **feat(links)** – Close the loops (markers, chips, jumps, rename propagation).
8. **feat(sync)** – Background snapshot sync with Google Drive and Dropbox.

---

## 8. Out of scope for this version

- Real-time Google Docs-style simultaneous multi-cursor typing (OT/CRDT). Local-first snapshot sync is the chosen paradigm.
- Full git command-line interface (version control is abstracted through the Ctrl+S Snapshot modal & history DAG).
- AI auto-generation of entire scripts or art.
- Classical character card grids or spreadsheet views.
- Mobile-first redesign (desktop tool density is intentional).

---

## 9. Open decisions (do not invent silently)

- Exact set of default `EventType` values.
- Exact set of default relation types.
- Exact set of default `ShotType` and `CameraMovement` options.
- OAuth token storage format for Google Drive and Dropbox (local encrypted storage vs session).
- Default PDF template layouts for Screenplay vs Storyboard Contact Sheet.

---

*End of technical specification.*  
Implement against the data shapes and acceptance criteria above. When in doubt, prefer the spatial, reference-based model over isolated CRUD screens.
