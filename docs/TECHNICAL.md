# WriteBuilder – Technical Feature Specification

**Every word can connect to the author's narrative universe.** Write owns the text. A writer can finish a manuscript without links or connect a single phrase to a character, an event and several panels.

The [interface inventory](UI_definition.md) describes the current application. Write and Timeline keep edits in memory. Work Manager, Characters, Storyboard and Settings are placeholders. Persistence and versioning are planned.

This specification defines the target behavior for Next.js App Router, React 19, TypeScript, Tailwind CSS 4, Zustand and Lucide. Preserve the Write editor, node canvas, navigation and visual language. Writers can start without a project wizard, mandatory editor mode or permanent inspector.

| Authoritative data | Owner | Derived from that data |
| --- | --- | --- |
| Documents, hierarchy, anchors and annotations | Write | Reading order, excerpts and manuscript appearances |
| Events, choices and transitions | Timeline | Chronology and possible routes |
| Entities, aliases, relationships and state changes | Characters | Relationship map, continuity and narrative bible |
| Visual sequences, panels, shots and adapted dialogue | Storyboard | Contact sheets, timing and source references |
| Tags, profiles, assets and versions | Project | Cross-module queries, comparisons and exports |

A confirmed edit updates the owning records together. Refresh affected lookups from that revision and queue it for autosave. Backlinks, search results and rendered outputs are rebuildable.

---

## 0. Shared Project Model, Storage & Synchronization

### feat(storage) / feat(versioning) / feat(sync) / feat(export-import)

#### Goals

- Keep editing responsive and autosave the working draft locally, including offline.
- Use a linked folder when available and browser storage for projects started without one.
- Let writers record, compare and recover immutable project versions through the UI.
- Support optional background synchronization, portable backups and the export formats below.

### Local storage and OPFS

Both adapters use the same project layout, autosave queue and version format. Browser APIs run on the client. Each project has one active writer and one active storage location.

| Location | Selection | Reopening |
| --- | --- | --- |
| Local folder (primary) | The writer chooses a folder through [showDirectoryPicker()](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker) with read/write access. | Recheck access before writing. If needed, ask the writer to reconnect and verify the project ID. |
| [Origin Private File System (OPFS)](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) | For a new project without a linked folder, open `navigator.storage.getDirectory()` and use `projects/<projectId>/` under that root. | Discover projects by their manifests and reopen the last active browser project on the same origin and browser profile. |

Keep a local record of the active location per project. If a linked folder becomes inaccessible, preserve pending edits and offer reconnection or export. Never silently resume from an old OPFS copy. If neither adapter is writable, label the session **In memory only**, warn before leaving and offer a download.

#### Project layout

```text
Project/
├── assets/
├── .writebuilder/
│   ├── project.json
│   ├── timeline.json
│   ├── characters.json
│   ├── storyboard.json
│   └── snapshots/
│       ├── index.json
│       ├── versions/
│       │   └── <versionId>.json
│       └── objects/
│           └── <hash-prefix>/
│               └── <hash>
└── documents/
    ├── 01.md
    └── 02.md
```

Markdown files hold the working text. The project manifest (`project.json`) stores identity, schema version, title, timestamps, tags and the document hierarchy. Each document entry records its stable ID, relative path, profile, locale, anchors and annotations.

The entity catalog, relationship records and map positions live in `characters.json`. Store binary files under `assets/`. Keep device permissions, folder handles and sync credentials outside portable content.

#### Browser storage and migration

Show **Stored in this browser** while OPFS is active. Warn that clearing site data or browser eviction can remove the project. Always offer a project backup, even when the browser lacks a folder picker.

Where supported, check quota and usage with `navigator.storage.estimate()` and request persistent storage with `navigator.storage.persist()`. Keep the warning visible if the browser denies the request.

1. From **Link to local folder**, request read/write access through the picker. Require an empty destination to avoid overwriting existing files.
2. Pause project mutations, drain pending writes and capture the current draft and history index.
3. Copy the entire project, including assets, version records and referenced objects. Verify relative paths and SHA-256 hashes against the source, then reopen and validate the destination index.
4. Only after verification, switch the active location to the folder and resume editing. Keep the inactive browser copy until the writer explicitly confirms deletion.
5. On cancellation, permission failure, insufficient space or verification failure, keep OPFS active and resume editing there. Identify any partial destination and offer retry in an empty folder.

### Draft autosave

Each edit updates Zustand immediately and queues a local write, including paste, undo, input method composition results and changes outside Write. Serialize writes per project. Coalesce pending revisions only when the newer revision includes all earlier changes. Autosave never creates a version.

Show **Saving**, **Saved** or **Save failed** alongside the location. Report **Saved** only when all writes for the latest revision have completed. Keep failed changes in memory and offer retry or export. An abrupt close can lose pending edits.

For multi-file updates, stage the new files and retain the previous complete revision until publication succeeds. Record a recovery journal with the affected paths and expected hashes before replacing working files.

On restart, finish a verified staged revision or recover the previous complete revision before accepting edits. If neither validates, preserve the files and offer recovery from a verified version or backup.

### Version control

#### Recording a version

`Ctrl+S` opens the snapshot dialog. Require a nonblank title and allow an optional description and revision purpose (e.g. structure, continuity, dialogue, localization or copyedit). Canceling leaves the draft and history intact. On confirmation, capture one consistent project revision and flush its pending writes. Later edits belong to the next draft.

History is a single ordered sequence. The first version has a null `parentId`. Each subsequent version references the latest published version. Version 1 and every 50th version (50, 100, …) contain full checkpoints. The interval is configurable per project. Intermediate versions store document deltas against their immediate predecessor.

#### Word and whitespace deltas

Tokenize each document independently. All strategies preserve case, accents, punctuation, Unicode representation, tabs and repeated or trailing spaces. Emit each space (U+0020) and tab separately. Preserve CR, LF and CRLF as distinct line breaks, with CRLF as one unit. Concatenating tokens must reproduce the exact source.

| Strategy | Boundaries inside each remaining run |
| --- | --- |
| `whitespace` (default) | Keep the entire run together, including punctuation. |
| `linguistic` | Use locale-aware word boundaries for languages such as Japanese or Chinese. Attach punctuation to the preceding word, or the next when leading. |
| `grapheme` | Use extended grapheme clusters when reliable word boundaries are unavailable. |

Record the strategy, locale and segmenter version per document in each snapshot. For linguistic and grapheme modes store the ordered UTF-8 token lengths with full text.

Replay deltas against the parent's saved tokens, retaining inserted tokens verbatim. Never resegment historical text during replay. A strategy, locale or segmenter change starts a full record for that document. For comparison across strategies, tokenize both reconstructed texts with the same comparison settings.

Use Myers diff on the token sequences for both storage and comparison. Line numbers are a display preference only. Combine adjacent operations of the same kind. `KEEP` copies and consumes a count of source tokens, `DELETE` consumes without copying and `INSERT` emits literal tokens without consuming input. A replacement deletes then inserts.

```text
V1  El bosque era oscuro.
V2  El bosque era muy oscuro.

KEEP   6             ["El", " ", "bosque", " ", "era", " "]
INSERT ["muy", " "]
KEEP   1             ["oscuro."]
```

The lists beside `KEEP` illustrate the copied text. Store only the count. Reject invalid counts, reads beyond the source and operations that leave source tokens unconsumed. Compare arbitrary versions by reconstructing each and running the same diff. Make changed whitespace visible in the comparison.

#### Objects, publication and recovery

- Store immutable objects by SHA-256 of their exact bytes. Use the first two hexadecimal digits as the directory prefix and the full digest as the filename. Encode text in UTF-8 and serialize JSON deterministically with sorted object keys and preserved array order. Reuse identical objects.
- Each version references a complete ordered document manifest. Match documents by ID across renames and moves. Store full text for checkpoints and new documents, a delta for changed documents and an unchanged marker for inherited text. Omit deleted documents from that version.
- Reference anchors and annotations, project metadata, timeline, characters, storyboard and assets by hash so unchanged data is shared.
- Write and verify objects first, then the immutable version record. Publish the updated ordered index last, retaining the previous valid index until completion. On failure, keep the previous history visible and offer retry. Unindexed records are incomplete writes.
- To read a version, load the nearest checkpoint at or before it and replay subsequent manifests in order. Verify parent links, object hashes and each resulting document hash. Stop on missing or corrupt data, identify the affected version and offer a verified checkpoint or backup. Never overwrite a draft during reconstruction.

#### Preview and restore

History lists titles, dates and descriptions. Preview any version read-only or compare two versions or a version and the draft. Show added and removed documents and identify changed modules alongside text differences.

**Restore as draft** asks before replacing unversioned edits, including autosaved changes. Canceling preserves the draft. Confirming loads the verified content through autosave and keeps the active location, sync settings and history intact.

Only a subsequent confirmed `Ctrl+S` appends a version. Its parent is always the latest entry, even after restoring an older draft.

### Cloud synchronization (Google Drive and Dropbox)

When enabled, compare ordered version IDs and record hashes after publication or reconnection. If one history is an exact prefix of the other, transfer missing records and objects in the background and verify them before publishing the extended index. Remote updates leave the working draft untouched.

If the histories diverge, pause synchronization and offer to save the remote project as an independent copy with its own local identity and sync disabled. Preserve both originals. Recheck the remote index before publishing to avoid overwriting concurrent updates.

---

### Export & Import Engine

#### Export formats

- **Markdown (`.md`)**: Clean raw text with frontmatter metadata and companion folder bundles (compatible with Obsidian, Logseq, iA Writer, Typora).
- **Screenplay Formats**
  - **Fountain (`.fountain`)**: Plain-text screenplay standard for screenwriters.
  - **Final Draft XML (`.fdx`)**: Industry standard for film and television production.
- **Document Formats**
  - **PDF (`.pdf`)**: Formatted manuscript, standard screenplay layout, or multi-panel Storyboard Contact Sheets.
  - **Word, OpenDocument and EPUB (`.docx`, `.odt`, `.epub`)**: Formatted manuscripts for editors and publishers.
- **Storyboard / Comic Exports**
  - Printable Storyboard PDF sheets with shot thumbnails, camera directions, and dialogue.
  - CSV / JSON Shot Lists for production budgeting and animatic pipelines.
  - Compressed image archive (`.zip`) containing individual frame renders.
- **Interactive and localized scripts**: JSON for route definitions and CSV for dialogue keyed by source ID and locale.
- **Project Backup (`.writebuilder` / `.json`)**: Full bundle containing the complete working draft, profiles, anchors, entity catalog, relationship map, Timeline, Storyboard, assets, the ordered index, version records and all referenced objects.

#### Import formats

- **Project bundle**: Validate the manifest, ordered history and referenced objects before opening in a separate location. Preserve the existing project on failure.
- **Markdown Vaults / Files (`.md`)**: Single files or folders parsed into documents and sections.
- **Fountain (`.fountain`)**: Automatically parsed into Write scenes, sluglines, and characters.
- **Final Draft (`.fdx`)**: Imports script elements, scenes, scene numbers, and character tags.
- **Scrivener Projects (`.scriv` / XML)**: Import folder hierarchies, synopsis cards, and notes.

---

### Core data shapes (TypeScript-oriented)

```ts
type ProjectId = string;
type EntityId = string;

interface Project {
  id: ProjectId;
  title: string;
  createdAt: string;          // ISO
  updatedAt: string;
  schemaVersion: number;      // for migrations

  documents: NarrativeDocument[];
  profiles: FormatProfile[];
  timeline: TimelineDocument;
  storyboard: StoryboardDocument;
  characters: EntityCatalog;
  tags: Tag[];
  assets: Record<EntityId, { path: string; hash: Hash }>;
  storageConfig: StorageConfig;
  syncConfig?: SyncConfig;
}

interface StorageConfig {
  adapter: "file-system-access" | "opfs" | "memory";
  rootDirectoryName?: string;
  hasRetainedOpfsCopy: boolean;
  saveState: "pending" | "saved" | "failed" | "unavailable";
}

interface DocumentMeta {
  id: EntityId;
  parentId: EntityId | null;
  order: number;
  kind: string;
  title: string;
  path: string;
  profileId?: EntityId;
  locale: string;
  translationOf?: EntityId;
  sourceTextHash?: Hash;
  segmentation: "whitespace" | "linguistic" | "grapheme";
  segmenterVersion: string;
}

interface NarrativeDocument extends DocumentMeta {
  content: string;
  anchors: Anchor[];
  annotations: AnnotationLink[];
}

interface Tag {
  id: EntityId;
  name: string;
}

interface TimelineDocument {
  nodes: EventNode[];
  edges: TimelineEdge[];
  entryIds: EntityId[];
  variables: Record<string, Value>;
}

interface StoryboardDocument {
  sequences: { id: EntityId; title: string; scenes: StoryboardScene[] }[];
}

interface EntityCatalog {
  entities: NarrativeEntity[];
  relations: EntityRelation[];
  changes: StateChange[];
  mapPositions: Record<EntityId, { x: number; y: number }>;
}

type Hash = string; // SHA-256 hex
type Token = string; // one exact segment
type DeltaOp =
  | { op: "KEEP" | "DELETE"; count: number }
  | { op: "INSERT"; tokens: Token[] };

interface SnapshotIndex {
  projectId: ProjectId;
  checkpointInterval: number; // default 50
  versions: { id: EntityId; recordHash: Hash }[]; // oldest first
}

interface SnapshotNode {
  id: EntityId;
  projectId: ProjectId;
  parentId: EntityId | null;
  title: string;
  description?: string;
  createdAt: string; // ISO
  purpose?: string;
  checkpoint: boolean;
  payload: ProjectSnapshotPayload;
}

type DocumentSnapshot = DocumentMeta & {
  annotationsHash: Hash; // anchors and outgoing annotations
  textHash: Hash; // reconstructed UTF-8 text, also the object key for full text
} & (
  | { storage: "full"; tokenLengthsHash?: Hash }
  | { storage: "delta"; deltaHash: Hash } // object containing DeltaOp[]
  | { storage: "unchanged" }
);

interface ProjectSnapshotPayload {
  metadataHash: Hash; // project fields, profiles and shared tags
  documents: DocumentSnapshot[];
  timelineHash: Hash;
  storyboardHash: Hash;
  charactersHash: Hash;
  assets: Record<EntityId, { path: string; hash: Hash }>;
}

interface SyncConfig {
  provider: "google-drive" | "dropbox" | "none";
  enabled: boolean;
  lastSyncedAt?: string;
  remoteFolderId?: string;
}

interface ExportRequest {
  profileId?: EntityId;
  documentIds?: EntityId[];
  locale?: string;
  format: "markdown" | "fountain" | "final-draft" | "epub" | "odt" | "csv" | "json" | "zip" | "pdf" | "docx" | "storyboard-pdf" | "project-bundle";
  includeAnnotations?: boolean;
  includeStoryboard?: boolean;
  includeCharacters?: boolean;
}

interface ImportRequest {
  format: "markdown" | "fountain" | "final-draft" | "scrivener" | "project-bundle";
  sourceData: string | ArrayBuffer;
}
```

#### Acceptance criteria (planned storage and history)
- [ ] Paste, undo and edit offline. Reopen the latest completed draft with no extra versions. Simulate interrupted writes and verify recovery of a complete revision.
- [ ] Reopen two OPFS projects independently. Simulate quota exhaustion and revoked folder access. Pending edits remain exportable and the UI never reports a failed write as saved.
- [ ] Migrate a browser project and compare all files and history. Cancel, select a nonempty folder or interrupt copying and verify OPFS remains active. Successful migration retains the original until confirmed deletion.
- [ ] Cancel the snapshot dialog and reject an empty title. Confirm a valid title with or without notes and verify exactly one new entry.
- [ ] Round-trip insertions, deletions and replacements, including empty documents, punctuation, accents, repeated spaces, tabs, mixed line endings and trailing whitespace. Changing only a space highlights only that token.
- [ ] Replay Spanish, Japanese, Chinese, mixed-script and emoji changes after switching segmenters. Verify exact source hashes without loading the original segmenter.
- [ ] Reconstruct every version through version 51, including document moves, additions and removals. Verify checkpoints at 1 and 50 and object reuse for identical data.
- [ ] Interrupt publication or corrupt a delta. Verify the preceding valid history remains readable and failed reconstruction leaves the draft intact.
- [ ] Restore V1 while V3 is latest. Cancel once to preserve edits, then confirm and verify history still ends at V3. Confirming `Ctrl+S` creates V4 with V3 as parent.
- [ ] Round-trip a project backup. Sync matching prefixes without replacing the draft. Divergent histories pause sync and allow a separate copy.

---

## 1. Write Module

### feat(write)

#### Current baseline
- Plain `<textarea>` with optional line numbers, word/char count, Spanish placeholder.
- Footer status bar.
- Contextual toolbar actions (line numbers, tagging stub).

#### Required behavior

**Core editing & Real-Time Autosave**
- Distraction-minimized writing surface.
- Line numbers toggle (already present).
- Live word / character / line counts.
- Keep the serif text, coral caret and dark Kilyxe surfaces.
- Immediate Zustand updates and ordered background autosave.

**Write-first workflow**

Writers can draft, revise, autosave and version an entire manuscript without creating a node, character or shot. A passage can reference an existing planning node or be linked later during revision. Moving a node on the Timeline canvas never rearranges prose. Write owns the manuscript and its annotations. The other modules own their respective entities.

### Documents and format profiles

Start with one untitled document. Any document can contain text and ordered children. Use stable IDs, acyclic parent links and unique relative Markdown paths. Moving a document changes its parent and sibling order while retaining its anchors. A chapter, episode, quest, page, treatment or custom unit uses this same contract.

Keep author organization separate from delivery. Resolve an explicit export order first, otherwise traverse the hierarchy in sibling order with parents before children. A project may combine profiles. Use the requested export profile, otherwise inherit the nearest document or ancestor profile, falling back to General.

```ts
interface FormatProfile {
  id: EntityId;
  kind: string;
  direction: "ltr" | "rtl" | "vertical-rl" | "vertical-lr";
  metric: "words" | "characters" | "pages";
  rules: Record<string, string>;
}
```

| Profile | Writing and delivery conventions |
| --- | --- |
| General, novel, light novel, web novel | Free prose, chapters, serialized installments, illustrations, ruby readings and emphasis. Markdown, EPUB, DOCX or PDF. |
| Screenplay, film, anime | Scene headings, action, speaker cues and dialogue. Apply the chosen script conventions at export to Fountain, FDX or PDF. |
| Television and series | Season, episode and optional act hierarchy. Export individual scripts or a selection with shared continuity. |
| Manga and comics | Pages, reading order, panel descriptions, balloons and sound effects. Produce a panel script or dialogue list. |
| Webtoon | Continuous vertical sequence and spacing. Export sections without changing panel identity. |
| Game narrative and visual novel | Quests, dialogue, choices, variables, visual cues and endings. Export structured JSON or dialogue CSV with stable IDs. |

Profiles guide formatting and validation. Assign block roles such as heading, action, dialogue or caption to anchored ranges. Preserve unknown roles on import and report unsupported formatting before export. Never rewrite prose to adapt it automatically.

Keep locale, writing direction, panel reading order and segmentation independent. Allow custom profiles. Record ruby readings and emphasis on anchors so plain text remains readable. Allow IME composition to finish before interpreting triggers. Use profile-aware word or character counts and compute page counts only for a defined layout.

**Localization.** A translation is a separate document with its own text, anchors, locale and profile. Record the source document ID and its text hash at translation time. Align passages through explicit anchor links, allowing splits and combinations.

Flag changed sources for review without overwriting translations. Export the selected locale and report missing translations. Compare and restore translations through the same project versions.

### Inline references

Use the existing Write view and Timeline canvas. These actions require no additional screen, sidebar or toolbar control.

| Trigger | Target or action | On explicit confirmation |
| --- | --- | --- |
| `@Elena` | Character | Insert the visible name and attach a mention. |
| `#Traición` | Project tag | Apply the tag to the saved selection or the caret as a point annotation. Consume the query. |
| `[[La carta]]` | Internal reference to a Timeline node, Storyboard shot, entity, document or passage | Link the selection, or insert the chosen title as linked text at the caret. |
| `/` | Write action | Invoke an existing action such as tagging a passage or linking a node. The action itself creates no reference. |

Keep typed text literal until confirmation. Escape, unmatched queries and ordinary Markdown such as `# Heading` never create links. Preserve the original selection when invoking a command on selected text.

Treat the confirmed edit and annotation as a single undo step. Disambiguate targets by kind and context before linking. A writer can also link existing words without changing their spelling.

**Tagging and the Timeline node view**

Select a passage in Write and open **Tagging** to apply or remove one or more project tags. With no selection, show the tags at the caret and let the writer browse their uses. The Timeline node inspector uses the same picker and catalog. Creating or renaming a tag in either place updates both views.

For example, tag a paragraph and two events with “The missing key”. Selecting that tag shows the matching passages and nodes. Choosing a result highlights the passage or focuses the node. Sharing a tag groups related material without creating direct links between every pair. Use an anchor reference to link a specific passage to a specific event.

**Character and inline autocomplete**

- Use the **Character** action to search the project's characters at the current insertion point. Typing `@` at the start of text or after whitespace or opening punctuation opens the same picker inline. An address like `ana@example.org` stays literal.
- Match multi-word names as the writer types. Show a short identifying detail for duplicate names. Arrow keys move through matches, Enter or a click confirms, and Escape dismisses the picker without altering the text. Leave unmatched input intact.
- Confirming `@Ana M` for Ana María replaces the query with `Ana María` and records her ID on that range. The Character action inserts the same name and annotation at the saved selection. Return focus just after the name. Plain Markdown contains only the visible prose.
- Hover for a brief character summary. Open a mention to inspect its Source or Graph. From Characters, select a manuscript appearance to reopen the document and highlight the mention.
- Match canonical names and aliases. When linking “her brother” to Marcos, keep those exact words. A rename updates only mentions explicitly bound to the canonical name. Keep aliases, free wording, translations and published versions intact.

### Persistent anchors and overlapping references

```ts
interface Anchor {
  id: EntityId;
  start: number; // inclusive UTF-16 offset in this document
  end: number;   // exclusive, equal to start for a point
  quote: string;
  before: string;
  after: string;
  status: "resolved" | "unresolved";
}

type Target = {
  kind: "entity" | "relation" | "event" | "shot" | "document" | "anchor" | "tag";
  id: EntityId;
};

type AnnotationLink = { id: EntityId; anchorId: EntityId } & (
  | { kind: "reference"; target: Target; label: "canonical" | "literal" }
  | { kind: "block"; role: string; speakerId?: EntityId }
  | { kind: "ruby" | "emphasis"; value: string }
);
```

Each anchor belongs to one document and has a project-wide ID. One anchor can carry multiple links. Nested and overlapping anchors are valid. A whole paragraph may point to two panels while a single word links to a character and a prop. Removing one association preserves the others.

- Transform ranges in the same edit as the text. Shift following ranges, include interior insertions and exclude insertions exactly outside the span. Never split a grapheme. Preserve identities on explicit moves and allocate fresh IDs for copies.
- Refresh the quote and nearby context after edits. Direct edits to a bound name switch it to literal wording. If its text disappears, mark the range unresolved. Explicit unlinking removes the chosen link.
- After an external edit, verify the saved range and context. Recover a displaced span only from a unique quote and context match. For point anchors use both neighbors. Keep ambiguous or missing matches unresolved and exclude them from confirmed appearances.
- Treat text and reference updates as one undo and autosave unit. Resolve positions from anchors independently of VCS token counts. A restored snapshot uses its own anchor records.

#### Toolbar / UI
- Preserve the Write layout and its **Líneas** and **Tagging** controls. Expose character lookup through `@`. Preserve the selection and scroll position while a picker is open.
- Show counts, typing activity, storage location and save status in the status bar. Offer **Link to local folder** when supported and **Export backup** for browser projects.

#### Acceptance criteria (Write)

- [ ] Move an episode containing nested, overlapping anchors. Check that all links survive. Duplicate the same wording externally and verify ambiguous recovery requires review.
- [ ] Complete Japanese IME input, add a ruby reading and export in vertical layout. Verify the original text and linked IDs survive.
- [ ] Translate one passage into two linked passages. Revise the source and verify the translation is flagged and remains unchanged.
- [ ] Tag a passage and a node from either picker. Rename the tag and navigate to both results. Removing one assignment leaves the other intact.
- [ ] **Character** and `@` resolve the same multi-word name to the same ID. Escape, unmatched text and email addresses preserve the prose.
- [ ] Edit before a tagged mention, undo, reload and restore a snapshot. Verify the highlighted text, tag catalog and character IDs correspond to the selected revision.
- [ ] Rename a character and verify linked mentions still resolve.
- [ ] Click a mention and verify that Characters opens the correct record.
- [ ] Confirm each inline trigger, undo it and verify both prose and references. Cancel each trigger and verify no link was created. Markdown headings remain intact.
- [ ] Write and save a chapter without nodes. Later link two passages to the same node and return to each from its backlinks. Repeat with a Storyboard shot.

---

## 2. Timeline Module

### feat(timeline)

#### Current baseline

The [Timeline canvas](UI_definition.md#timeline) starts with two sample nodes joined by a Bézier curve. Writers can pan, zoom, drag nodes and use the left and right ports to add or connect events. Snap works. Add Event, Auto layout, Filters and Fit currently log clicks only.

### Planning and reverse outlining

Use the same pan, zoom, snap, fit, drag and port interactions for both workflows. A writer may plan an event and link it later, or select an existing passage in Write and create a linked node during revision. Keep the passage in Write. The event title and synopsis remain independently editable.

| Dimension | Authority |
| --- | --- |
| Writing organization | Document hierarchy and sibling order |
| Audience order | Ordered delivery selection and passage positions |
| Story chronology | Explicit event time or relative order, including simultaneous events |
| Canvas placement | Node coordinates |
| Interactive progression | Enabled transitions for the current route |
| Screen time | Timed Storyboard shots |

Dragging nodes never changes chronology, routes or the manuscript. An earlier event can be revealed late and linked from multiple episodes. Unknown chronology stays unspecified.

```ts
type Value = string | boolean | number;
interface EventNode {
  id: EntityId;
  position: { x: number; y: number };
  title: string;
  description?: string;
  type: string; // event, scene, beat, revelation, decision, dialogue, condition, outcome, custom
  chronology?: number;
  tagIds: EntityId[];
  linkedCharacters: { characterId: EntityId; role?: string; stateNote?: string }[];
  storyboardSceneId?: EntityId;
}

interface TimelineEdge {
  id: EntityId;
  sourceId: EntityId;
  targetId: EntityId;
  kind: "next" | "causes" | "requires" | "reveals" | "foreshadows" | "parallel"
      | "choice" | "alternative" | "returns-to";
  label?: string;
  when?: { variable: string; equals: Value }[];
  set?: Record<string, Value>;
}
```

**Interactive stories.** Only `next`, `choice`, `alternative` and `returns-to` advance a route. Other edges describe narrative relationships.

Declare starting variables and entry nodes in Timeline. Test all conditions against the current state and apply assignments only on the chosen transition. Support loops, converging routes and multiple endings. Keep traversal state separate from authored defaults.

Report dangling edges, undeclared variables, type mismatches and unreachable nodes from declared entries. Never execute author-supplied code. A route has no effect on VCS ancestry.

**Plot threads.** Reuse the Write tag picker on nodes. Filter by type, participant or tag. For a tag such as “Missing key”, collect tagged passages in reading order and related events in chronology, retaining events without text. Direct links and tag membership remain independent. Open a passage from a node, or focus its node from Write.

#### Acceptance criteria

- [ ] Draft an episode, link two passages to a new revelation and place it earlier in chronology. Move the node and verify both text and reading order are unchanged.
- [ ] Trace a tagged subplot across episodes and filter it by character. Reopen the project and verify node positions, ports and links.
- [ ] Test a choice with two outcomes, a return loop and a common ending. Check that one route cannot change another route's state or create a project version.

---

## 3. Characters Module

### Shared entities and Source

Characters owns a project-wide catalog. Support characters, locations, objects, organizations, creatures, concepts, abilities, factions and custom kinds. Source is the editable record for identity, names, appearance, role, personality, backstory, visual references and author-defined properties.

A character is an entity of kind `character`. All dialogue, participation and mention IDs resolve against this catalog.

```ts
interface NarrativeEntity {
  id: EntityId;
  kind: string;
  name: string;
  aliases: { text: string; locale?: string }[];
  sections: Record<string, string>;
  properties: Record<string, Value>;
  assetIds: string[];
}

interface EntityRelation {
  id: EntityId;
  sourceId: EntityId;
  targetId: EntityId;
  type: string;
  direction: "directed" | "symmetric";
  note?: string;
  fromEventId?: EntityId;
  untilEventId?: EntityId;
  evidenceAnchorIds: EntityId[];
}

interface StateChange {
  id: EntityId;
  entityId: EntityId;
  eventId: EntityId;
  property: string;
  value: Value;
  evidenceAnchorIds: EntityId[];
}
```

### Character relationship map

Use the planned Characters Graph mode for the map and Source for details. Start with characters and allow linked entities as context. Display one node per entity ID. Persist its canvas position independently of Timeline. Selecting a node opens its Source. Following an appearance or relationship citation returns to the exact passage in Write.

- Connect two characters through their ports. Assign a type, direction, optional note, event interval and supporting passages. Allow multiple distinct bonds between the same people. Reject duplicate records with the same endpoints, direction, type and interval. Treat reversed endpoints as equivalent for symmetric bonds.
- Store each relationship once. A directed link such as “mentors” has an outgoing and an incoming reading. A symmetric link such as “siblings” is visible from either person. Shared tags and co-appearance never establish a bond automatically.
- Focus on one character's connections, filter by type or event and trace a connection to its sources. Editing either endpoint's view updates the same record. Removing a bond preserves the people and cited prose. Flag missing endpoints for repair.
- Keep past bonds when a relationship changes. For example, Elena and Marcos remain siblings while their alliance ends at the betrayal. Record the end of the alliance and start a separate rivalry at that event. Earlier scenes still resolve to the earlier map.

### Evolution, knowledge and continuity

Separate revisions of an author's text from changes inside the story. Source history compares entity records in project versions. In-world evolution starts from initial properties and applies explicit changes at events, including acquired knowledge. Mentioning a secret does not establish that every participant knows it.

For a chosen event, apply changes through that point in chronological order, or in visited order for an explicit interactive route. Relationship intervals include their start and exclude their end. Omitted bounds are open.

Keep conflicting or unordered changes indeterminate until the writer resolves them. Avoid revealing later facts in earlier contexts. Present authored facts separately from textual mentions and scene participation.

**Narrative bible.** Derive a project or episode reference from Source records, aliases, relations, episode summaries, timelines, visual references and linked passages. Use the requested version and event context. Keep the underlying records editable in their owning modules. Rebuild the bible after restore.

**Unlinked mentions.** Find possible names and aliases in unlinked prose. Keep candidates separate from backlinks. Confirm the intended entity before creating an annotation, especially for duplicate names, pronouns and translated aliases.

#### Acceptance criteria

- [ ] Link “her brother” and a localized alias to the same character. Rename the character and verify literal wording and earlier versions survive.
- [ ] Create a directed mentorship and symmetric sibling bond. Verify direction, duplicate prevention, filtering, map layout persistence and navigation to evidence in Write.
- [ ] Compare the map and knowledge before and after a betrayal, then on a route that skips it. Restore an earlier version and verify the bible, map and citations together.
- [ ] Remove a relationship and confirm its cited text and characters remain. Delete an endpoint and verify the unresolved record cannot attach to a namesake.

---

## 4. Storyboard Module

### feat(storyboard)

### Visual adaptation

A sequence contains scenes, pages or continuous strips. A visual unit may exist before its source text. Connect many passages to one visual unit or distribute one passage across several units through Write anchors. Preserve the text when a unit moves or is removed.

| Medium | Unit and order | Delivery checks |
| --- | --- | --- |
| Film and animation | Shots or cuts in playback order | Sum known durations and identify untimed units. |
| Comics and manga | Panels in authored reading order | Keep page breaks, balloon order and left-to-right or right-to-left direction. |
| Webtoon | Panels and vertical gaps | Preserve spacing and reading order across export slices. |
| Visual novel and games | Background, character and dialogue cues | Resolve the associated Timeline event on the selected route. |

Dialogue can quote a source anchor, use authored text, or preserve an adaptation alongside its source. Require an anchor or adapted text. Prefer the adaptation when present. Flag a missing source and retain any adaptation. Editing the storyboard must never silently replace the manuscript.

### Core data shapes

```ts
interface StoryboardScene {
  id: EntityId;
  title: string;                 // e.g. "INT. DINER - NIGHT" or "Page 14 - Battle"
  type: "screenplay-scene" | "comic-page" | "vertical-strip" | "visual-novel" | "custom";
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
  kind: "shot" | "cut" | "panel" | "cue";
  verticalGap?: number;
  assetIds: EntityId[];
  shotType?: ShotType;            // "WS" | "MS" | "CU" | "ECU" | "POV" | "OTS" | "Custom"
  cameraMovement?: CameraMovement;// "Static" | "Pan" | "Tilt" | "Dolly" | "Tracking" | "Handheld" | "Zoom"
  durationSeconds?: number;       // for pacing & animatic playback (e.g. 3.5)
  thumbnailAssetId?: EntityId;

  // Narrative & sound
  actionDescription: string;
  dialogue: ShotDialogue[];
  audioNotes?: string;           // SFX, Foley, music, or onomatopoeia

  // Cross-links
  linkedCharacters: EntityId[];  // characters on-screen or speaking
  timelineNodeId?: EntityId;     // associated beat
  // Linked passages are derived from Write annotations.
}

interface ShotDialogue {
  id: EntityId;
  characterId?: EntityId;
  characterName?: string;
  sourceAnchorId?: EntityId;
  adaptedText?: string;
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
- [ ] Animatic timing distinguishes untimed shots from zero duration. A static panel requires no camera settings.
- [ ] Export a right-to-left page and a vertical strip referencing the same passage. Reorder panels and edit adapted dialogue without changing Write.

---

## 5. Cross-module Connections

### feat(links)

Write is the starting point for drafting and the return destination for manuscript references. Keep the existing module views and Timeline nodes.

| Direction                 | Mechanism                              | Behaviour |
|---------------------------|----------------------------------------|-----------|
| Write ↔ Characters        | **Character** or `@` + character ID | Insert a mention, inspect the character and return to an appearance |
| Write ↔ Timeline          | **Tagging** + shared tag IDs | Browse tagged passages and nodes in either direction |
| Write ↔ Timeline | Anchor targeting an event ID | Follow the event or return to any linked passage |
| Write ↔ Storyboard | Anchor targeting a shot ID | Resolve shot and manuscript links in both directions |
| Write ↔ Write | Document or anchor ID | Open the document or trace references back to their sources |
| Timeline → Character      | `linkedCharacters` + chips             | Open the character or filter the canvas by participant |
| Timeline → Entity state  | `StateChange.eventId` | Resolve changes and knowledge at that event |
| Timeline → Storyboard     | `storyboardSceneId` on EventNode       | Jump to corresponding scene/page storyboard |
| Storyboard → Character    | `linkedCharacters` & `ShotDialogue`    | Tracks appearances and dialogue history in Source |
| Storyboard → Timeline     | `timelineNodeId` on ShotNode           | Jump to event beat in timeline canvas |
| Character → Timeline      | Appearances list in Source             | Jump to node(s) |
| Character → Storyboard    | Shot appearances list in Source        | Jump to shot(s) |
| Characters ↔ Write | Relationship evidence anchors | Inspect a bond and return to its supporting prose |
| Character ↔ Character | Shared relation ID | Resolve direction and validity at the selected event |

Keep one tag catalog in `projectStore.tags`. A passage stores one annotation per assigned tag and a node stores unique tag IDs. Removing an assignment affects only that target. Derive tag results and character appearances from document annotations and node references. Rebuild these lookups on load or restore. Only explicit character mentions count as manuscript appearances.

#### Backlinks

A backlink answers “Where is this referenced?” for a specific target. For example, if two paragraphs mention Elena and one event lists her as a witness, her backlinks contain two manuscript occurrences and one event participation. A passage tagged with the same theme as the event has no implicit link to it.

- Store each outgoing reference at its source using stable IDs. For manuscript references the source is a document ID, anchor ID and annotation ID. Only the document owns the current range. Nodes and shots can therefore link back to many passages without copying offsets.
- Derive an in-memory index keyed by target kind and ID. Each result identifies its source, reference kind and occurrence. Include explicit module references such as node participants, character relations and shot dialogue. Exclude plain name matches, navigation history and derived backlinks.
- Resolve excerpts and positions from the current draft. Order manuscript results by document order and offset, followed by other module results grouped by kind. Following a result opens the source and restores its selection or caret. Preserve the original Write location for the return trip.
- Update affected entries on edits, undo, unlinking and deletion. If a target disappears, retain the visible prose and flag the reference as unresolved. Never silently redirect to a same-named entity. Removing the source removes its outgoing references.
- Rebuild the index from the selected revision on load, import or restore. Keep version previews isolated from the draft. Exclude the derived index from autosave, snapshots and exports. Project backups preserve the source annotations and entity links.

#### Acceptance criteria for backlinks

- [ ] Link two namesakes by ID. Rename one, edit text before its mention and verify that each backlink still selects the right occurrence.
- [ ] Remove one of several links to a node, undo and reload. Check counts and positions at each step, including after a document reorder.
- [ ] Delete a referenced target and create one with the same name. Verify the original link remains unresolved and the prose survives.
- [ ] Preview an older version, then restore it as a draft. Verify each view resolves only its own references and plain Markdown contains no internal identifiers.

---

## 6. Shared Shell & Navigation

### feat(shell)

Preserve the [studio shell](UI_definition.md#studio-shell). The floating dock links to Work Manager, Write, Timeline, Storyboard, Characters and Settings. Work Manager keeps the `/app` route currently labeled Dashboard.

Use the dark Kilyxe palette and [control rules](UI_definition.md#kilyxe-control-rules). Each module fills the space below the contextual toolbar. Settings uses the full viewport height.

#### State ownership

- `uiStore` owns presentation preferences such as snapping, colors and line numbers. Planned additions include the active picker, saved selection, tag filters, storyboard view and snapshot dialog state.
- The planned `projectStore` owns durable content, the ordered snapshot index and runtime access to the local file handle, storage adapter and sync status.

---

## 7. Implementation Order (recommended)

1. **Project and storage.** Define document identity, ordering, anchor ownership and portable manifests. Verify local autosave, OPFS recovery and version replay before enabling sync.
2. **Write.** Connect the current editor to documents, tags, the entity catalog, inline references, backlinks and undo. Verify a complete manuscript works alone.
3. **Timeline.** Connect planning and reverse outlining to the live node canvas. Add semantic edges, chronology, thread queries and interactive routes.
4. **Characters.** Build Source and the relationship map on shared IDs. Derive appearances, state, knowledge and the narrative bible from the selected revision and story context.
5. **Storyboard.** Connect panels, timed shots, route cues and dialogue to Write anchors. Exercise both text-first and visual-first workflows.
6. **Delivery.** Verify profiles, import, translation alignment, project backup and export against representative works. Add optional sync after portable history passes round-trip tests.

### End-to-end reference project

1. In Write, enter “Elena gave her brother the key.” Link “her brother” to Marcos and “the key” to an object.
2. Cite the passage as evidence of the sibling relationship. Link it to a handoff node and two panels.
3. Add a choice that skips the handoff. Verify that ownership changes only on the route through the handoff. Elena and Marcos remain siblings on both routes.
4. Restore a snapshot and confirm that each link returns to the original wording.

---

## 8. Out of scope for this version

- Simultaneous multi-cursor editing (OT/CRDT). Synchronize local snapshots instead.
- VCS command-line interface, branches, staging, checkout and merges. All version operations use the application UI.
- AI auto-generation of entire scripts or art.
- Classical character card grids or spreadsheet views.
- Mobile-first redesign (desktop tool density is intentional).

---

## 9. Open decisions

Confirm these choices before implementing them.

- Default event type presets for each profile.
- Exact set of default relation types.
- Exact set of default `ShotType` and `CameraMovement` options.
- OAuth token storage format for Google Drive and Dropbox (local encrypted storage vs session).
- Default PDF template layouts for Screenplay vs Storyboard Contact Sheet.

Use the data contracts and acceptance checks above. Preserve spatial navigation and links between records when choosing how to present data.
