# Manga OnlineViewer (Fork)

Open a manga chapter on a supported site and read all pages in one configurable viewer — with double-page spreads, pointer-centered zoom, a spread-aware Gallery overview, and a standalone HTML viewer for local ZIP/CBZ folders.

Personal fork of [TagoDR/MangaOnlineViewer](https://github.com/TagoDR/MangaOnlineViewer).

## Install

Requires [Tampermonkey](https://tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in Firefox or Chromium-based browsers. Updates are served automatically from GitHub Releases.

| Target | Standard (`@require` externals) | Bundled / Minified |
|---|---|---|
| **Main Reader** | [Manga_OnlineViewer.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.user.js) | [Manga_OnlineViewer.min.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer.min.user.js) |
| **Adult Reader** | [Manga_OnlineViewer_Adult.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.user.js) | [Manga_OnlineViewer_Adult.min.user.js](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_OnlineViewer_Adult.min.user.js) |
| **Local Standalone Reader** | [Manga_Local_Viewer.html](https://github.com/tnhs97/MangaOnlineViewer/releases/latest/download/Manga_Local_Viewer.html) (open directly in your browser to drop local ZIP/CBZ/image folders) | — |

## Reader Highlights

- **Double-page spreads & Shift pairing:** Pick **Double** (`Right to Left` or `Left to Right`) in the sidebar to read facing spreads at Fit Height. Wide spreads automatically span both columns. If a cover throws off page pairing, press `/` or middle-click the artwork (or click **Shift pairing**) to insert a reversible virtual blank without altering page numbers or ZIP downloads.
- **Pointer-centered zoom & drag-to-pan:** Double-click a speech bubble (250%) or hold `Alt` + scroll wheel (100%–500%) to zoom directly onto the cursor. Drag or scroll to pan within clamped bounds; double-click again, press `Esc`, click the floating zoom badge, or turn the page to return cleanly to fit.
- **Spread-aware Gallery overview:** Press `G` or click **Gallery** in the sidebar to open a modal thumbnail grid preserving RTL/LTR spread pairing and blank slots. Navigate with arrow keys and click any spread to jump straight there.
- **Overlay right-sidebars & Zen mode:** Click the artwork once to enter Zen mode; press `M` (or click the top-right `☰` button) to slide out the right sidebar, **Keybindings**, or **Settings** without shifting the page.
- **Progress bar & URL page sync:** Scrub or preview spread ranges (`1-2`, `6-7`) along the bottom progress bar, press `P` to focus **Go to Page**, and sync the active page to site URLs where supported.
- **Searchable shortcuts & usage log:** Open **Keybindings** to search or customize shortcuts with conflict detection and inspect local shortcut usage (`Copy report` / `Reset log`). Upgrading preserves custom bindings.

## Default Controls & Shortcuts

Customize any binding in the **Keybindings** drawer (`M` → **Keybindings**).

| Action | Default binding | Notes |
|---|---|---|
| Toggle sidebar | `M` | `click` mode by default (`click` or `hover` in **Settings**) |
| Go to Page | `P` | Focuses the sidebar page jump input |
| Gallery overview | `G` | Opens/closes the spread-aware thumbnail modal |
| Turn left / right | `←` / `A`, `→` / `D` | Direction-aware in `Right to Left` and `Left to Right` modes |
| Scroll / turn up & down | `↑` / `W` / `PageUp`, `↓` / `S` / `PageDown` | Steps spreads in `Double` + Fit Height; scrolls otherwise |
| First / last page | `Home` / `End` | Jumps to chapter boundaries |
| Shift pairing | `/` or middle-click artwork | Active in **Double** (`Book` / `Manga`) modes |
| Pointer zoom & pan | Double-click or `Alt` + wheel | Drag or wheel to pan; double-click / `Esc` / badge to reset |
| Zoom fit / step | `F` (Fit Width), `H` (Fit Height), `R` (100%), `E`/`-` (+), `Q`/`=` (-) | Global page sizing |
| View modes | `C` (`WebComic`), `V` (`Spaced`), `N` (`Horizontal LTR`), `B` (`Horizontal RTL`) | Default view mode is `WebComic` |
| Toggle page controls | `L` | Also exits Zen mode when hidden |
| Auto scroll | `Space` (toggle), `,` / `.` (speed) | — |
| Settings / Return to chapter list | `X` / `Backspace` | — |

## Development

Requires Node.js 24 (matches CI). Run commands from the repository root:

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build:all
```

Other useful commands:

- `npm run storybook` — develop UI components and inspect full-reader stories locally on port 6006.
- `npm run build:dev` — build the combined dev userscript (`dist/Manga_OnlineViewer_Dev.user.js`) with all main and adult sites.
- `npm run build:standalone` — build only `dist/Manga_Local_Viewer.html`.

> **Note:** Root `readme.md` is generated from [src/meta/readme.md](src/meta/readme.md) and [src/meta/readme.ts](src/meta/readme.ts) whenever `vite build --mode main` (`npm run build:release` or `npm run build:all`) runs. Edit `src/meta/readme.md`, not root `readme.md`, then rebuild.

For architecture notes, module ownership, and the active milestone roadmap, see [AGENTS.md](AGENTS.md) and [docs/README.md](docs/README.md).

<details>
<summary>Original README (TagoDR/MangaOnlineViewer) &amp; Supported Sites</summary>

> The supported site lists below are generated from the current adapters in `src/main/` and `src/adult/`. The upstream HotKeys and Features sections below are kept for attribution; current fork defaults are documented above.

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
