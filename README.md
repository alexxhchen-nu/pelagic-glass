<p align="center">
  <a href="https://github.com/alexxhchen-nu/pelagic-glass"><img src="assets/readme/pelagic-mark.svg" alt="Pelagic Glass liquid frosted glass emblem with layered shark dorsal fin" width="112"></a>
</p>

<h1 align="center">Pelagic Glass</h1>

<p align="center"><strong>Liquid Frosted Glass. Multi-Species Pelagic Icons.</strong><br>液态磨砂玻璃 × 多色鲨鱼宇宙（Obsidian · Typora 2.0 · Typora 1.x）</p>

<p align="center">
  Translucent ocean-slate plates (`#E6EDF6` / `#111824`) driven by one token source, pairing 12 layered shark poses across 6 species with optional Dots Engine pulse.<br>
  由单一设计 Token 驱动三端产物：纯 CSS 开箱即用，搭配伴侣插件解锁分层悬停微动效与实时写作脉搏。
</p>

<p align="center">
  <a href="#install"><b>Install</b></a> ·
  <a href="#variants"><b>Variants</b></a> ·
  <a href="#icons"><b>Icon System</b></a> ·
  <a href="#architecture"><b>Architecture</b></a> ·
  <a href="https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/v0.1.0"><b>Releases</b></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"></a>
  <a href="https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/v0.1.0"><img src="https://img.shields.io/badge/release-v0.1.0-3E638B.svg" alt="release v0.1.0"></a>
  <img src="https://img.shields.io/badge/platforms-Obsidian%20%7C%20Typora%202.0%20%7C%20Typora%201.x-2B7A72.svg" alt="Obsidian, Typora 2.0, and Typora 1.x">
  <img src="https://img.shields.io/badge/dots-Standard%20%7C%20Pure%20Zero--Dots-534E96.svg" alt="Standard and Pure Zero-Dots editions">
</p>

<p align="center">
  <img src="assets/readme/hero.svg" width="100%" alt="Pelagic Glass side-by-side preview showing Light #E6EDF6 with fade dot-rails and Dark #111824 Pure Glass zero-dots callouts plus all 6 pelagic shark species">
</p>

## Core ideas

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="#variants"><img src="assets/readme/idea-01-glass.svg" alt="Three translucent frosted glass layers over ocean-slate canvas #E6EDF6 with 22px blur and 1px specular border" width="100%"></a><br>
      <img src="assets/readme/icon-01-glass.svg" width="16" height="16" alt="Liquid frosted glass dorsal fin icon"> <b>01 · Optical Liquid Glass</b><br>
      `22px` frosted blur + `1px` specular edges over `#E6EDF6` / `#111824` slate.<br>
      通透磨砂玻璃层叠，底层鲨群水印自然透出。
    </td>
    <td width="33%" valign="top">
      <a href="#icons"><img src="assets/readme/idea-02-sharks.svg" alt="Specimen wall showing 6 layered shark poses across Blue, Reef, Amber, Coral, Indigo, and Silver species" width="100%"></a><br>
      <img src="assets/readme/icon-02-sharks.svg" width="16" height="16" alt="Breach shark species icon"> <b>02 · 12 × 6 Shark Taxonomy</b><br>
      12 Kubai-layered poses color-coded into 6 pelagic shark species.<br>
      12 款分层鲨鱼姿态 × 6 种远洋物种色阶编码信息语义。
    </td>
    <td width="33%" valign="top">
      <a href="#variants"><img src="assets/readme/idea-03-variants.svg" alt="Comparison between Standard edition with dot matrix and Pure Glass zero-dots edition" width="100%"></a><br>
      <img src="assets/readme/icon-03-variants.svg" width="16" height="16" alt="Sleeping mako silver shark icon"> <b>03 · Standard or Pure Glass</b><br>
      Ship both **Standard** (dots + watermark) and **Pure (`-nodots`)** builds.<br>
      同时提供带点阵水印标准版与零点阵纯净磨砂版。
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="#icons"><img src="assets/readme/idea-04-callouts.svg" alt="Stacked Obsidian callout cards with aligned 5-dot fade rails and 28 official aliases" width="100%"></a><br>
      <img src="assets/readme/icon-04-callouts.svg" width="16" height="16" alt="Sonar reef jade shark icon"> <b>04 · 28 Official Callouts</b><br>
      All 13 Obsidian families & aliases with header-aligned fade dot rails.<br>
      全覆盖 13 大家族 28 个别名，附齐平渐隐点阵竖条与折合背鳍。
    </td>
    <td width="33%" valign="top">
      <a href="#install"><img src="assets/readme/idea-05-fallback.svg" alt="Two-tier handoff diagram from Pure CSS :not(.kubai-icon) fallback to Companion Motion Plugin" width="100%"></a><br>
      <img src="assets/readme/icon-05-fallback.svg" width="16" height="16" alt="Circle leopard amber shark icon"> <b>05 · Zero-Conflict Handoff</b><br>
      Pure CSS works standalone; companion plugin upgrades SVGs live.<br>
      纯 CSS 零依赖兜底，启用插件自动让位升级悬停动效。
    </td>
    <td width="33%" valign="top">
      <a href="#architecture"><img src="assets/readme/idea-06-pipeline.svg" alt="Single tokens directory compiling into Obsidian, Typora 2.0 TOML, and Typora 1.x CSS" width="100%"></a><br>
      <img src="assets/readme/icon-06-pipeline.svg" width="16" height="16" alt="Hammerhead coral shark icon"> <b>06 · One Token Source</b><br>
      2 JSON token files emit 23 verified outputs across 3 editors.<br>
      一套 Token 同步生成 Obsidian、Typora 2.0 与 Typora 1.x 全部产物。
    </td>
  </tr>
</table>

Built-in extras under the hood: **ANKS V2.2** File Explorer semantics (`Core/*`, `Topics/*/raw|sources|knowledge|outputs`, `Sidecar`, `Clippings`, `Now`, `.base`, `.canvas`, `.pdf`), **177** Obsidian & plugin UI icon mappings (including non-`lucide-` native classes, Crisp Launchpad/Tempo/Pulse/Now, and BRAT), `prefers-reduced-motion` support, and a live hot-reload preview studio.

> **Status:** [`v0.1.0`](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/v0.1.0) is published with pre-built assets (`23` verified build outputs, `98.2 KB` Obsidian plugin, BRAT-compatible root [`theme.css`](theme.css) + [`manifest.json`](manifest.json)). Typora 2.0 files validate cleanly against the official [`schemas/typora-theme-1.json`](schemas/typora-theme-1.json) spec; both Standard and Pure Glass (`-nodots`) builds are included in every release archive.

<a id="install"></a>
## Install

Hand this prompt to your coding agent:

```text
Clone or download https://github.com/alexxhchen-nu/pelagic-glass (v0.1.0),
verify with scripts/verify.mjs, and install Pelagic Glass into Typora themes
and/or my Obsidian vault using scripts/install-local.mjs.
```

Or install manually in under 2 minutes:

### Obsidian (BRAT or Release ZIP)

1. **Via BRAT (recommended for updates)**: open **Settings -> Community plugins -> BRAT -> Add Beta Theme** and enter `alexxhchen-nu/pelagic-glass`.
2. **Manual Theme install (Standard or Pure Glass)**: download `pelagic-glass-obsidian-theme.zip` (or `pelagic-glass-obsidian-theme-nodots.zip`) from [`v0.1.0`](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/v0.1.0), extract into `<vault>/.obsidian/themes/Pelagic Glass/` (or `Pelagic Glass Pure/`), then activate in **Appearance -> Themes**.
3. **Companion Motion Plugin (optional)**: download `pelagic-glass-obsidian-plugin.zip`, extract into `<vault>/.obsidian/plugins/pelagic-glass-icons/`, and enable **Pelagic Glass Icons** to unlock layered hover micro-motion, **Dots Engine** writing pulse, and `` ```dots `` blocks.

### Typora 1.x & Typora 2.0

- **Typora 1.x**: download `pelagic-glass-typora-1.zip`, copy all 4 `.css` files (`pelagic-glass`, `-dark`, `-nodots`, `-dark-nodots`) into Typora's theme folder (Windows `%APPDATA%\Typora\themes\`; macOS `~/Library/Application Support/abnerworks.Typora/themes`), restart Typora, and pick a variant.
- **Typora 2.0**: download `pelagic-glass-typora-2.zip` and copy all 4 theme folders (`pelagic-glass*` with `theme.toml` + `theme.css`) into Typora 2.0's themes folder.

### Build & install from source

```powershell
mise x node npm -- npm install
mise x node npm -- npm run build
mise x node -- node scripts/verify.mjs
mise x node -- node scripts/install-local.mjs --apply --obsidian-vault "<path-to-your-vault>"
```

Run `mise x node -- node scripts/preview-server.mjs` and open `http://127.0.0.1:4173` to inspect live light/dark blur sliders, all callout bar crafts, and the interactive `` ```dots `` generator.

<a id="variants"></a>
## Variants & platform support

| Edition | Canvas Backdrop | Callout Bar | Code Blocks | Built Targets |
| --- | --- | --- | --- | --- |
| **Standard** (`Pelagic Glass`) | Diagonal multi-color shark dot watermark + subtle `18px` dot grid | Aligned header-to-last-line fade dot rail (`6px` column) | Translucent glass + `18px` dot-grid texture | Obsidian · Typora 2.0 · Typora 1.x |
| **Pure Glass** (`Pelagic Glass Pure` / `*-nodots`) | Clean ambient ocean slate (`#E6EDF6` / `#111824`), zero dots | Clean directional accent tint, zero vertical dot rail | Pure frosted glass surface, zero dot grid | Obsidian · Typora 2.0 · Typora 1.x |

| Target | Light & Dark | Pure (`-nodots`) | Shark Icons | Dots Engine | Entry Artifact |
| --- | --- | --- | --- | --- | --- |
| **Obsidian Theme** | ✓ | ✓ | CSS Fallback (Callouts + UI + ANKS) | Static dot rail & grid | [`theme.css`](theme.css) |
| **Obsidian Plugin** (`pelagic-glass-icons`) | ✓ | Honors CSS | Live DOM layered motion | Writing pulse + `` ```dots `` | [`packages/obsidian-kubai-icons/`](packages/obsidian-kubai-icons/src/main.ts) |
| **Typora 2.0** | ✓ | ✓ | File tree + GitHub alerts | Static dot rail & grid | `dist/typora-2/pelagic-glass*/theme.toml` |
| **Typora 1.x** | ✓ | ✓ | Folder/doc/checkbox + alerts | Static dot rail & grid | `dist/typora-1/pelagic-glass*.css` |

<a id="icons"></a>
## Icon system & Dots Engine

- **Obsidian Core & Community Plugins (`177` classes)**: maps `lucide-*` navigation/settings/properties/Bases/Canvas icons, Obsidian native non-Lucide SVG classes (`sidebar-toggle-button-icon`, `links-coming-in`, `links-going-out`, `help`, `check-small`, `vault`, etc.), and active plugin icons (`crisp-launchpad`, `crisp-now`, `crisp-tempo`, `crisp-pulse`, `crisp-dsh`, `crisp-fe-*`, `BratIcon`), while explicitly excluding structural carets (`lucide-chevron-*`, `right-triangle`, `lucide-grip-vertical`, `.collapse-icon`).
- **ANKS V2.2 File Explorer Taxonomy**: automatically badges `Core/` (`Concepts`, `Entities`, `Frameworks`, `Indexes`, `Methods`, `Shared-Sources`, `System`), `Topics/`, direct topic folders, topic 4-pack subfolders (`raw`, `sources`, `knowledge`, `outputs`), `Sidecar/`, `Clippings/`, `Now/`, `Start Here.md`, and `.base` / `.canvas` / `.pdf` / image files — in both pure CSS and the companion plugin.
- **Dots Engine Blocks**: with the companion plugin enabled, the status bar renders a `16px` live writing pulse (`Idle` -> `Writing` -> `Saved`), and Markdown `` ```dots `` blocks render live frosted status cards:

````markdown
```dots
pattern: progressRing
lattice: circle
dot: round
label: Pelagic Glass Release
status: verified
progress: 100%
```
````

<a id="architecture"></a>
## Architecture

<p align="center">
  <img src="assets/readme/architecture.svg" width="100%" alt="Pelagic Glass single-source tokens/palette.json and tokens/icons.json compiling into Obsidian, Typora 2.0, and Typora 1.x targets">
</p>

| Component | Verified Output | Notes |
| --- | --- | --- |
| Build verification ([`scripts/verify.mjs`](scripts/verify.mjs)) | **23 / 23 artifacts PASS** | Validates Typora 2.0 TOML schema, CSS tokens, zero-dots purity, and all icon rules |
| Companion plugin bundle | **98.2 KB** CJS (`esbuild`) | Worker-free zero-React Dots Engine host + DOM `MutationObserver` |
| Obsidian CSS deduplication | 1 SVG URI per `(pose, species)` | Exposed as `--kubai-shark-*` custom properties in `.theme-light` / `.theme-dark` |

## Maintainer

<table>
  <tr>
    <td align="center" valign="top" width="180">
      <a href="https://github.com/alexxhchen-nu"><img src="https://github.com/alexxhchen-nu.png?size=128" width="64" height="64" alt="Xiaohan Chen GitHub avatar"><br><sub><b>Xiaohan Chen</b><br>@alexxhchen-nu</sub></a>
    </td>
    <td valign="top">
      Designed and maintained by <b>Xiaohan Chen</b> (<a href="https://x.com/_axchen_">@_axchen_</a>).<br><br>
      Built around layered iconography grammar from <a href="https://github.com/kubai087/kubai-icons">Kubai Icons</a> and the dot-matrix animation core from <a href="https://dotsengine.dev/">Dots Engine</a>.
    </td>
  </tr>
</table>

## Learn more

| | |
| --- | --- |
| **Tokens** | [`tokens/palette.json`](tokens/palette.json) · [`tokens/icons.json`](tokens/icons.json) · [`schemas/typora-theme-1.json`](schemas/typora-theme-1.json) |
| **Builders** | [`scripts/build-themes.mjs`](scripts/build-themes.mjs) · [`scripts/build-plugin.mjs`](scripts/build-plugin.mjs) · [`scripts/verify.mjs`](scripts/verify.mjs) · [`scripts/install-local.mjs`](scripts/install-local.mjs) |
| **Obsidian** | [`theme.css`](theme.css) · [`manifest.json`](manifest.json) · [`packages/obsidian-kubai-icons/`](packages/obsidian-kubai-icons/src/main.ts) |
| **Releases** | [`v0.1.0` Release Assets](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/v0.1.0) · [Issue Tracker](https://github.com/alexxhchen-nu/pelagic-glass/issues) |
| **Credits** | [Kubai Icons](https://github.com/kubai087/kubai-icons) by [@kubai087](https://github.com/kubai087) (MIT) · [Dots Engine](https://dotsengine.dev/) by Dobroslav Radosavljevič |

## License

- Theme suite, token pipeline, and Obsidian companion wrapper: [MIT License](LICENSE).
- Adapted zero-React Dots Engine core (`packages/dots-engine-core/`): MIT License with the Commons Clause — see [`packages/dots-engine-core/LICENSE-DOTS-ENGINE.md`](packages/dots-engine-core/LICENSE-DOTS-ENGINE.md).
- Shark icon design grammar: derived from [Kubai Icons](https://github.com/kubai087/kubai-icons) under the MIT License.
