# syshunter

A local-first system design diagram editor. Diagrams remain in the browser unless exported as a file.

## Run

```sh
npm install
npm run dev
```

Open the address printed by Vite. Run `npm run build` to create the static `dist/` directory, or `npm run preview` to serve that build.

## Architecture

- `src/registry/components.ts` defines the palette and learning reference.
- `src/model.ts` defines documents, validation, examples, and failure traversal.
- `src/store.ts` owns the diagram, history, and local persistence.
- `src/App.tsx` connects the canvas, panels, file operations, and shortcuts.
- `src/components/CanvasParts.tsx` renders generic nodes and edges.
- `src/components/Scale.tsx` contains the scale calculator.
- `src/styles.css` contains the layout and visual styles.

Use the theme button in the top bar to switch between light and dark mode. The preference is stored in the browser.

The Database component supports multiple engines in the inspector. Older diagrams with database-specific components remain readable, and their existing data is preserved.

The latest diagram and local library are stored in localStorage. Export files to back up diagrams or move them between browsers. The file picker requires browser support; other browsers use a download.

## Shortcuts

| Action | Shortcut |
| --- | --- |
| Undo / redo | Ctrl+Z / Ctrl+Shift+Z |
| Copy / paste / duplicate | Ctrl+C / Ctrl+V / Ctrl+D |
| Save locally / save file | Ctrl+S / Ctrl+Shift+S |
| Open file | Ctrl+O |
| Delete selection | Delete |
| Fit view / toggle grid | F / G |
| Pan | Space+drag or middle mouse drag |
| Box select | Shift+drag |
| Shortcuts / close | ? / Esc |

On macOS, use Command in place of Ctrl for editing shortcuts. Click a palette item to add it at the center of the viewport, or drag it onto the canvas.

## Browser checks

Run `npm run test:browser` to start a local Vite server and run the Playwright regression checks. The checks use an installed Chrome or Edge on Windows; otherwise install Playwright Chromium with `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to a Chromium executable. The performance check is a pan smoke test, not a frame-rate benchmark.
