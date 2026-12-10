# Build "syshunter" — final brief

Build **syshunter**: a lightweight, local-first drag-and-drop diagram tool for
learning system design. Single-page app. The user drags components onto a
canvas, connects them, reads plain explanations of what each piece does and
what it costs them, traces request paths, breaks things to see what fails, and
saves/loads diagrams as files. It must read as a quiet internal engineering
tool — not a startup landing page.

This is a learning tool, not an interview product. No interview mode, timers,
phase checklists, scoring, grading, or the word "interview" anywhere in the UI
or copy.

## Design principles (mandatory)
- Utilitarian and plain. Visual reference: draw.io / Excalidraw restraint. If a
  choice looks "AI-generated" (neon dark theme, glows, gradients, glassmorphism,
  rainbow accents, hero copy), do the opposite.
- Light theme only. Flat surfaces, 1px borders, small radii. No decoration that
  doesn't carry information.
- Every piece of text earns its place. No taglines, no motivational copy, no
  emoji, no exclamation marks, no onboarding tours, no confetti, no sound.
- The app itself has no AI features and makes no AI claims. AI/ML *diagram
  components* exist because they are part of normal modern architectures.

## Copy rules
- Sentence case; standard verbs: New, Open, Save, Save file, Export PNG, Undo,
  Redo, Fit view.
- Toasts state facts: "Saved", "Loaded url-shortener.syshunter.json",
  "Could not read file: not a syshunter document."
- Empty state: "Drag a component from the left panel, or open an example."
  Nothing more.
- Explanations: 1–3 terse factual sentences, written like engineering docs.
  Example, Cache: "Serves read-heavy hot keys from memory. Not a source of
  truth. Costs you invalidation logic and stale reads; watch eviction policy,
  TTL, and stampedes on cold keys."
- Banned anywhere in UI: seamless, robust, powerful, blazing, effortless,
  supercharge, unleash, elevate, unlock, magic, journey, dive in, game-changer,
  next-level, stunning, and any emoji. Grep the source before finishing.

## Visual spec (exact)
- App background #fafafa; panels/toolbar #ffffff; canvas #ffffff with dot grid
  #e9e9e9; borders #e3e3e3 (hairlines) and #d4d4d4 (controls); text #1f2328
  primary, #6b7280 secondary.
- One accent: #2563eb — selection, primary button, active toggles. Semantic
  only: danger #dc2626, success #16a34a, warning #d97706. No other hues.
- Nodes: white, 1px #d4d4d4 border, 6px radius, 16px line icon (1.5px stroke,
  inline SVG, currentColor) + 13px label; tech/replicas as 11px gray text
  ("Redis · ×3"). Hover: border #9ca3af. Selected: 2px #2563eb. Failed: 1.5px
  #dc2626 border + small "down" tag. No shadows, glows, or category color fills.
- Sticky note: #fff9c4 fill, #e8e0a8 border. Region group: dashed #d4d4d4 box,
  gray label, resizable, children move with it.
- Edges #6b7280, 1.5px: sync solid; async dashed 6-4; replication dotted 2-3
  with a "replication" label; bidirectional arrows on both ends. Selected or
  active step #2563eb; failure-affected #dc2626. Dash pattern, not color,
  carries meaning.
- Buttons: plain, 6px radius, 1px border; primary = solid accent, white text.
  Popovers may use one subtle shadow (0 2px 8px rgba(0,0,0,.08)); nothing else
  casts a shadow.
- Type: system-ui stack, 12–14px; ui-monospace for numbers and filenames only.
  No webfonts.
- Motion: ≤150ms ease-out on hover, panels, toasts. No entrance animations,
  pulsing, particles, or animated backgrounds. Dash animation only on the edge
  currently playing in step playback.
- Custom scrollbars: 8px, transparent track, thumb #d4d4d4, hover #9ca3af.
- All text ≥4.5:1 contrast.

## Stack (locked — do not substitute)
Vite + React 18 + TypeScript; `@xyflow/react` v12 (canvas, handles, minimap,
NodeResizer); `zustand` (one store, shallow selectors, memoized custom
nodes/edges); `html-to-image` (PNG export only). Hand-written CSS with custom
properties. No UI kit, no icon library, no Tailwind. No backend, accounts,
telemetry, or runtime network calls. Budget: JS ≤ ~300KB gzipped, cold load <1s,
60fps pan/zoom at 150 nodes / 200 edges.

## Layout
- Top bar (white, hairline bottom border): plain-text wordmark "syshunter"
  (14px semibold), editable diagram name, autosave status ("Saved 12:04"),
  actions: Examples, New, Open, Save ▾ (local / file / PNG), Failure mode
  toggle, Play steps, ? shortcuts.
- Left: component palette — search field, collapsible categories, drag or
  click-to-add.
- Right: tabbed panel — Inspect / Learn / Scale. Collapsible.
- Bottom-left: zoom −/%/+, Fit, Grid, Snap, Undo, Redo. Bottom-right: plain
  minimap.
- ≤768px: palette becomes a bottom drawer, right panel a sheet; drag, connect,
  edit, and save all work at 390px width.
- First run opens a fully built URL shortener diagram (nodes, labeled edges,
  two explanatory notes) with a dismissible one-line hint: "Drag from the left
  panel to add components. Press ? for shortcuts." Returning users get their
  last autosave.

## Component registry — the extensibility contract
`src/registry/components.ts` exports an array of:
```ts
type ComponentDef = {
  id: string;              // "kafka"
  label: string;           // "Kafka / commit log"
  category: CategoryId;
  icon: string;            // inline SVG path data, line style
  techOptions?: string[];  // inspector dropdown, e.g. ["Redis", "Memcached"]
  defaults?: { replicas?: number; tech?: string; note?: string };
  info: {
    summary: string;       // what it does, one sentence
    useWhen: string;
    avoidWhen: string;
    tradeOffs: string[];   // 2–4 short factual bullets
  };
};
```
One generic node renderer and one palette renderer consume this. Adding an
entry must appear in palette, canvas, search, Learn panel, save/load, and
export with zero other edits. Ship these components, each with real factual
info (no filler, no marketing):

- **Clients & edge**: Web client, Mobile client, IoT device, External API, DNS,
  CDN, WAF, Load balancer (L4/L7), API gateway, Reverse proxy, Rate limiter
- **Compute**: Service, Monolith, Serverless function, Worker, Cron scheduler,
  WebSocket server, Auth service, Notification service
- **Data**: SQL database, Document store, Key-value store, Wide-column store,
  Graph database, Time-series database, Search index, Cache, Vector database
- **Messaging**: Queue, Kafka / commit log, Pub/sub, Stream processor
- **Storage & analytics**: Object storage (S3), File storage, Data warehouse,
  Data lake, ETL pipeline
- **Reliability**: Circuit breaker, Service mesh, Observability,
  Config / feature flags
- **AI/ML**: LLM gateway, Inference service, Embedding service, RAG retriever,
  Feature store, Training pipeline
- **Annotations**: Sticky note, Text label, Region group (VPC / AZ)

## Nodes, edges, interactions
- Drag from palette (dataTransfer + `screenToFlowPosition`); click adds at
  viewport center (touch path). Search filters by name and tech ("kaf",
  "redis", "vector").
- 4 handles per node, loose connection mode, small gray dots; no self-loops.
- Edge fields: kind, label, protocol (HTTP/gRPC/WS), optional step number.
- Double-click node/edge → Inspect tab: label, tech dropdown, replicas stepper,
  note; edge kind/label/protocol/step. Changes apply live.
- Multi-select, box select, delete, duplicate, copy/paste, snap-to-grid toggle,
  arrow-key nudge. Shortcuts: Del (never while typing in inputs), Ctrl+Z /
  Ctrl+Shift+Z, Ctrl+C/V/D, Ctrl+S (local save), Ctrl+Shift+S (download),
  Ctrl+O, F (fit), G (grid), Space+drag pan, Ctrl+wheel zoom, ? overlay, Esc.
- Undo/redo covers add/move/connect/edit/delete/paste; snapshot on discrete
  ops, not per-mousemove; ≥100 steps.

## Save / load / export (must round-trip losslessly)
```ts
{ app:"syshunter", version:1,
  meta:{ name, updatedAt },
  customComponents: ComponentDef[],
  nodes:[{ id, componentId, position, data:{ label, tech, replicas, note, failed } }],
  edges:[{ id, source, target, data:{ kind, label?, protocol?, step? } }],
  viewport:{ x, y, zoom } }
```
- Save file: download `<name>.syshunter.json`; `showSaveFilePicker` when
  available, anchor-download fallback. Open: file picker + drag-drop a file
  anywhere onto the app. Hand-written validator; invalid file → error toast,
  canvas untouched. Version field + migration stub.
- Autosave: 400ms debounce to localStorage per diagram; status text in top bar.
  Library (in Open drawer): named local diagrams with timestamps — open,
  rename, duplicate, delete with undo toast.
- Export PNG at 2×, excluding minimap/controls/UI chrome. New diagram with
  confirm. Refresh always restores last state.

## Learning features
1. **Learn tab**: shows the selected component's summary, useWhen, avoidWhen,
   and trade-offs. With nothing selected it becomes a browsable reference —
   all components grouped by category with a search field; clicking an entry
   opens its info and offers "Add to canvas". Hovering ⓘ on any node or palette
   item shows the one-sentence summary in a plain tooltip.
2. **Examples** — 12 pre-built reference architectures, plain titles: URL
   shortener; Rate limiter; Chat; News feed; Video streaming; Ride matching;
   Ticket booking; Web crawler; Notification fan-out; File sync; Typeahead
   autocomplete; RAG chatbot. Each ships with numbered request-path edges and
   sticky notes explaining why each component is there and what it trades away.
   Loading fits the view and names the diagram.
3. **Play steps**: numbered edges highlight in order with a caption bar showing
   the edge label, so the request path can be followed end to end;
   stop/replay safe; all timers cleaned up.
4. **Failure mode**: toolbar toggle; click a node → down (red border, "down"
   tag); BFS along outgoing edges highlights affected components red, dims the
   rest; caption "N components affected". Multiple failures supported; click
   again to restore; clean exit. Replicas > 1 on a node excludes it from being
   marked down and says why in the caption.
5. **Scale tab**: a plain calculator for understanding load and storage. Inputs
   DAU, actions/user/day, read:write ratio, payload KB, retention years, peak
   multiplier (editable, default 3). Outputs average write QPS, peak QPS, read
   QPS, storage/day, total storage, bandwidth, in human units, with the formula
   shown under each result. "Add as note" button.

## Custom components
"+ Custom" button in palette opens a small modal: name, icon (pick from a small
set of line icons), category, and the four info fields. Persisted to
localStorage, merged into the registry, and embedded in exported files so files
are portable.

## Build order (app runnable after every slice)
1. Shell + theme + registry + generic node + palette drag/drop + connect +
   select/delete + starter diagram.
2. Undo/redo, Inspect tab, shortcuts, autosave + library.
3. File save/load/validation + PNG export + custom components.
4. Learn tab + all component info copy + 12 examples.
5. Play steps, failure mode, Scale tab, mobile layout, perf pass.
If a stretch item threatens stability or the bundle budget, cut it. No TODOs,
placeholders, or dead controls ship.

## Acceptance checks — actually run these, don't claim them
- `npm run build` clean; zero console errors/warnings at runtime.
- Drag one component from every category; connect, label, edit replicas.
- Every shipped component has non-empty info fields; Learn tab renders each.
- Undo/redo across add, drag, connect, edit, delete, paste.
- Save file → New → Load: identical, including custom components; invalid JSON
  shows a toast without crashing.
- All 12 examples load and fit; notes and numbered paths present.
- Failure BFS correct on a chain and a fan-out; replicas rule respected;
  step playback stops/replays without leaking timers.
- Scale math spot-checked (10M DAU case) and formulas match outputs.
- Refresh restores last diagram; library delete undo works.
- 150 nodes / 200 edges pan/zoom stays smooth.
- 390px viewport: drawer palette, tap-to-add, connect, save usable; no overlap
  or clipping; Delete inside a text input never deletes nodes.
- Grep source for banned words, emoji, and "interview" → none. No gradients,
  glows, or blur in the CSS. All text passes 4.5:1 contrast.

## Deliverables
Runnable repo (`npm i && npm run dev`), static `dist/` build, README (run,
architecture map, shortcuts), and `ADDING_COMPONENTS.md` proving a new
component is one registry object ("add a component in 60 seconds"). Seed
everything.