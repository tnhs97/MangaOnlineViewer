# MangaOnlineViewer handoff for Codex and Antigravity

30 December 2026 · [Repository](https://github.com/tnhs97/MangaOnlineViewer)

## Start here

Paste this into the agent working in the local project folder.

> Read docs/handoff.md and the applicable AGENTS.md files. Inspect the branch, working tree and recent commits. Preserve local edits. Verify the findings against this checkout, then implement and test the next uncompleted milestone below. Use ComicReadScript as the interaction reference. Keep the existing right sidebar, Zen mode, spread pairing/turning and custom shortcuts intact. Finish with a brief summary of changed files, verified behavior, test results and any gaps. Leave later milestones for separate tasks.

## What matters to Son

This is a personal desktop userscript. Optimize for the moment Son opens a chapter, reads a spread, zooms in on small text, then turns the page. Firefox on Windows is the first browser to exercise, followed by Edge. Keep the standalone reader working.

- Use [ComicReadScript’s controls and page-fill behavior](https://github.com/hymbz/ComicReadScript/blob/master/docs/index.en.md) and its [interactive demo](https://comic-read-demo.pages.dev/) as references. Implement behavior independently within the existing TypeScript, Lit and Nanostores code.
- Spend engineering effort where it noticeably improves ordinary reading. Sophisticated solutions are welcome. Rare layouts and unfamiliar websites can wait.
- Favor useful defaults, immediate manual correction and minimal visible controls. Preserve existing user preferences. Avoid adding setup steps before reading.
- Keep dashboards, library management, tracking services, broad compatibility campaigns and account sync outside the current roadmap.

The priorities above reflect Son’s direction. The milestone order, bindings and specific interactions below are recommendations, open to adjustment after trying them locally.

## Current status (Handoff snapshot)

- **Branch / Milestones committed:** `master` (Milestone 1 through `7364c0ce`, Milestone 2 + Gallery Overview rework committed in `7ff8ddbd`, followed by agent-friendliness cleanup: `src/core/settings.ts` split, module headers, and `docs/` + `README`/`AGENTS.md` sync).
- **Completed:**
  - **Milestone 1** — Double-page spread model, reversible Shift pairing, unified spread stepping, high-res wheel turning, late-dimension anchoring, double-page progress bar (`1-2`/`17-18`), top-right `☰` badge clearance, `L`/Zen recovery, overhauled Layout + Direction sidebar picker, ComicReadScript-style reading keys (`←`/`→`/`A`/`D`, `PageUp`/`PageDown`, `Home`/`End`), local shortcut/UI usage logging, and standalone startup/upload fixes.
  - **Milestone 2** — Pointer-centered zoom (`double-click` to 250% or `Alt + wheel` 100%–500%), smooth drag-to-pan + wheel panning while zoomed, floating `250% ×` reset badge, clean return-to-fit (`double-click`, `Escape`, badge click, page/spread turn, zoom/view mode/Shift pairing change), and zero Zen-mode flash on double-click.
  - **Gallery Overview rework** — Replaced the old wrapping `Gallery` reading mode with a ComicReadScript-style spread-aware `<dialog>` thumbnail overview (`<gallery-overview>`), toggled by `G` or the sidebar **Gallery** button. Preserves RTL/LTR spread pairing, standalone wide spreads, and virtual blank shift slots; supports 2D arrow-key spatial navigation and click-to-jump back into the active reading mode.
- **Next concrete tasks:**
  1. Start **Milestone 3** — Trim exterior margins, align facing pages, and match the surrounding background without clipping text, altering originals, or flashing backgrounds.
  2. *(After ~1 week of reading)* Review Son's exported **Usage log** report from the Keybindings drawer (`Copy report` / `MOVShortcutUsage()`) to decide which shortcuts to keep, remap, or cut.

## First milestone — Make double-page reading feel like turning a book (Completed)

**Outcome achieved.** In `Book` (LTR) and `Manga` (RTL) modes at Fit Height, one turn advances one visible spread, wide illustrations occupy the full spread, and Shift pairing repairs misaligned spreads in one action without losing the current source page or adding synthetic files.

### Implemented changes

- **Shared spread model (`src/core/spreads.ts`):** Pure `buildSpreadLayout`, `isWidePage`, `findSpreadForPage`, `getSpreadStepTarget`, `canStepSpread`, and `toggleSpreadShiftForPage` derive a single ordered list of spreads from real source page numbers, decoded image dimensions (`naturalWidth > naturalHeight`), per-page `doublePage` overrides (manual overrides win over automatic detection), and virtual blank shift markers (`appState.spreadShiftPages`).
- **Grid rendering without synthetic DOM/files (`src/ui/MangaPage.ts`, `src/ui/styles/book.css`):** Places each `.MangaPage` explicitly via `grid-row` and `grid-column` (`1`, `2`, or `1 / -1`), mirroring screen positions automatically in `Manga` RTL mode. Per-image `DoublePage` toggle sets explicit manual override (`doublePage`) and `imageLoaded` (`src/ui/events/individual.ts`) no longer overwrites manual overrides.
- **Reversible Shift pairing (`src/ui/events/navigation.ts`, `src/ui/Header.ts`, `src/ui/Reader.ts`, `src/ui/events/keybindings.ts`, `src/core/settingsHelpers.ts`, `src/locales/*`):**
  - Inserts/removes a virtual blank before the current pair until the next standalone spread; disabled/no-op on standalone wide spreads.
  - Compact `#ShiftPairing` button in the right sidebar (only in `Book`/`Manga` modes, reflects `aria-pressed` and standalone `disabled` state; added hover polish for pressed sidebar buttons in `src/ui/styles/header.css`).
  - Configurable `SHIFT_PAIRING` shortcut defaulting to `/` (migrated safely without hijacking existing custom `/` bindings; shown and searchable in `KeybindingsPanel`; localized in `ILocale.ts` and all 6 locale files).
  - Middle-click on artwork/chapter background toggles Shift pairing in `Book`/`Manga` modes, calls `preventDefault()` on `mousedown` to suppress Windows Firefox/Edge autoscroll, and ignores links, controls, `.PageFunctions`, and modifier clicks.
- **Unified spread stepping & wheel gesture handling (`src/ui/events/navigation.ts`, `src/ui/Header.ts`, `src/ui/Navbar.ts`, `src/ui/events/keybindings.ts`, `src/utils/wheelTurn.ts`, `src/ui/events/wheelTurn.ts`):**
  - Header `<`/`>`, screen-edge arrows, keyboard (`SCROLL_UP`/`SCROLL_DOWN` in Fit Height), and Fit Height wheel all route through `stepPage()` and `getNavigationStepState()`, sharing the same spread sequence and boundary button disabled states with no repeated rows.
  - `WheelTurnController` normalizes pixel/line/page wheel modes, fires immediately on discrete notches, and absorbs high-resolution wheel bursts and touchpad inertia tails into a single turn while preserving normal scrolling in `WebComic`/other modes and panning while zoomed.
- **Anchoring & current-page tracking (`src/ui/App.ts`, `src/ui/events/currentpage.ts`, `src/core/settings.ts`):**
  - `App` measures the active source page before spread grouping mutations (`willUpdate`) and synchronously compensates vertical scroll after commit (`updated`) with `overflow-anchor: none` in `book.css` and short tracking suppression so late dimensions, Shift pairing, or manual `DoublePage` toggles do not jump away from the page being read.
  - `computeCurrentPage()` maps visible rows through the shared spread list (preserving `currentPage` when already inside the visible spread, e.g. jumping to page 7 of `[6, 7]`) and avoids advancing past page 1 while early images are still decoding at `scrollY === 0`.
  - `appState` resets `spreadShiftPages` on chapter change and notifies `Header`/`Navbar` only when the spread signature changes.
- **Standalone fixes uncovered during verification (`src/core/main.ts`, `src/ui/components/FileInput.ts`, `src/ui/StandaloneLanding.ts`):**
  - Guarded `unsafeWindow` fallback to `window` in `preparePage` so `dist/Manga_Local_Viewer.html` works outside userscript managers.
  - Stopped duplicate `change` handling in `FileInput` / `StandaloneLanding` so local uploads mount a single `<manga-online-viewer>`.

- **Follow-up UX polish (`src/ui/Navbar.ts`, `src/ui/styles/navbar.css`, `src/core/spreads.ts`, `src/ui/events/globals.ts`, `src/ui/App.ts`, `src/ui/Header.ts`, `src/ui/styles/page.css`, `src/ui/styles/book.css`, `src/ui/events/navigation.ts`):**
  - Double-page bottom progress bar displays paired ranges (`1-2`, `6-7`, `17-18`) in the readout and hover preview, draws spread-boundary dividers, spans the active thumb across both pages of a pair, and re-aligns post-paint when jumping across deferred spreads.
  - Moved right-side and wide-spread `.PageFunctions` pills clear of the fixed `☰` menu button (`top: 14px; right: 64px` desktop; `top: 60px; right: 12px` at `≤ 800px`).
  - Moved `zenMode` into `appState` so pressing `L` / clicking **Toggle page controls** while in Zen mode immediately exits Zen mode and restores controls, and sidebar `aria-pressed` matches actual badge visibility.

- **Sidebar picker, reading keys & usage logging (`src/ui/Header.ts`, `src/ui/styles/header.css`, `src/core/settingsHelpers.ts`, `src/ui/events/keybindings.ts`, `src/core/usageLog.ts`, `src/ui/KeybindingsPanel.ts`, `src/ui/styles/keybindings.css`, `src/locales/*`):**
  - Replaced the native `<select>` view-mode dropdown with a 4-button Layout grid (`Double`, `Vertical`, `Horizontal`, `Gallery`) plus contextual `Right to Left`/`Left to Right` or `WebComic`/`Spaced` sub-toggles with direction/style memory.
  - Added direction-aware `TURN_LEFT` (`left`, `A`) and `TURN_RIGHT` (`right`, `D`), `FIRST_PAGE` (`home`), `LAST_PAGE` (`end`), and `pageup`/`pagedown` on `SCROLL_UP`/`SCROLL_DOWN`, protecting existing custom bindings on upgrade.
  - Added debounced local shortcut + UI action usage logging (`GM_setValue('shortcutUsage')` / `localStorage` fallback), exposed via a collapsible **Usage log** (`Copy report` / `Reset log`) in the Keybindings drawer and `window.MOVShortcutUsage()` for a 1-week prune/keep review.

### Verification run

- **Unit tests (`npm test`):** 8 files, 29 tests passed, including `src/core/spreads.test.ts` (8 tests), `src/utils/wheelTurn.test.ts` (5 tests), `src/core/usageLog.test.ts` (2 tests), and `src/core/settingsHelpers.test.ts` (4 tests).
- **Static & build gates:** `npm run typecheck`, `npx biome ci .`, `npm run build:all`, and `npm run build:dev` all passed with all 7 release artifacts non-empty in `dist/`.
- **Browser end-to-end verification (Windows Firefox 155 / Playwright + Microsoft Edge 159):** Exercised the built standalone viewer (`dist/Manga_Local_Viewer.html`) against an 8-page numbered fixture (1–4 & 6–8 portrait 900×1400, 5 landscape 1800×1400) plus a delayed HTTP server holding page 5:
  - Verified `[1, 2] → [3, 4] → [5] → [6, 7] → [8]` in `Book` (LTR) and mirrored screen positions in `Manga` (RTL).
  - Verified Shift pairing (`[blank, 1] → [2, 3] → [4, blank] → [5] → [6, 7] → [8]`) and undo via `/`, middle-click (autoscroll prevented on artwork, ignored on controls), and sidebar button, plus Keybindings panel search.
  - Verified identical forward/backward spread sequence across Header arrows, Edge arrows, keyboard, discrete wheel, and high-res wheel burst.
  - Verified jumping to 7 via `P` and thumbnail reveals `[6, 7]`, next turn shows `8`, previous shows `5`; sidebar open/type/close triggers no unintended turn or Zen toggle.
  - Verified late-arriving Page 5 dimensions reclassify Page 5 to standalone while keeping Page 8 anchored in view, and manual `DoublePage` override survives image reload.
  - Verified ZIP download archive contains exactly 8 files (`Page-1`..`Page-8`), zero synthetic blanks.
  - Verified normal scrolling in `WebComic` and zoomed `Book`/`Manga`, narrow 480px layout, and Zen mode + `M` sidebar toggle with zero console or page errors in both Firefox and Edge.
- **Remaining gap:** Live userscript-manager testing (Tampermonkey/Violentmonkey on a live manga site) and physical hardware wheel/trackpad feel tuning on Son's machine should be sanity-checked interactively in Firefox and Edge.

## Second milestone — Pointer-centered zoom & drag-to-pan (Completed)

**Outcome achieved.** In any view mode (primary focus: `Book`/`Manga` spreads and `WebComic`), double-clicking or using `Alt + wheel` zooms directly onto the exact speech bubble under the pointer, dragging or scrolling pans smoothly within clamped bounds, and double-click / `Escape` / clicking the floating zoom pill / turning the page returns cleanly to fit with zero Zen-mode flash.

### Implemented changes

- **Pure pointer-zoom transform math (`src/utils/pointerZoom.ts`, `src/utils/pointerZoom.test.ts`):**
  - `zoomAtPointer`, `panPointerZoom`, `clampPointerPan`, and `computeWheelZoomScale` compute GPU-composited individual CSS transform properties (`translate` + `scale` around `transform-origin: 0 0`) anchored to the viewport pointer at the active scroll offset (`100%`–`500%`, `2.5x` double-click target, snap-to-fit below `1.04x`).
- **DOM controller & Zen-flash prevention (`src/ui/events/pointerZoom.ts`, `src/ui/Reader.ts`, `src/ui/events.ts`):**
  - Mutates `#Chapter`'s inline `translate`/`scale` directly at 60fps without triggering Lit re-renders during drag or continuous wheel zoom.
  - Delays single-click Zen mode toggle (`260ms`) and cancels immediately on a second `pointerdown`, drag, or `dblclick` so double-clicking never flashes `#MangaOnlineViewer.zen-mode`.
  - Uses a `4px` drag threshold, `setPointerCapture` / `lostpointercapture`, incremental pan tracking (zero edge dead-zone when reversing direction at clamped borders), native `dragstart` prevention while zoomed, and `suppressClickUntil` so drag release never triggers Zen mode.
  - Consumes `Alt + wheel` for continuous pointer-centered zoom (blocking Windows Firefox/Edge Back/Forward history navigation and suppressing the Windows `Alt`-release menu-bar focus), pans smoothly on plain wheel (and horizontal `Shift + wheel`) while zoomed, and resets on `Escape`, scrollbar drift, or chapter change.
- **Floating zoom reset indicator & styling (`src/ui/PointerZoomIndicator.ts`, `src/ui/App.ts`, `src/ui/styles/App.css`, `src/ui/styles/navbar.css`):**
  - Dedicated `<pointer-zoom-indicator>` subscribes only to the rounded `pointerZoomPercent` atom (plus an `aria-live="polite"` status region), rendering a compact bottom-right `250% ×` pill only while zoomed.
  - Applies identity transforms (`translate: 0px 0px; scale: 1;`) on base `#Chapter` for stable stacking context, reduced-motion-aware `170ms` transitions on discrete double-click/reset, `overflow: clip` on `#MangaOnlineViewer.pointer-zoomed` (zero horizontal scrollbars), hides `.PageFunctions` and disables invisible `.edge` turn overlays while zoomed.
- **Clean automatic return-to-fit (`src/ui/events/navigation.ts`, `src/ui/events/zoom.ts`, `src/ui/events/viewmode.ts`, `src/ui/events/keybindings.ts`, `src/ui/App.ts`):**
  - Resets active pointer zoom cleanly on page/spread turns (`goToPage`, `scrollToPageElement`, `scrollVertical`, `scrollFluid`), Shift pairing (`toggleShiftPairing`), global zoom changes (`applyZoom`, `R`/`F`/`H`/`+`/`-`, window resize), view mode switches (`updateViewMode`), and spread reflow anchoring (`App.willUpdate`).
  - Records `POINTER_ZOOM` usage in the existing local usage log (`double-click`, `double-click-reset`, `alt-wheel`, `badge-reset`).

### Verification run

- **Unit tests (`npm test`):** 9 files, 32 tests passed, including `src/utils/pointerZoom.test.ts` (3 tests covering pointer-pinned zoom at scroll offsets, re-zoom after panning, pan edge clamping, and invertible `Alt + wheel` steps + snap-to-fit).
- **Static & build gates:** `npm run typecheck`, `npx biome ci .`, `npm run build:all`, and `git diff --check` all passed cleanly.
- **Browser end-to-end verification (Windows Firefox 155 + Microsoft Edge 159):** Extended the standalone Playwright suite (`dist/Manga_Local_Viewer.html`) to verify in both browsers:
  - Double-click on Page 4's speech bubble in `Manga` (RTL) mode zooms to `250%` with the bubble pinned within `≤ 2.5px`, zero horizontal scrollbar, crisp text rendering (verified visually via screenshot), and **0 Zen-mode flashes** verified via `MutationObserver`.
  - Drag-to-pan moves smoothly 1:1 and clears dragging state on release without toggling Zen mode; plain wheel pans while zoomed without turning the spread.
  - Double-click while zoomed returns to `100%` with **0 Zen-mode flashes**.
  - `Alt + wheel` zooms continuously at the pointer without triggering browser Back/Forward navigation; `Escape`, clicking `#PointerZoomReset`, and turning to the next spread (`ArrowLeft`) each reset zoom cleanly to `100%`.
  - Works in `WebComic` mode at a scroll offset (`scrollY = 900`) as well, with zero console or page errors in both Firefox and Edge, and all Milestone 1 tests still passing.
- **Remaining gap:** Physical mouse wheel / laptop trackpad `Alt + wheel` feel and real manga site raster zoom sharpness should be sanity-checked interactively in Firefox and Edge.

## Gallery overview modal rework (Completed)

**Outcome achieved.** Gallery is now a temporary, spread-aware modal thumbnail overview (`<gallery-overview>`) opened over the active reading mode via `G` or the sidebar **Gallery** button, matching ComicReadScript's Grid mode. The underlying reading mode, zoom, scroll position, and Shift pairing stay intact until the user clicks a thumbnail to jump there.

### Implemented changes

- **Pure helpers & unit tests (`src/core/gallery.ts`, `src/core/gallery.test.ts`, `src/utils/spatialNav.ts`, `src/utils/spatialNav.test.ts`):**
  - `buildGalleryItems` builds spread-aware cards from `SpreadLayout` in `Book` (LTR) and `Manga` (RTL) modes with exact on-screen `visualSlots` order (`[slot1, slot0]` in `Manga` RTL so `[null, 1]` puts Page 1 on the left and the blank slot on the right), and single-page cards in non-spread modes.
  - `findSpatialCandidateIndex` implements edge-based 2D directional navigation preferring perpendicular-overlapping candidates with a weighted fallback and returning `null` at boundaries.
- **Types, settings migration & controls (`src/types/IApp.ts`, `src/types/ISettings.ts`, `src/core/settingsHelpers.ts`, `src/core/settings.ts`, `src/ui/SettingsPanelZoom.ts`, `src/ui/events/panels.ts`, `src/ui/events/keybindings.ts`, `src/ui/Header.ts`, `src/ui/MangaPage.ts`, `src/ui/events/currentpage.ts`, `src/ui/styles/index.ts`):**
  - Moved Gallery from `ViewMode` to transient `appState.panel === 'gallery'`; added `normalizeViewMode` so legacy saved `viewMode: 'Gallery'` profiles migrate cleanly to `'WebComic'`.
  - Preserved the `VIEW_MODE_GALLERY` shortcut (`G`) and usage log key; blocked other hotkeys while Gallery is open so background pages never turn behind the modal.
  - Sidebar **Gallery** button moved under the page stepper (replacing the removed `#Thumbnails` filmstrip, its `navbar` setting, and `NavbarMode` while keeping the bottom spread-aware progress bar and screen-edge arrows). Layout grid is now a 3-button reading mode row (`Double` · `Vertical` · `Horizontal`), `VIEW_MODE_GALLERY` (`G`) is grouped under Navigation in Keybindings, and legacy saved `navbar` keys are stripped on load.
- **Modal component, styles & story (`src/ui/GalleryOverview.ts`, `src/ui/styles/gallery.css`, `src/ui/App.ts`, `src/stories/GalleryOverview.stories.ts`):**
  - Native `<dialog>` opened via `showModal()` with `closedby="any"` (+ pointer-rect fallback), `overscroll-behavior: contain` on dialog and `::backdrop`, scoped `[open]` flex layout, and responsive near-fullscreen sizing (full-bleed at `≤ 640px`).
  - Roving-`tabindex` `role="listbox"` grid with `<button role="option">` cards, dashed blank half-slots for Shift pairing/unpaired pages, center-spine alignment on facing spreads, active spread highlighting, and dialog-close-before-`goToPage()` jump ordering.

### Verification run

- **Static, unit & build gates:** `npm run typecheck`, `npx biome ci .` (368 files, 0 warnings), `npm test` (11 files, 41 tests), `npm run build:all`, `npm run build:dev`, and `git diff --check` all passed.
- **Browser end-to-end verification (Windows Firefox + Edge):** Full standalone Playwright suite (`TEST 1`–`TEST 12`) passed in both browsers with zero errors, verifying RTL card order `[2, 1]`, active `3-4` highlight/focus, spatial arrow keys blocking background hotkeys, `G`/Escape close preserving `scrollY`, click-to-jump to `[6, 7]` and shifted `[2, 3]`, dashed blank half-slots, WebComic 8-card overview + jump to Page 4, and narrow 480px layout.

## Remaining milestones in suggested order

| Order | User experience | Practical acceptance check |
|---|---|---|
| 3 | Trim exterior margins, align facing pages and match the surrounding background | Compare the same spread before and after. No clipped text, altered originals or distracting background flashes. |
| 4 | Prioritize visible pages and nearby spreads, then adapt preload to reading direction | Jump from page 3 to 80. Page 80 takes priority over distant queued work. Compare time to visible image and peak memory on the same chapter. |
| 5 | Detect tall webtoons and offer two or three overlapping columns | A speech bubble crossing a column boundary remains readable. Switching layouts preserves position. |
| 6 | Lock preferred site settings and allow temporary changes | A one-off zoom or mode change disappears on the next chapter when locked. |
| 7 | Add simple reading mode for an unsupported site Son actually uses | Preview chapter images in order, exclude unrelated images, and exit back to the original page. |
| 8 | Experiment with local sharpening, upscaling, OCR and spread reconstruction | Compare original and enhanced text at normal reading size. Keep an instant original view. Verify browser support and measure latency before choosing a GPU path. |

## Separate reliability findings (Not yet addressed)

- `src/core/Image.ts` calls `removeURLBookmark()` when handling the last image, including immediately after queuing a network fetch. Verify with a saved bookmark and eager loading. Keep explicit bookmarks independent of loading and completion.
- `src/ui/events/bookmarks.ts` records the live URL. Check whether page URL synchronization changes bookmark identity before adding resume behavior.
- Before seamless chapter transitions, check that the loader releases state listeners, old requests and object URLs between sessions.

Keep these separate from feature milestones unless they directly interfere.

## Passing work between agents

When switching between Codex and Antigravity, record the branch, base commit, local changes, completed behavior, remaining issue, tests actually run and the next concrete task. Recheck the working tree before taking over. Keep one agent responsible for shared reader files at a time.
