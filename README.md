# Pelagic Glass — 多色鲨鱼宇宙 × 液态磨砂玻璃主题套件

> **Pelagic Glass** (`#E6EDF6` / `#111824`) is a translucent ocean-slate and liquid frosted-glass Markdown theme suite for **Obsidian**, **Typora 2.0**, and **Typora 1.x**, featuring 12 Kubai-grammar layered shark poses across 6 pelagic species, static diagonal shark-school watermarks, full ANKS semantic icon mapping, and **[Dots Engine](https://dotsengine.dev/)** micro-animations.

由同一套设计 Token（[`tokens/palette.json`](tokens/palette.json) + [`tokens/icons.json`](tokens/icons.json)）驱动，提供 **标准版（Dots + 鲨群水印）** 与 **Pure Glass 纯净无点阵版（`*-nodots`）** 两套风格，一键输出三端产物：

1. **Obsidian 主题 + 伴侣动效插件**
   - **主题包**：[`theme.css`](theme.css) + [`manifest.json`](manifest.json)（仓库根目录直接兼容 BRAT / Obsidian 社区安装；另有 `Pelagic Glass Pure` 无点阵纯净版）
   - **官方 Callout 全覆盖**：13 大家族 / 28 个官方 Callout 标识及别名（`note`/`default`、`abstract`/`summary`/`tldr`、`info`、`todo`、`tip`/`hint`、`important`、`success`/`check`/`done`、`question`/`help`/`faq`、`warning`/`attention`、`caution`、`failure`/`fail`/`missing`、`danger`/`error`、`bug`、`example`、`quote`/`cite`），纯 CSS 即带物种色阶点阵竖条与可折叠迷你鲨鱼背鳍
   - **全界面 + `agy-ANKS` 语义图标**：覆盖 Obsidian 核心 Ribbon、侧边栏、标签页、设置弹窗、属性元数据、Bases/Canvas、非 `lucide-` 原生类名（`sidebar-toggle-button-icon`、`links-coming-in`、`help` 等）、Crisp/BRAT 插件图标，以及 ANKS V2.2 目录树（`Core/*`、`Topics/*/{raw,sources,knowledge,outputs}`、`Sidecar`、`Clippings`、`Now`、`Start Here.md`）与 `.base`/`.canvas`/`.pdf` 扩展名；纯 CSS 主题零依赖兜底，启用伴侣插件 `Pelagic Glass Icons`（`pelagic-glass-icons`）后无缝升级为分层悬停微动效与 **Dots Engine** 状态栏脉搏灯 / ` ```dots ` 代码块
2. **Typora 1.x 主题** (`dist/typora-1/pelagic-glass*.css`) — 浅色、深色、零点阵纯净版共 4 份，开箱适配 Typora 1.x，含鲨鱼目录树、复选框与 GitHub Alerts
3. **Typora 2.0 主题** (`dist/typora-2/pelagic-glass*/`) — 对齐官方 `schemas/typora-theme-1.json` 规范，含 `window-glass` 磨砂透出与对角线静置鲨群水印
4. **交互玻璃工作台** (`dist/preview/index.html` / `http://127.0.0.1:4173`) — 热重载预览、浅/深同屏对比、Callout 三形态切换、全量 12 姿态图标墙与 Obsidian/`agy-ANKS` 覆盖总览

---

## 安装方式（GitHub Releases / BRAT / 本地脚本）

### 1. Obsidian（支持 BRAT 与 Release 手动安装）

- **通过 BRAT 安装主题**：在 Obsidian 安装 `BRAT` 后，选择 `Add Beta Theme`，输入本仓库地址 `alexxhchen-nu/pelagic-glass`。
- **手动安装主题（标准版或 Pure 无点阵版）**：从 [Releases](https://github.com/alexxhchen-nu/pelagic-glass/releases) 下载 `pelagic-glass-obsidian-theme.zip`（或 `pelagic-glass-obsidian-theme-nodots.zip`），解压到 `<你的Vault>/.obsidian/themes/Pelagic Glass/`（或 `Pelagic Glass Pure/`），再到 **Settings -> Appearance -> Themes** 启用。
- **安装伴侣动效插件（可选，解锁分层悬停微动效与 Dots Engine）**：下载 `pelagic-glass-obsidian-plugin.zip`，解压到 `<你的Vault>/.obsidian/plugins/pelagic-glass-icons/`，开启 **Pelagic Glass Icons**。

### 2. Typora 1.x & Typora 2.0

- **Typora 1.x**：下载 `pelagic-glass-typora-1.zip`，将 4 个 `.css` 文件复制到 Typora 主题目录（Windows 为 `%APPDATA%\Typora\themes\`），重启 Typora 后选择 **Pelagic Glass** / **Pelagic Glass Dark** / **Pelagic Glass Nodots**。
- **Typora 2.0**：下载 `pelagic-glass-typora-2.zip`，将 4 个主题文件夹放入 Typora 2.0 主题目录重启即可。

### 3. 本机源码构建与一键安装

```powershell
mise x node npm -- npm install
mise x node npm -- npm run build
mise x node -- node scripts/verify.mjs
mise x node -- node scripts/preview-server.mjs
```

一键部署到本机 Typora 与指定 Obsidian Vault（先预览路径再 `--apply`）：

```powershell
mise x node -- node scripts/install-local.mjs --dry-run --obsidian-vault "C:\Users\xiaohanchen\Vaults\agy-ANKS"
mise x node -- node scripts/install-local.mjs --apply --obsidian-vault "C:\Users\xiaohanchen\Vaults\agy-ANKS"
```

---

## Dots Engine 联动说明

在启用伴侣插件后：
1. **状态栏写作脉搏灯**：底部状态栏显示 `16px` 点阵灯（`Idle -> Writing -> Saved` 平滑 morph）。
2. **` ```dots ` 状态卡片**：在笔记中使用 `dots` 代码块嵌入点阵进度卡：

```dots
pattern: progressRing
lattice: circle
dot: round
label: Pelagic Glass v0.1.0
status: ready
progress: 100%
```

---

## Credits & Licenses

- **Icon Architecture & Layered Motion Grammar**: [Kubai Icons](https://github.com/kubai087/kubai-icons) (`kubai-icons` & `kubai-icons-static`) by [@kubai087](https://github.com/kubai087) — MIT License.
- **Dot Matrix Engine**: [Dots Engine](https://dotsengine.dev/) by Dobroslav Radosavljevič — adapted zero-React pure-TS core under the MIT License with the Commons Clause (see [`packages/dots-engine-core/LICENSE-DOTS-ENGINE.md`](packages/dots-engine-core/LICENSE-DOTS-ENGINE.md)).
- **Theme & Companion Plugin**: Xiaohan Chen ([@_axchen_](https://x.com/_axchen_)) — [`LICENSE`](LICENSE) (MIT).
