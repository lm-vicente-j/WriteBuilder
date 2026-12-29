# WriteBuilder interface

This inventory describes the controls in the WriteBuilder 0.3.2 source. **Work Manager** is the new name for the studio entry at `/app`. The dock and user guide still display **Dashboard**. The route stays the same.

Use this document to check what a writer can do today. The [technical specification](TECHNICAL.md) describes planned behavior. A **stub** accepts input but only logs the action. A **placeholder** is a route or section without working tools. The application currently opens no custom dialogs, floating windows or context menus.

## Studio shell

The [studio layout](../app/app/layout.tsx) fills the browser viewport. A fixed dock overlays the left side. Each module fills the space below the toolbar. Settings uses the full height. The page itself does not scroll.

### Navigation dock

The [dock](../components/MenuBar.tsx) sits 20 px from the left edge, centered vertically. Each 72 × 72 px link has a 20 px icon above its label. Tab follows the order below. Enter opens the focused route. The current link sets `aria-current="page"` and shows a blue leading bar, tinted fill and mint icon. A separate fill distinguishes keyboard focus from selection.

| Module | Route | Icon | Current content |
| --- | --- | --- | --- |
| [Work Manager](#work-manager) | `/app` | Book | Dashboard placeholder |
| [Write](#write) | `/app/write` | BookType | Manuscript editor |
| [Timeline](#timeline) | `/app/timeline` | ClockFading | Interactive node canvas |
| [Storyboard](#storyboard) | `/app/storyboard` | Clapperboard | Module name |
| [Characters](#characters) | `/app/characters` | UsersRound | Empty workspace |
| [Settings](#settings) | `/app/settings` | Settings | Empty workspace without a toolbar |

### Top toolbar

The [44 px toolbar](../components/TopToolBar/TopToolBar.tsx) shows the 20 px WriteBuilder logo, the fixed title **untitled** and a two-part **Draft** label on the left. These elements are read-only. Draft does not report whether the text has been saved.

Only Write and Timeline supply actions on the right. Each [toolbar button](../components/TopToolBar/ToolButton.tsx) has an icon, visible label and tooltip. Click, Enter or Space activates it. Toggles expose `aria-pressed` and keep a blue fill while on. The [UI store](../store/uiStore.ts) retains the two toggles during the session. Reloading restores their defaults and clears edits.

## Work Manager

The [entry page](../app/app/page.tsx) shows the shared toolbar and a single placeholder line, currently “This is the sdashbiard”. The dock provides the only navigation. There are no project cards, creation forms, search fields or file actions.

**Naming decision.** Use Work Manager in specifications. Keep Dashboard as the current label when describing the running interface. When changing that label, check the dock, guide heading and index together. Preserve existing links to `/user-guide#dashboard`.

**Design reference.** Kilyxe specifies lists for scanning names and grids for comparing previews. D2P's Work Manager preserves selection when switching layouts and drops items hidden by a filter from the selection. See “Finding and organizing projects” in the sibling repository at `../D2P/ARCHITECTURE.md`. This precedent applies if WriteBuilder later introduces a project browser.

## Write

The [editor](../app/app/write/page.tsx) opens with an empty draft. The manuscript fills the workspace between the toolbar and a 32 px status bar. The left margin reserves space for the dock.

| Control | Type and initial state | Interaction and feedback |
| --- | --- | --- |
| Líneas | Toggle, off. Pilcrow icon | Show or hide the line gutter without changing the text. Tooltip “Mostrar / ocultar números de línea”. |
| Tagging | Standard button, stub. Tags icon | Tooltip “Etiquetas”. Activation logs a message. No picker opens. |
| Manuscript | Multiline text area | Type, paste, select and scroll. The empty prompt reads “Empieza a escribir…”. The editor uses 15 px serif text, 26.25 px line spacing, a coral caret and blue selection. Browser spelling, correction, capitalization and completion are off. |
| Line gutter | Read-only, hidden by default | Show one number per logical line in a 40 px column. The gutter follows vertical scrolling. Wrapped rows receive no extra numbers. |
| Ln | Read-only, 1 | Count newline-separated lines, including a trailing blank line. This is the total line count. |
| Words | Read-only, 0 | Count nonempty runs separated by whitespace. |
| Chars | Read-only, 0 | Count UTF-16 code units, including spaces and line breaks. |
| Activity | Read-only | Show “Listo para escribir” for empty text and “Escribiendo…” for any content, even after typing stops. |

The [Write toolbar](../components/TopToolBar/WriteTools.tsx) contains only Líneas and Tagging. Character lookup, inline references, snapshots and storage indicators remain planned. The current draft lives in the editor component.

## Timeline

The [Timeline page](../app/app/timeline/page.tsx) starts with **Input Node** connected to **Output Node**. The canvas begins at 100% zoom with its origin at the center. Nodes and connections belong to this canvas instance.

### Toolbar

The [Timeline tools](../components/TopToolBar/TimelineTools.tsx) appear in this order.

| Label | Icon | Tooltip | Type and result |
| --- | --- | --- | --- |
| Add Event | Plus | Añadir evento | Standard button, stub. Use a node port to add an event. |
| Auto layout | LayoutGrid | Auto layout | Standard button, stub. Positions stay unchanged. |
| Filters | Filter | Mostrar / ocultar filtros | Standard button, stub. No filter controls appear. |
| Fit | Maximize | Ajustar a pantalla | Standard button, stub. The viewport stays unchanged. |
| Snap | Magnet | Snap to grid | Toggle, on by default. Rounds each coordinate to the nearest 30 canvas units during node movement. Turning it off allows free placement. |

### Canvas, nodes and ports

The [canvas](../components/EditorCanvas.tsx) separates view changes from changes to the graph. D2P makes the same distinction in `../D2P/docs/editor-mechanics.md` under “Tools and gestures”. The gestures below describe WriteBuilder.

| Target | Input | Result |
| --- | --- | --- |
| Empty grid | Drag with the primary or middle button | Pan the view. The open hand closes during the drag. Release or cancel to stop. |
| Canvas | Scroll the wheel | Change zoom between 10% and 300%. The grid, nodes and connections scale together. |
| [Event card](../components/EventNode.tsx) | Drag the body | Move the node at the current zoom. Its edges follow. Hover changes the fill. The 180 × 90 unit card has a blue top edge and a read-only title. |
| Left or right port | Hover over a node or tab to a port | Reveal both circular plus controls. Each accessible name identifies the previous or next event and its source. |
| Port | Click, press Enter or press Space | Create **New Event** 330 units to that side at the same height. Either side creates an edge from the original node to the new node. |
| Port | Drag more than 5 screen pixels | Start a dashed coral connection preview. Release over either port of another node to connect. Starting on the right makes the dragged node the source. Starting on the left makes it the destination. |
| Empty space or same node | Release a connection drag | Clear the preview without adding an edge. |
| [Connection](../components/Edge.tsx) | View only | A solid teal Bézier curve joins the source's right port to the destination's left port. |

Keyboard activation creates a neighbor. Connecting two existing nodes requires a pointer. The canvas has no separate zoom buttons, node editor or edge menu.

## Storyboard

The [Storyboard route](../app/app/storyboard/page.tsx) displays **Storyboard** below the shared toolbar. The workspace has no panels, shot controls or playback tools.

## Characters

The [Characters route](../app/app/characters/page.tsx) displays the dock, shared toolbar and an empty workspace. The relationship map and character records are planned.

## Settings

The [Settings route](../app/app/settings/page.tsx) shows the dock and an empty workspace. It has no top toolbar, preference fields or color controls.

## Landing page

The [landing page](../app/page.tsx) at `/` runs a separate demonstration. Opening the studio does not transfer preview edits.

| Region | Controls and behavior |
| --- | --- |
| Header | WriteBuilder returns home. User Guide opens `/user-guide`. FAQ jumps to `/user-guide#faq`. GitHub opens the repository. Open App leads to `/app`. |
| Introduction | Launch Studio is the primary link to `/app`. The rotating role text is informational. Kilyxe links in the header, introduction and open-source section lead to the publisher's site. |
| Preview header | The logo, **untitled** and **Draft** mirror the studio. Timeline and Write form a single-choice button group. The active button exposes `aria-pressed`. Timeline starts selected. |
| Timeline preview | Choose **Act I: Inciting Incident**, **Act II: Turning Point**, **Act II: The Descent** or **Act III: The Climax**. The first starts selected. The card and adjacent edges highlight, and **Selected Node** reports the title. The plus marks are decorative. **Open Timeline Canvas** opens `/app/timeline`. |
| Write preview | Edit the selected sample in a six-row text area with visible line numbers. Counts and activity follow the Write rules. Switching modes retains the current text. Selecting a scene loads its sample again and replaces preview edits. |

## User guide

The [guide](../app/user-guide/page.tsx) at `/user-guide` has a header, sticky 256 px index and article area. WriteBuilder returns home. FAQ jumps within the page. GitHub opens the repository. Open App opens `/app`.

The index links to Getting Started, Dashboard, Write, Timeline, Storyboard, Characters, Settings, Migrate from other apps, Storage and FAQ. Quick Start and Overview are nested under Getting Started. Each section contains a placeholder. The two nested anchors are empty.

Both public pages end with the [site footer](../components/Footer.tsx). Its Kilyxe and GitHub links open in new tabs.

## Kilyxe control rules

Use the [Kilyxe guidelines](https://github.com/kilyxe/DesignSys/blob/main/docs/guidelines.md) and [control specifications](https://github.com/kilyxe/DesignSys/blob/main/components/controls.md) for control selection. The local reference is DesignSys 0.1.1. [Global styles](../app/globals.css) map its tokens to the dark theme.

| Intent | Control and geometry |
| --- | --- |
| Navigate | Use a link. Preserve its destination and expose the current route separately from keyboard focus. |
| Start the main task | Use primary styling, at least 36 px tall with a 6 px radius. |
| Run a command | Use a standard button with a 5 px radius, 1 px border and 12 px horizontal padding. Toolbar buttons are 32 px tall and 8 px apart. |
| Keep a mode on | Use a toggle of fixed size. A single-choice group keeps exactly one option selected. |
| Display content | Use an 8 px outer radius for cards, 5 px for nested previews and square edges for adjoining panels. Reserve circles for point controls such as ports. |
| Report status | Name the state in text. Draft uses a blue leading area, diagonal cut, 2 px gap and 5 px teal stripe. |

Use Tab in reading order. Change fill or text on focus while preserving the border, radius and dimensions. Keep focused selection distinct from hover and press. Retain the text caret. Suppress pointer feedback for disabled actions. A stub that still accepts clicks is not disabled.

### Review checks

- Tab through the dock, toolbar and ports. Check the current route and checked toggles while they have focus.
- Verify the text areas have accessible names. The current preview and editor lack explicit labels. Check long wrapped lines against the gutter and small screens against the fixed dock.
- Compare the preview with the studio. Selecting a sample replaces preview text. Dragging a studio node changes its position.
- Repeat the [manual checks](../TESTING.md#manual-regression-checks) after changing a control. Record the route, visible label, initial state, input and result when adding a control to this inventory.
