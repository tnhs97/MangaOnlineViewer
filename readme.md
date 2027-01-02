# Manga OnlineViewer (Fork)

Open a chapter on a supported manga site, click **Start Now** (or wait 3 seconds), and the page turns into a full-window reader with every page loaded in one view. Switch to **Double** (`Right to Left`) to read facing spreads, double-click a speech bubble to zoom straight onto it, or open `Manga_Local_Viewer.html` offline to read local ZIP/CBZ archives and image folders.

Personal fork of [TagoDR/MangaOnlineViewer](https://github.com/TagoDR/MangaOnlineViewer).

## Try it in 2 minutes

### Option A: Browser userscript (online manga sites)

1. Install [Tampermonkey](https://tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in Firefox or a Chromium-based browser.
2. Pick a release below and confirm install in your userscript manager:

| Target | Standard (`@require` CDN libs) | Bundled / Minified (no external CDN requests) |
|---|---|---|
| **Main Reader** | [Manga_OnlineViewer.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.user.js) | [Manga_OnlineViewer.min.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.min.user.js) |
| **Adult Reader** | [Manga_OnlineViewer_Adult.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.user.js) | [Manga_OnlineViewer_Adult.min.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.min.user.js) |

3. Open any chapter on a supported site (expand **Original README & Supported Sites** at the bottom for the full list).
4. When the **Starting Manga OnlineViewer** dialog appears, click **Start Now** (or let the 3-second countdown finish). The reader replaces the site UI and loads all pages in `WebComic` mode.
5. Press `M` or click the top-right `☰` button to slide out the right sidebar.

### Option B: Local files (no userscript manager needed)

1. Download [Manga_Local_Viewer.html](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_Local_Viewer.html) and open it directly in your browser.
2. Click **Select Content** (or drop a `.zip`, `.cbz`, image folder, or multiple images onto the card). The reader opens automatically once extraction finishes.

> **Published release vs. this checkout:** The download links above come from the latest GitHub Release built from `master`. If you are testing unreleased commits in a local clone, build from source under [Develop locally](#develop-locally).

### Updating

Tampermonkey and Violentmonkey check GitHub Releases automatically via `@updateURL`. To update right away, click the install link again. Existing preferences and custom keybindings carry over automatically.

## Everyday reading & controls

- **Read facing spreads:** Open the sidebar (`M`) and select **Double** → **Right to Left** (`Manga`) or **Left to Right** (`Book`). Wide illustrations span both columns automatically, and mouse-wheel scrolling or arrow keys advance one spread at a time at Fit Height.
- **Fix misaligned spreads:** If a cover page throws off left/right pairing, press `/`, middle-click the artwork, or click **Shift pairing** in the sidebar. This inserts a reversible blank half-slot without altering page numbers or adding blank files to ZIP downloads.
- **Zoom into small text:** Double-click a speech bubble (`250%`) or hold `Alt` + scroll wheel (`100%`–`500%`). Drag or scroll to pan; double-click again, press `Esc`, click the bottom-right zoom pill, or turn the page to snap back to fit.
- **Jump across the chapter:** Press `G` or click **Gallery** in the sidebar to open a spread-aware thumbnail overview (arrow keys navigate in 2D; `Enter` or click jumps straight there). You can also scrub spread ranges (`1-2`, `6-7`) on the bottom progress bar or press `P` to type a page number in **Go to Page**.
- **Read distraction-free:** Click the artwork once to toggle Zen mode. Press `M` to open the overlay sidebar without shifting page width, or press `L` to bring back page controls and exit Zen mode.
- **Save a chapter as ZIP:** Click **Download Zip file** in the sidebar once loading finishes. *(Limitation: ZIP download is disabled while **Enable Lazy Load Images** is on.)*

## Default shortcuts

Open **Keybindings** (`M` → **Keybindings**) to search, remap keys with conflict warnings, or inspect your local **Usage log** (`Copy report` / `Reset log`).

| Action | Default keys | Notes |
|---|---|---|
| Toggle sidebar | `M` | `Click` mode by default (`Click` or `Hover` in **Settings**) |
| Go to Page | `P` | Focuses the sidebar page jump input |
| Gallery overview | `G` | Opens/closes the spread-aware thumbnail modal |
| Turn left / right | `←` / `A`, `→` / `D` | Direction-aware in `Right to Left` and `Left to Right` modes |
| Scroll / turn up & down | `↑` / `W` / `PageUp`, `↓` / `S` / `PageDown` | Steps spreads in **Double** + Fit Height; scrolls otherwise |
| First / last page | `Home` / `End` | Jumps to chapter start/end |
| Shift pairing | `/` or middle-click artwork | Available in **Double** (`Book` / `Manga`) modes |
| Pointer zoom & pan | Double-click or `Alt` + wheel | Drag or wheel to pan; double-click / `Esc` / badge to reset |
| Global zoom | `F` (Fit Width), `H` (Fit Height), `R` (100%), `E`/`-` (+), `Q`/`=` (-) | Also available in the sidebar |
| Switch view mode | `C` (`WebComic`), `V` (`Spaced`), `N` (`Horizontal LTR`), `B` (`Horizontal RTL`) | Default view mode is `WebComic` |
| Toggle page controls | `L` | Exits Zen mode if controls are hidden |
| Auto scroll | `Space` (toggle), `,` / `.` (slower / faster) | — |
| Settings / Chapter list | `X` / `Backspace` | — |

## Common snags & fixes

- **The viewer didn't start on a chapter:** Many manga sites switch chapters via client-side routing without a full page load. Press `F5` or open the chapter in a new tab. Also check whether the site is in the **Adult Reader** list rather than **Main Reader**.
- **Pages are paired backwards or shifted in Double mode:** Press `/`, middle-click the artwork, or click **Shift pairing** in the sidebar. To manually force a single page to span full width (or undo auto-detection), click **Toggle Double Page** in that page's hover controls.
- **Controls disappeared (Zen mode):** Click the artwork once, press `M` to open the sidebar, or press `L` to restore controls and exit Zen mode.
- **Pages stall or a site rate-limits you:** Open **Settings** (`X`) → **Loading** and lower **Load Speed** from `Extreme` to `Normal` or `Slowly`. Avoid `All Pages` on rate-limited hosts.
- **Want different settings on just one site:** Open **Settings** (`X`) → **General** and switch **Scope** from `Global` to the current site. `Language`, `Bookmarks`, and `Keybindings` remain shared globally.

## Privacy & local storage

- Preferences, bookmarks, and the **Usage log** are stored locally in your browser (`GM_setValue` under a userscript manager, or `localStorage` in standalone mode) and are never sent to any server.
- Local files opened in `Manga_Local_Viewer.html` are extracted and rendered completely in browser memory.
- Standard userscripts load five runtime libraries (`colorjs.io`, `jszip`, `lodash`, `hotkeys-js`, `bowser`) from jsDelivr/cdnjs via `@require`. Use the **Bundled / Minified** build if you want zero third-party CDN requests.

## Develop locally

**Prerequisites:** Node.js 24 (matches CI). Run all commands from the repository root.

> **Before building:** `npm run build:all` and `npm run build:release` write generated bundles to `dist/` and overwrite root `readme.md` from [src/meta/readme.md](src/meta/readme.md) and [src/meta/readme.ts](src/meta/readme.ts). Always edit `src/meta/readme.md` instead of `readme.md`, and keep any local changes committed or stashed before running `npm ci` or a release build.

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build:all
```

When `npm run build:all` succeeds, `dist/` contains all 7 release artifacts (`.meta.js`, `.user.js`, and `.min.user.js` for Main and Adult, plus `dist/Manga_Local_Viewer.html`, which you can open directly in a browser to test your local build).

### Optional local tools

| Command | Purpose |
|---|---|
| `npm run storybook` | Launch Storybook on `http://localhost:6006` to inspect UI components and full-reader stories |
| `npm run start` | Start the Vite dev server with the **Run Mock Viewer** test button on the landing card |
| `npm run build:dev` | Build `dist/Manga_OnlineViewer_Dev.user.js` combining both Main and Adult sites |
| `npm run build:standalone` | Build only `dist/Manga_Local_Viewer.html` |

For architecture, module ownership, verification checklists, and the upcoming milestone roadmap, see [AGENTS.md](AGENTS.md) and [docs/README.md](docs/README.md).

<details>
<summary>Original README (TagoDR/MangaOnlineViewer) &amp; Supported Sites</summary>

> The supported site lists below are generated from the current adapters in `src/main/` and `src/adult/`. The upstream HotKeys and Features sections below are preserved for attribution; current fork defaults are documented above.

# Manga OnlineViewer

![Manga Icon Adult Script](https://cdn-icons-png.flaticon.com/128/9824/9824312.png)
![Manga Icon Main Script](https://cdn-icons-png.flaticon.com/128/2281/2281832.png)
![Manga Icon Dev Script](https://cdn-icons-png.flaticon.com/128/9824/9824248.png)

## Description

Loads all pages from a chapter in a nice view, allowing for faster and more comfortable reading,
without the need to
wait for pages to load.

:exclamation: **Attention**: Some sites require you to reload the page(F5) or open the chapter in a
new tab for the
script to start.

## Supported Browsers

Firefox and Chrome with [Tampermonkey](https://tampermonkey.net/)
or [Violentmonkey](https://violentmonkey.github.io/).
Other Browsers with other add-ons may also work, but not officially supported.

## Installation

#### [Main Reader](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.user.js)

#### [Adult Reader](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.user.js)

> #### Alternative version without dependencies, everything bundled inside and minified
>
> [Main Reader Full](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.min.user.js)
>
> [Adult Reader Full](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.min.user.js)

#### Official Source: [GitHub](https://github.com/TagoDR/MangaOnlineViewer)

## Local Files Reader (ZIP, CBZ, CBR..., PNGs, JPGs...)

Download the standalone HTML file from the link below. Open it in your browser to load local comic/manga files.

[Download Local Standalone Reader](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_Local_Viewer.html)

## Supported Manga Sites

- [Asura Scans](https://asurascans.com/) _[English]_
- [Batoto](https://rentry.co/batoto) _[English]_
- [BilibiliComics](https://www.bilibilicomics.net/) _[English]_
- [Comick](https://comick.io/) _[English]_
- [Comix.to](https://comix.to/) _[English]_
- [DemonicScans](https://demonicscans.org/) _[English]_
- [Dynasty-Scans](https://dynasty-scans.com/) _[English]_
- [Flame Comics](https://flamecomics.xyz/) _[English]_
- [Kagane](https://kagane.org/) _[English]_
- [LHTranslation](https://lhtranslation.net/) _[English]_
- [MangaBuddy](https://mangabuddy.com/) _[English]_
- [MangaDex](https://mangadex.org/) _[English]_
- [MangaFox](https://fanfox.net/) / [MangaHere](https://www.mangahere.cc/) _[English]_
- [Mangago](https://www.mangago.me/) _[English]_
- [MangaHub](https://mangahub.io/) _[English]_
- [MangaKakalot](https://mangakakalot.gg/) / [NeloManga ](https://www.nelomanga.com/) / [MangaNato](https://www.manganato.gg/) / [NatoManga](https://www.natomanga.com/) / [MangaBats](https://www.mangabats.com/) _[English]_
- [MangaBall](https://mangaball.net/) _[English]_
- [MangaPark](https://mangapark.net/) _[English]_
- [MangaReader](https://mangareader.to) _[English]_ **Obs: Some galleries will not be usable**
- [MangaToons](https://mangatoon.mobi/) _[English]_
- [MangaTown](https://www.mangatown.com/) _[English]_
- [MangaGeko.com](https://www.mgeko.com/) / [MangaGeko.cc](https://www.mgeko.cc/) _[English]_
- [NineAnime](https://www.nineanime.com/) _[English]_
- [Qi Manga](https://qimanga.com/) _[English]_
- [QiManhwa](https://qimanhwa.com/) _[English]_
- [ReaperScans](https://reaperscans.com/) _[English]_
- [ReiManga](https://reimanga.com/) _[English]_
- [WebNovel](https://www.webnovel.com/) _[English]_
- [WebToons](https://www.webtoons.com/) _[English]_
- [WeebCentral](https://weebcentral.com/) _[English]_
- [WeebDex](https://weebdex.org/) _[English]_
- [Vortex Scans](https://vortexscans.org/) _[English]_
- [ZeroScans](https://zscans.com/) _[English]_
- [FoOlSlide](https://github.com/saintly2k/FoOlSlideX) / [Kireicake](https://reader.kireicake.com) _[English]_ **Obs: Any Site that uses FoOLSlide**
- [Madara WordPress Plugin](https://mangabooth.com/) / [MangaHaus](https://manhuaus.com) / [Isekai Scan](https://isekaiscan.com/) / [Comic Kiba](https://comickiba.com/) / [Zinmanga](https://zinmanga.com/) / [mangatx](https://mangatx.com/) / [Toonily](https://toonily.net/) / [Mngazuki](https://mangazuki.me/) / [JaiminisBox](https://jaiminisbox.net) / [DisasterScans](https://disasterscans.com/) / [ManhuaPlus](https://manhuaplus.org/) / [TopManhua](https://www.topmanhua.com/) / [NovelMic](https://novelmic.com/) / [Reset-Scans](https://reset-scans.com/) / [LeviatanScans](https://leviatanscans.com/) / [Dragon Tea](https://dragontea.ink/) / [SetsuScans](https://setsuscans.com/) / [ToonGod](https://toongod.org/home/) / [Hades Scans](https://lectorhades.latamtoon.com) _[English]_ **Obs: Any Site that uses Madara WordPress Plugin**
- [MangaStream WordPress Plugin](https://themesia.com/mangastream-wordpress-theme/) / [Realm Oasis](https://realmoasis.com/) / [Voids-Scans](https://void-scans.com/) / [Luminous Scans](https://luminous-scans.com/) / [Shimada Scans](https://shimadascans.com/) / [Night Scans](https://night-scans.com/) / [Manhwa-Freak](https://freakcomic.com/) / [OzulScansEn](https://ozulscansen.com/) / [CypherScans](https://cypherscans.xyz/) / [MangaGalaxy](https://mangagalaxy.me/) / [LuaScans](https://luascans.com/) / [Drake Scans](https://drake-scans.com/) / [Rizzfables](https://rizzfables.com/) / [NovatoScans](https://www.novatoscans.top/) / [TresDaos](https://tresdaos.com) / [Lectormiau](https://zonamiau.com/) / [NTRGod](https://ntrgod.com/) / [Threedaos](https://threedaos.zdrz.xyz/) _[English,Spanish]_
- [Local Files](/index.html?raw=1) _[Raw]_
- [Ikigai Mangas - EltaNews](https://visorikigai.eltanews.com/) / [Ikigai Mangas - Ajaco](https://visorikigai.ajaco.net/) _[Spanish]_
- [KuManga](https://www.kumanga.com/) _[Spanish]_
- [LeerCapitulo](https://www.leercapitulo.co/) _[Spanish]_
- [LectorXD](https://lectorxd.com/) _[Spanish]_
- [M440](https://m440.in/) _[Spanish]_
- [MangaOni](https://manga-oni.com/) _[Spanish]_
- [ManhwaWeb](https://manhwaweb.com/) _[Spanish]_
- [Olympus](https://olympusxyz.com/) _[Spanish]_
- [TuMangaOnline](https://zonatmo.org/) _[Spanish]_

## Supported Comic Sites

- [ReadComicsOnline](https://readcomicsonline.ru/) _[English]_

## Supported Hentai Sites

> Adult Script available **_only_** on [GitHub](https://github.com/TagoDR/MangaOnlineViewer)

- [BestPornComix](https://www.bestporncomix.com) _[English]_
- [DoujinMoeNM](https://doujins.com/) _[English]_
- [8Muses.com](https://comics.8muses.com/) / [8Muses.io](https://8muses.io/) _[English]_ **Obs: Slow start, bruteforce may be required**
- [ExHentai](https://exhentai.org/) / [e-Hentai](https://e-hentai.org/) _[English]_ **Obs: May get your IP Banned, use with moderation**
- [FSIComics](https://fsicomics.com/) _[English]_
- [FreeAdultComix](https://www.freeadultcomix.com) _[English]_
- [HDoujin](https://hdoujin.org/) _[English]_
- [Hentai2Read](https://hentai2read.com/) _[English]_
- [HentaiEra](https://hentaiera.com/) _[English]_
- [HentaiForce](https://hentaiforce.net/) _[English]_
- [HentaiFox](https://www.hentaifox.com/) _[English]_
- [HentaiHand](https://hentaihand.com/) / [nHentai.com](https://nhentai.com/) _[English]_
- [HentaIHere](https://www.hentaihere.com/) _[English]_
- [HentaiNexus](https://hentainexus.com/) _[English]_
- [HenTalk](https://hentalk.pw/) _[English]_
- [Hitomi](https://hitomi.la/) _[English]_
- [Imhentai](https://imhentai.xxx/) _[English]_
- [Luscious](https://luscious.net/) _[English]_
- [MultPorn](https://multporn.net/) _[English]_
- [MyHentaiGallery](https://www.myhentaigallery.com) _[English]_
- [nHentai.net](https://nhentai.net/) _[English]_
- [nHentai.to](https://nhentai.to/) _[English]_
- [nHentai.xxx](https://nhentai.xxx/) _[English]_
- [9Hentai](https://9hentai.so) _[English]_
- [Pururin](https://pururin.me/) _[English]_
- [SchaleNetwork](https://schale.network/) _[English]_
- [Simply-Hentai](https://simply-hentai.com/) _[English]_
- [3Hentai](https://3hentai.net/) / [HentaiVox](https://hentaivox.com/) _[English]_
- [Tsumino](https://tsumino.com/) _[English]_
- [XlecxOne](https://xlecx.one/) _[English]_
- [xyzcomics](https://xyzcomics.com/) _[English]_
- [Yabai](https://yabai.si/) _[English]_
- [Madara WordPress Plugin](#) / [AllPornComic](https://allporncomic.com/) / [Manytoon](https://manytoon.com/) / [Manga District](https://mangadistrict.com/) _[English]_ **Obs: Any Site that uses Madara WordPress Plugin**
- [wnacg](https://wnacg.com/) _[English,Raw,Chinese]_
- [KingComix](https://kingcomix.com/) / [Chochox](https://chochox.com/porno/) / [Comics18](https://comics18.org/) _[English,Spanish]_
- [AkumaMoe](https://akuma.moe) _[Raw]_
- [Dragon Translation](https://dragontranslation.net/es) _[Spanish]_
- [GNTAI.net](https://www.gntai.net/) _[Spanish]_
- [PornComicsHD](https://porncomicshd.com/es) _[Spanish]_
- [TMOHentai](https://tmohentai.app/) _[Spanish]_
- [vermangasporno](https://vermangasporno.com/) / [vercomicsporno](https://vercomicsporno.com/) _[Spanish]_

## HotKeys

- <span>Auto Scroll:</span> <span><kbd class="dark">space</kbd>
- <span>Scroll Up:</span> <span><kbd class="dark">up</kbd> / <kbd class="dark">
  W</kbd> / <kbd class="dark">
  num_8</kbd></span>
- <span>Scroll Down:</span> <span><kbd class="dark">down</kbd> / <kbd class="dark">
  S</kbd> / <kbd class="dark">
  num_2</kbd></span>
- <span>Next Chapter:</span> <span><kbd class="dark">
  right</kbd> / <kbd class="dark">/</kbd> / <kbd class="dark">
  D</kbd> / <kbd class="dark">num_6</kbd></span>
- <span>Previous Chapter:</span> <span><kbd class="dark">
  left</kbd> / <kbd class="dark">;</kbd> / <kbd class="dark">
  A</kbd> / <kbd class="dark">num_4</kbd></span>
- <span>Enlarge:</span> <span><kbd class="dark">-</kbd> / <kbd class="dark">
  num_add</kbd> / <kbd class="dark">
  E</kbd></span>
- <span>Restore:</span> <span><kbd class="dark">=</kbd> / <kbd class="dark">
  num_subtract</kbd> / <kbd class="dark">
  Q</kbd></span>
- <span>Restore:</span> <span><kbd class="dark">9</kbd> / <kbd class="dark">
  num_divide</kbd> / <kbd class="dark">
  R</kbd></span>
- <span>Fit Width:</span> <span><kbd class="dark">0</kbd> / <kbd class="dark">
  num_multiply</kbd> / <kbd class="dark">
  F</kbd></span>
- <span>Fit Height:</span> <span><kbd class="dark">H</kbd></span>
- <span>Settings:</span> <span><kbd class="dark">num_divide</kbd> / <kbd class="dark">
  num_5</kbd> / <kbd class="dark">
  X</kbd></span>
- <span>WebComic:</span> <span><kbd class="dark">C</kbd></span>
- <span>Vertical:</span> <span><kbd class="dark">V</kbd></span>
- <span>Left to Right:</span> <span><kbd class="dark">N</kbd></span>
- <span>Right to Left:</span> <span><kbd class="dark">B</kbd></span>

## Features

- Auto Scroll
- View Modes:
  - Vertical/WebComic [Default]
  - Fluid Left to Right
  - Fluid Right to Left
- Bookmark Pages (To resume reading)
- Full Themes and Customizable
- Global and Individual images zoom
  - In(Global one may stretch images beyond window width)
  - Out
  - Restore original(Toggle fit width if oversize)
  - Fit width
  - Fit width if oversize[Default on]
  - Fit Height (with scroll pages)
  - Hide
- Auto reload Images
  - Counter for loaded Images
  - Individual image reload, just in case
- HotKeys
- Goto Page
- Image Loading Timer[Default 1s](Some sites require longer timers. e.g.:ExHentai,e-hentai)
- Thumbnails Navigation[Default on]
- Download all images as ZIP File[Automatic Default off]
- Lazy Load Images[Default off]

## Adding new Manga Sites

Fork this project and make a pull request, in the folders "main" or "adult" create a new file .ts
with
The name of the site.
After writing the module like below, import it from the index of the selected folder

Inside the file, gather the information needed using any means, look at other sites for inspiration,
Below is an example with descriptions.

```ts
// == MangaDex =====================================================================================
import { Category, IManga, ISite, Language } from '../types';

const site: ISite = {
  name: 'MangaDex', // The name of the to be listed, may be an array of names
  url: /https?:\/\/(www\.)?mangadex.org/, // Regex to detect the site, usually just the reader part of the site, but can be the root if is has a lot of dynamic content
  homepage: 'https://mangadex.org/',
  language: [Language.ENGLISH], // Array of languages the site serve
  category: Category.MANGA, // Category of the site
  waitEle: '#chapter-selector a', // Wait for something before running, some site requires some steps before the information is available
  async run(): Promise<IManga> {
    // Logic for obtaining the required information
    const chapterId = /\/chapter\/([^/]+)(\/\d+)?/.exec(window.location.pathname)?.at(1);
    const home = `https://api.mangadex.org/at-home/server/${chapterId}`;
    const server = await fetch(home).then(async res => res.json());
    const images = server.chapter.data;
    const chapters = document.querySelectorAll('#chapter-selector a');
    return {
      title: document.querySelector('title')?.text.replace(' - MangaDex', ''), // Title of the Chapter/Manga
      series: document.querySelector("a.text-primary[href^='/title/']")?.getAttribute('href'), // Url for the gallery or chapter list
      pages: images.length, // Quantity of pages
      prev: chapters?.item(0)?.getAttribute('href'), // Previous Chapter
      next: chapters?.item(1)?.getAttribute('href'), // Next Chapter
      listImages: images.map(
        // List of images
        (img: string) => `${server.baseUrl}/data/${server.chapter.hash}/${img}`,
      ),
    };
  },
};
export default site;
```

Look inside the types folder to better understand the structure and valid values.

## Permissions

I allow this script to be posted or used anywhere as long as I am given credit and provided a link
to this site. I allow
parts of my script to be used freely.

## Disclaimer

In case the owner/admin of one of the supported sites does not want my script to run on their site,
I will make it
disabled by default. Forcing users to manually activate it.

## Mobile

It's recommended to use Tampermonkey with Firefox mobile or Kiwi Browser.

### Bookmarklet (Not Recommended)

_Settings can't be saved with Bookmarklet_:

Bookmarklet seems to work only in Chrome, open the chapter then use the search bar to activate your
bookmarklet.

##### Main Reader:

```JS
javascript:(function() {
  if (unsafeWindow === undefined) unsafeWindow = window;
  ["https://cdn.jsdelivr.net/npm/colorjs.io@0.7.1/dist/color.global.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.9.1/jszip.min.js", "https://cdn.jsdelivr.net/npm/lodash@4.18.1/lodash.min.js", "https://cdn.jsdelivr.net/npm/hotkeys-js@4.0.7/dist/hotkeys-js.min.js", "https://cdn.jsdelivr.net/npm/bowser@2.14.1/bundled.js", "https://cdn.jsdelivr.net/gh/TagoDR/MangaOnlineViewer@latest/dist/Manga_OnlineViewer.user.min.js"].map(s => document.body.appendChild(document.createElement('script')).src = s)
})();
```

##### Adult Reader:

```JS
javascript:(function() {
  if (unsafeWindow === undefined) unsafeWindow = window;
  ["https://cdn.jsdelivr.net/npm/colorjs.io@0.7.1/dist/color.global.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.9.1/jszip.min.js", "https://cdn.jsdelivr.net/npm/lodash@4.18.1/lodash.min.js", "https://cdn.jsdelivr.net/npm/hotkeys-js@4.0.7/dist/hotkeys-js.min.js", "https://cdn.jsdelivr.net/npm/bowser@2.14.1/bundled.js", "https://cdn.jsdelivr.net/gh/TagoDR/MangaOnlineViewer@latest/dist/Manga_OnlineViewer_Adult.user.min.js"].map(s => document.body.appendChild(document.createElement('script')).src = s)
})();
```

</details>
