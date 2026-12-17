<p align="center">
  <a href="https://github.com/alexxhchen-nu/pelagic-glass"><img src="assets/readme/pelagic-mark.svg" alt="Pelagic Glass liquid frosted glass emblem with layered shark dorsal fin" width="112"></a>
</p>

<h1 align="center">🦈 Pelagic Glass</h1>

<p align="center"><strong>🧊 Liquid Frosted Glass · 🌊 Multi-Species Pelagic Icons · ⚡ Dots Engine</strong></p>

<p align="center">
  Translucent ocean-slate plates (<code>#E6EDF6</code> / <code>#111824</code>) driven by one token source, pairing 12 layered shark poses across 6 species with theme-synced Dots Engine pulse.
</p>

<p align="center">
  <strong>🌐 English</strong> · <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="#install"><b>🚀 Install</b></a> ·
  <a href="#fonts"><b>🔤 Fonts</b></a> ·
  <a href="#variants"><b>🫧 Variants</b></a> ·
  <a href="#icons"><b>🦈 Icon System</b></a> ·
  <a href="#architecture"><b>🏗️ Architecture</b></a> ·
  <a href="https://community.obsidian.md/themes/pelagic-glass"><b>🟣 Obsidian Community</b></a> ·
  <a href="https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1"><b>📦 Releases</b></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"></a>
  <a href="https://community.obsidian.md/themes/pelagic-glass"><img src="https://img.shields.io/badge/obsidian-Community%20Theme-534E96.svg" alt="Obsidian Community Theme"></a>
  <a href="https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1"><img src="https://img.shields.io/badge/release-0.1.1-3E638B.svg" alt="release 0.1.1"></a>
  <img src="https://img.shields.io/badge/platforms-Obsidian%20%7C%20Typora%202.0%20%7C%20Typora%201.x-2B7A72.svg" alt="Obsidian, Typora 2.0, and Typora 1.x">
  <img src="https://img.shields.io/badge/dots-Standard%20%7C%20Pure%20Zero--Dots-534E96.svg" alt="Standard and Pure Zero-Dots editions">
</p>

<p align="center">
  <img src="assets/readme/hero.svg" width="100%" alt="Pelagic Glass bilingual English and Chinese preview showing Light #E6EDF6 with fade dot-rails and Dark #111824 Pure Glass zero-dots callouts plus all 6 pelagic shark species">
</p>

## ✨ Core ideas

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="#variants"><img src="assets/readme/idea-01-glass.svg" alt="Three translucent frosted glass layers over ocean-slate canvas #E6EDF6 with 22px blur and 1px specular border" width="100%"></a><br>
      <img src="assets/readme/icon-01-glass.svg" width="16" height="16" alt="Liquid frosted glass dorsal fin icon"> <b>01 · 🧊 Optical Liquid Glass</b><br>
      <code>22px</code> frosted blur + <code>1px</code> specular edges over <code>#E6EDF6</code> / <code>#111824</code> slate.
    </td>
    <td width="33%" valign="top">
      <a href="#icons"><img src="assets/readme/idea-02-sharks.svg" alt="Specimen wall showing 6 layered shark poses across Blue, Reef, Amber, Coral, Indigo, and Silver species" width="100%"></a><br>
      <img src="assets/readme/icon-02-sharks.svg" width="16" height="16" alt="Breach shark species icon"> <b>02 · 🦈 12 × 6 Shark Taxonomy</b><br>
      12 Kubai-layered poses color-coded into 6 pelagic shark species.
    </td>
    <td width="33%" valign="top">
      <a href="#variants"><img src="assets/readme/idea-03-variants.svg" alt="Comparison between Standard edition with dot matrix and Pure Glass zero-dots edition" width="100%"></a><br>
      <img src="assets/readme/icon-03-variants.svg" width="16" height="16" alt="Sleeping mako silver shark icon"> <b>03 · 🫧 Standard or Pure Glass</b><br>
      Ship both <strong>Standard</strong> (dots + watermark) and <strong>Pure (<code>-nodots</code>)</strong> builds.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="#icons"><img src="assets/readme/idea-04-callouts.svg" alt="Stacked bilingual Obsidian callout cards with aligned fade rails and 28 official aliases" width="100%"></a><br>
      <img src="assets/readme/icon-04-callouts.svg" width="16" height="16" alt="Sonar reef jade shark icon"> <b>04 · 🎨 28 Official Callouts</b><br>
      All 13 Obsidian families &amp; aliases with header-aligned fade dot rails.
    </td>
    <td width="33%" valign="top">
      <a href="#install"><img src="assets/readme/idea-05-fallback.svg" alt="Two-tier handoff diagram from Pure CSS :not(.kubai-icon) fallback to Companion Motion Plugin" width="100%"></a><br>
      <img src="assets/readme/icon-05-fallback.svg" width="16" height="16" alt="Circle leopard amber shark icon"> <b>05 · ⚡ Zero-Conflict Handoff</b><br>
      Pure CSS works standalone; companion plugin upgrades SVGs live.
    </td>
    <td width="33%" valign="top">
      <a href="#architecture"><img src="assets/readme/idea-06-pipeline.svg" alt="Single tokens directory compiling into Obsidian, Typora 2.0 TOML, and Typora 1.x CSS" width="100%"></a><br>
      <img src="assets/readme/icon-06-pipeline.svg" width="16" height="16" alt="Hammerhead coral shark icon"> <b>06 · 🛠️ One Token Source</b><br>
      2 JSON token files emit 23 verified outputs across 3 editors.
    </td>
  </tr>
</table>

🌊 Built-in extras under the hood: **ANKS V2.2** File Explorer semantics (`Core/*`, `Topics/*/raw|sources|knowledge|outputs`, `Sidecar`, `Clippings`, `Now`, `.base`, `.canvas`, `.pdf`), **177** Obsidian & plugin UI icon mappings (including non-`lucide-` native classes, Crisp Launchpad/Tempo/Pulse/Now, and BRAT), `prefers-reduced-motion` support, and a live hot-reload preview studio.

> **✅ Status:** Published on [Obsidian Community Themes](https://community.obsidian.md/themes/pelagic-glass) and GitHub [`0.1.1`](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1) with pre-built assets (`23` verified build outputs, companion Obsidian plugin, BRAT-compatible root [`theme.css`](theme.css) + [`manifest.json`](manifest.json)). Typora 2.0 files validate cleanly against the official [`schemas/typora-theme-1.json`](schemas/typora-theme-1.json) spec; both Standard and Pure Glass (`-nodots`) builds are included in every release archive.

<a id="screenshots"></a>
## 📸 Real app screenshots

Real desktop captures of Pelagic Glass loaded inside **Obsidian** (with `pelagic-glass-icons` companion plugin) and **Typora**, using the built-in `Cal Sans` + **Combo B** bilingual font stack:

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/obsidian-light.png" width="100%" alt="Real Obsidian Light Standard screenshot showing Pelagic Glass frosted ocean-slate canvas, ANKS shark folder icons, aligned fade dot-rail callouts, Cal Sans headings, and blue Dots Engine Idle pulse"><br>
      <b>🟣 Obsidian · Light Standard (<code>Pelagic Glass</code>)</b><br>
      ANKS shark explorer + aligned fade dot rails + theme-synced <code>Idle</code> pulse.
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/obsidian-dark-pure.png" width="100%" alt="Real Obsidian Dark Pure Glass screenshot showing Pelagic Glass Pure zero-dots #111824 frosted cards, directional specular rims, Cal Sans bilingual headings, and multi-species shark icons"><br>
      <b>🧊 Obsidian · Dark Pure Glass (<code>Pelagic Glass Pure</code>)</b><br>
      Clean <code>#111824</code> zero-dots frosted cards with directional tint &amp; specular rims.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/typora-light.png" width="100%" alt="Real Typora Light Standard screenshot showing Pelagic Glass dot-grid sidebar, shark file tree icons, Cal Sans bilingual headings, and frosted callouts"><br>
      <b>📝 Typora · Light Standard (<code>pelagic-glass</code>)</b><br>
      Dot-grid sidebar &amp; shark tree icons paired with bilingual <code>Cal Sans</code> headings.
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/typora-dark.png" width="100%" alt="Real Typora Dark Standard screenshot showing Pelagic Glass dark ocean-slate sheet, fade dot-rail callouts, and multi-color sidebar shark icons"><br>
      <b>🌊 Typora · Dark Standard (<code>pelagic-glass-dark</code>)</b><br>
      Deep ocean-slate frosted sheet with crisp inline code badges &amp; callout dot rails.
    </td>
  </tr>
</table>

<a id="install"></a>
## 🚀 Install

Hand this prompt to your coding agent:

```text
Clone or download https://github.com/alexxhchen-nu/pelagic-glass (0.1.1),
verify with scripts/verify.mjs, and install Pelagic Glass into Typora themes
and/or my Obsidian vault using scripts/install-local.mjs.
```

Or install manually in under 2 minutes:

### 🟣 Obsidian (Community Theme, BRAT, or Release ZIP)

1. **🟣 Official Obsidian Community Theme (recommended, 1-click install)**: open [Pelagic Glass on Obsidian Community](https://community.obsidian.md/themes/pelagic-glass) and click **Add to Obsidian**, or search **Pelagic Glass** in **Settings -> Appearance -> Themes -> Manage**.
2. **⚡ Via BRAT (for early updates)**: open **Settings -> Community plugins -> BRAT -> Add Beta Theme** and enter `alexxhchen-nu/pelagic-glass`.
3. **🎨 Manual Pure Glass / Standard install**: download `pelagic-glass-obsidian-theme.zip` (or `pelagic-glass-obsidian-theme-nodots.zip` for zero-dots Pure Glass) from [`0.1.1`](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1), extract into `<vault>/.obsidian/themes/Pelagic Glass/` (or `Pelagic Glass Pure/`), then activate in **Appearance -> Themes**.
4. **🦈 Companion Motion Plugin (optional)**: download `pelagic-glass-obsidian-plugin.zip`, extract into `<vault>/.obsidian/plugins/pelagic-glass-icons/`, and enable **Pelagic Glass Icons** to unlock layered hover micro-motion, theme-synced **Dots Engine** writing pulse, and `` ```dots `` blocks.

### 📝 Typora 1.x & Typora 2.0

- **🧊 Typora 1.x**: download `pelagic-glass-typora-1.zip` from [`0.1.1`](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1), copy all 4 `.css` files (`pelagic-glass`, `-dark`, `-nodots`, `-dark-nodots`) into Typora's theme folder (Windows `%APPDATA%\Typora\themes\`; macOS `~/Library/Application Support/abnerworks.Typora/themes`), restart Typora, and pick a variant.
- **🌊 Typora 2.0**: download `pelagic-glass-typora-2.zip` and copy all 4 theme folders (`pelagic-glass*` with `theme.toml` + `theme.css`) into Typora 2.0's themes folder (also submitted to [Typora Theme Gallery PR #629](https://github.com/typora/theme.typora.io/pull/629)).

### 🛠️ Build & install from source

```powershell
mise x node npm -- npm install
mise x node npm -- npm run build
mise x node -- node scripts/verify.mjs
mise x node -- node scripts/install-local.mjs --apply --obsidian-vault "<path-to-your-vault>"
```

Run `mise x node -- node scripts/preview-server.mjs` and open `http://127.0.0.1:4173` to inspect live light/dark blur sliders, all callout bar crafts, and the interactive `` ```dots `` generator.

<a id="fonts"></a>
## 🔤 Default & recommended fonts

Pelagic Glass ships with tuned bilingual CJK/Latin defaults in [`tokens/palette.json`](tokens/palette.json) (`16px` base size, `1.75` line-height, `760px` line width, `14px` monospace), active out of the box across Obsidian, Typora 2.0, and Typora 1.x:

| Role | Built-in Theme Stack (`tokens/palette.json`) | Notes |
| --- | --- | --- |
| 🧭 **UI / Interface** | `DejaVu Sans`, `Microsoft YaHei UI`, `阿里巴巴普惠体 2.0`, `PingFang SC`, `Noto Sans SC` | Clean editorial UI chrome across Windows, macOS, and Linux |
| 🏷️ **Headings (`H1–H6`)** | `Cal Sans`, `DejaVu Sans`, `ABC Areal Superfamily Variable`, `阿里巴巴普惠体 2.0`, `Microsoft YaHei UI`, `PingFang SC`, `Noto Sans SC` | Geometric display headings (`Cal Sans`) pairing seamlessly with Combo B CJK fallback |
| 📖 **Reading & Text** | `DejaVu Sans`, `ABC Areal Superfamily Variable`, `阿里巴巴普惠体 2.0`, `Microsoft YaHei UI`, `PingFang SC`, `Noto Sans SC`, `Lucida Console` | Crisp technical legibility with warm bilingual CJK weights |
| 💻 **Monospace & Code** | `Lucida Console`, `JetBrains Mono`, `iA Writer Mono V Regular`, `iA Writer Mono`, `Cascadia Code`, `Consolas`, `Noto Sans SC` | Sharp terminal monospace first, ligatures and writer mono fallback second |

### 🎯 Copy-ready Obsidian font presets (**Settings -> Appearance -> Font**)

- **📐 Preset B · Crisp Editorial & Technical (Built-in Default / Recommended)**
  - **Interface Font**: `DejaVu Sans, Microsoft YaHei UI, 阿里巴巴普惠体 2.0`
  - **Text Font**: `DejaVu Sans, ABC Areal Superfamily Variable, Lucida Console`
  - **Monospace Font**: `Lucida Console, JetBrains Mono, iA Writer Mono V Regular`
  - **Headings (`H1–H6`)**: Handled automatically by the theme (`Cal Sans` first -> Combo B fallback if not installed)
  - **Base Font Size**: `16px`
- **🧊 Preset A · Bilingual Modern Glass (Alternative)**
  - **Interface & Text Font**: `Inter, HarmonyOS Sans SC, MiSans, Noto Sans SC, Segoe UI, Microsoft YaHei UI`
  - **Monospace Font**: `iA Writer Mono V Regular, Paper Mono, Departure Mono, Consolas`

> **💡 Font Tips:** Every preset degrades gracefully to built-in OS fonts (`PingFang SC` on macOS, `Segoe UI` + `Microsoft YaHei UI` on Windows) with zero extra installs. For full optical polish, pair with free open-source families: `Cal Sans`, `Inter`, `HarmonyOS Sans SC`, `MiSans`, `Noto Sans SC`, `iA Writer Mono`, `JetBrains Mono`, `Departure Mono`, and `Alibaba PuHuiTi 2.0`.

<a id="variants"></a>
## 🫧 Variants & platform support

| Edition | Canvas Backdrop | Callout Bar | Code Blocks | Built Targets |
| --- | --- | --- | --- | --- |
| **🌊 Standard** (`Pelagic Glass`) | Diagonal multi-color shark dot watermark + subtle `18px` dot grid | Aligned header-to-last-line fade dot rail (`6px` column) | Translucent glass + `18px` dot-grid texture | Obsidian · Typora 2.0 · Typora 1.x |
| **🧊 Pure Glass** (`Pelagic Glass Pure` / `*-nodots`) | Clean ambient ocean slate (`#E6EDF6` / `#111824`), zero dots | Clean directional accent tint, zero vertical dot rail | Pure frosted glass surface, zero dot grid | Obsidian · Typora 2.0 · Typora 1.x |

| Target | Light & Dark | Pure (`-nodots`) | Shark Icons | Dots Engine | Entry Artifact |
| --- | --- | --- | --- | --- | --- |
| **🟣 Obsidian Theme** | ✅ | ✅ | CSS Fallback (Callouts + UI + ANKS) | Static dot rail & grid | [`theme.css`](theme.css) |
| **⚡ Obsidian Plugin** (`pelagic-glass-icons`) | ✅ | Honors CSS | Live DOM layered motion | Theme-synced pulse + `` ```dots `` | [`packages/obsidian-kubai-icons/`](packages/obsidian-kubai-icons/src/main.ts) |
| **📝 Typora 2.0** | ✅ | ✅ | File tree + GitHub alerts | Static dot rail & grid | `dist/typora-2/pelagic-glass*/theme.toml` |
| **📝 Typora 1.x** | ✅ | ✅ | Folder/doc/checkbox + alerts | Static dot rail & grid | `dist/typora-1/pelagic-glass*.css` |

<a id="icons"></a>
## 🦈 Icon system & Dots Engine

- **🧭 Obsidian Core & Community Plugins (`177` classes)**: maps `lucide-*` navigation/settings/properties/Bases/Canvas icons, Obsidian native non-Lucide SVG classes (`sidebar-toggle-button-icon`, `links-coming-in`, `links-going-out`, `help`, `check-small`, `vault`, etc.), and active plugin icons (`crisp-launchpad`, `crisp-now`, `crisp-tempo`, `crisp-pulse`, `crisp-dsh`, `crisp-fe-*`, `BratIcon`), while explicitly excluding structural carets (`lucide-chevron-*`, `right-triangle`, `lucide-grip-vertical`, `.collapse-icon`).
- **🗂️ ANKS V2.2 File Explorer Taxonomy**: automatically badges `Core/` (`Concepts`, `Entities`, `Frameworks`, `Indexes`, `Methods`, `Shared-Sources`, `System`), `Topics/`, direct topic folders, topic 4-pack subfolders (`raw`, `sources`, `knowledge`, `outputs`), `Sidecar/`, `Clippings/`, `Now/`, `Start Here.md`, and `.base` / `.canvas` / `.pdf` / image files — in both pure CSS and the companion plugin.
- **⚡ Theme-Synced Writing Pulse & Dots Blocks**: the status bar's `16px` Dots Engine pulse (`Idle` -> `Writing` -> `Saved`) and `` ```dots `` cards dynamically read the active Obsidian theme accent (`--interactive-accent` / `--color-accent`, or your chosen shark species in plugin settings) instead of staying static grey, syncing automatically on theme or CSS changes:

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
## 🏗️ Architecture

<p align="center">
  <img src="assets/readme/architecture.svg" width="100%" alt="Pelagic Glass single-source tokens/palette.json and tokens/icons.json compiling into Obsidian, Typora 2.0, and Typora 1.x targets">
</p>

| Component | Verified Output | Notes |
| --- | --- | --- |
| 🧪 Build verification ([`scripts/verify.mjs`](scripts/verify.mjs)) | **23 / 23 artifacts PASS** | Validates Typora 2.0 TOML schema, CSS tokens, zero-dots purity, and all icon rules |
| ⚡ Companion plugin bundle | CJS bundle (`esbuild`) | Worker-free zero-React Dots Engine host + DOM `MutationObserver` |
| 🎨 Obsidian CSS deduplication | 1 SVG URI per `(pose, species)` | Exposed as `--kubai-shark-*` custom properties in `.theme-light` / `.theme-dark` |

## 👤 Maintainer

<table>
  <tr>
    <td align="center" valign="top" width="180">
      <a href="https://github.com/alexxhchen-nu"><img src="https://github.com/alexxhchen-nu.png?size=128" width="64" height="64" alt="Xiaohan Chen GitHub avatar"><br><sub><b>Xiaohan Chen</b><br>@alexxhchen-nu</sub></a>
    </td>
    <td valign="top">
      Designed and maintained by <b>Xiaohan Chen</b> (<a href="https://x.com/_axchen_">@_axchen_</a>).<br><br>
      🦈 Built around layered iconography grammar from <a href="https://github.com/kubai087/kubai-icons">Kubai Icons</a> and the dot-matrix animation core from <a href="https://dotsengine.dev/">Dots Engine</a>.
    </td>
  </tr>
</table>

## 📚 Learn more

| | |
| --- | --- |
| **🎨 Tokens** | [`tokens/palette.json`](tokens/palette.json) · [`tokens/icons.json`](tokens/icons.json) · [`schemas/typora-theme-1.json`](schemas/typora-theme-1.json) |
| **🛠️ Builders** | [`scripts/build-themes.mjs`](scripts/build-themes.mjs) · [`scripts/build-plugin.mjs`](scripts/build-plugin.mjs) · [`scripts/verify.mjs`](scripts/verify.mjs) · [`scripts/install-local.mjs`](scripts/install-local.mjs) |
| **🟣 Obsidian** | [Obsidian Community Theme](https://community.obsidian.md/themes/pelagic-glass) · [`theme.css`](theme.css) · [`manifest.json`](manifest.json) · [`packages/obsidian-kubai-icons/`](packages/obsidian-kubai-icons/src/main.ts) |
| **📦 Releases** | [`0.1.1` Release Assets](https://github.com/alexxhchen-nu/pelagic-glass/releases/tag/0.1.1) · [Typora Gallery PR #629](https://github.com/typora/theme.typora.io/pull/629) · [Issue Tracker](https://github.com/alexxhchen-nu/pelagic-glass/issues) |
| **🙏 Credits** | [Kubai Icons](https://github.com/kubai087/kubai-icons) by [@kubai087](https://github.com/kubai087) (MIT) · [Dots Engine](https://dotsengine.dev/) by Dobroslav Radosavljevič |

## 📄 License

- ⚖️ Theme suite, token pipeline, and Obsidian companion wrapper: [MIT License](LICENSE).
- ⚡ Adapted zero-React Dots Engine core (`packages/dots-engine-core/`): MIT License with the Commons Clause — see [`packages/dots-engine-core/LICENSE-DOTS-ENGINE.md`](packages/dots-engine-core/LICENSE-DOTS-ENGINE.md).
- 🦈 Shark icon design grammar: derived from [Kubai Icons](https://github.com/kubai087/kubai-icons) under the MIT License.
