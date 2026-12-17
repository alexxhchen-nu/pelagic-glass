import {
  SHARK_MOTION_CSS,
  SHARK_POSES,
  SHARK_SPECIES,
  SHARK_SPECIES_KEYS,
} from "../../packages/shark-icons/catalog.ts";

/**
 * Emit a self-contained interactive preview studio (dist/preview/index.html)
 * showcasing the Full Shark-Universe Liquid Glass Theme:
 * - Static full-page diagonal multi-color shark watermark over #DBE4F0 / #111824
 * - 12 Kubai-grammar layered shark poses x 6 species colors across all UI & Callouts
 * - Live Dots Engine writing pulse, ```dots``` generator, and ?view=shark Solo mode
 */
export function buildPreviewHtml({ palette, iconsConfig, calloutCraftMap, motionBundleJs }) {
  const light = palette.light;
  const dark = palette.dark;
  const typo = palette.typography;
  const sharks = palette.sharks || SHARK_SPECIES;

  const sidebarItems = [
    { kind: "folder", groupId: "g1", pose: "shark-folder-open", species: "reef", label: "01 - 鲨鱼主题与玻璃规范", depth: 0 },
    { kind: "doc", docId: "guide", folderGroup: "g1", pose: "shark-doc", species: "blue", label: "Shark Glass 双语排版指南.md", depth: 1, active: true },
    { kind: "doc", docId: "typora2", folderGroup: "g1", pose: "shark-doc", species: "silver", label: "Typora 2.0 主题变量对照.md", depth: 1, active: false },
    { kind: "folder", groupId: "g2", pose: "shark-folder-open", species: "reef", label: "02 - 物种配色与组件", depth: 0 },
    { kind: "doc", docId: "callouts", folderGroup: "g2", pose: "shark-hammer", species: "indigo", label: "Callouts 与知识图谱.md", depth: 1, active: false },
    { kind: "doc", docId: "dots", folderGroup: "g2", pose: "shark-breach", species: "amber", label: "Dots 脉搏与进度状态块.md", depth: 1, active: false },
    { kind: "doc", docId: "release", folderGroup: "", pose: "shark-tooth", species: "coral", label: "发布清单与致谢墙.md", depth: 0, active: false },
  ];

  const ribbonIcons = [
    ["shark-fin", "blue", "侧边栏", "toggle-sidebar"],
    ["shark-sonar", "reef", "全局检索", "search"],
    ["shark-folder-open", "blue", "文件树", "files"],
    ["shark-hammer", "indigo", "关系图谱", "graph"],
    ["shark-breach", "amber", "每日笔记", "daily"],
    ["shark-tooth", "coral", "星标收藏", "stars"],
    ["shark-sleep", "silver", "主题设置", "settings"],
  ];

  const calloutCards = [
    [
      "note",
      "NOTE · 大青鲨",
      "左侧静置渐变点阵竖条与标题及末行齐平对齐，搭配无框纯净标题与可折叠鲨鱼背鳍，底层静置多色鲨群透过磨砂玻璃自然透出。",
      sharks.blue.light,
      sharks.blue.dark,
    ],
    [
      "tip",
      "TIP · 礁鲨青",
      "点击任意 Callout 标题即可折叠/展开，右侧迷你鲨鱼背鳍随开合优雅旋转；悬停触发顶部高光掠影。",
      sharks.reef.light,
      sharks.reef.dark,
    ],
    [
      "important",
      "IMPORTANT · 鲸鲨靛",
      "整页底层采用静置对角线多色鲨群点阵水印，穿过 #DBE4F0 上方 22px 液态磨砂玻璃自然折射。",
      sharks.indigo.light,
      sharks.indigo.dark,
    ],
    [
      "warning",
      "WARNING · 豹纹琥珀",
      "通过下方开关按钮，你可以对比静置渐变点阵竖条、折叠背鳍高光，或按需勾选可选轻柔脉冲效果。",
      sharks.amber.light,
      sharks.amber.dark,
    ],
    [
      "danger",
      "DANGER · 珊瑚红鲨",
      "珊瑚红静置渐变点阵竖条与锯齿鲨标识，醒目提醒关键风险而不显得杂乱。",
      sharks.coral.light,
      sharks.coral.dark,
    ],
  ];

  const coverageCallouts = [
    ["note / default", "note"],
    ["abstract / summary / tldr", "abstract"],
    ["info", "info"],
    ["todo", "todo"],
    ["tip / hint", "tip"],
    ["important", "important"],
    ["success / check / done", "success"],
    ["question / help / faq", "question"],
    ["warning / attention", "warning"],
    ["caution", "caution"],
    ["failure / fail / missing", "failure"],
    ["danger / error", "danger"],
    ["bug", "bug"],
    ["example", "example"],
    ["quote / cite", "quote"],
  ].map(([label, key]) => ({
    label,
    pose: iconsConfig.calloutIcons[key]?.pose || "shark-doc",
    species: iconsConfig.calloutIcons[key]?.species || "blue",
  }));

  const coverageUiItems = [
    ["sidebar-toggle-button-icon", "sidebar-toggle-button-icon"],
    ["links-coming-in", "links-coming-in"],
    ["links-going-out", "links-going-out"],
    ["help", "help"],
    ["lucide-palette (设置外观)", "lucide-palette"],
    ["lucide-key-round (密钥)", "lucide-key-round"],
    ["lucide-table (Bases)", "lucide-table"],
    ["lucide-git-branch", "lucide-git-branch"],
    ["crisp-launchpad", "crisp-launchpad"],
    ["crisp-now", "crisp-now"],
    ["crisp-tempo", "crisp-tempo"],
    ["crisp-pulse", "crisp-pulse"],
    ["crisp-dsh", "crisp-dsh"],
    ["crisp-fe-dual-pane", "crisp-fe-dual-pane"],
    ["BratIcon", "BratIcon"],
  ].map(([label, key]) => ({
    label,
    pose: iconsConfig.obsidianLucideMap[key]?.pose || "shark-fin",
    species: iconsConfig.obsidianLucideMap[key]?.species || "blue",
  }));

  const anksCfg = iconsConfig.anksExplorerIcons || {};
  const coverageAnksItems = [
    ["Core/", anksCfg.exactPaths?.["Core"]],
    ["Core/Concepts/", anksCfg.exactPaths?.["Core/Concepts"]],
    ["Core/Frameworks/", anksCfg.exactPaths?.["Core/Frameworks"]],
    ["Core/Shared-Sources/", anksCfg.exactPaths?.["Core/Shared-Sources"]],
    ["Topics/", anksCfg.exactPaths?.["Topics"]],
    ["Topics/<topic>/", anksCfg.topicChild],
    ["Topics/*/raw/", anksCfg.topicSubfolders?.raw],
    ["Topics/*/sources/", anksCfg.topicSubfolders?.sources],
    ["Topics/*/knowledge/", anksCfg.topicSubfolders?.knowledge],
    ["Topics/*/outputs/", anksCfg.topicSubfolders?.outputs],
    ["Sidecar/", anksCfg.exactPaths?.["Sidecar"]],
    ["Clippings/", anksCfg.exactPaths?.["Clippings"]],
    ["Now/", anksCfg.exactPaths?.["Now"]],
    ["Start Here.md", anksCfg.exactPaths?.["Start Here.md"]],
    [".base", anksCfg.fileExtensions?.[".base"]],
    [".canvas", anksCfg.fileExtensions?.[".canvas"]],
    [".pdf", anksCfg.fileExtensions?.[".pdf"]],
  ].map(([label, spec]) => ({
    label,
    pose: spec?.pose || "shark-folder",
    species: spec?.species || "blue",
  }));

  const totalCalloutCount = Object.keys(iconsConfig.calloutIcons || {}).length;
  const totalUiCount = Object.keys(iconsConfig.obsidianLucideMap || {}).length;

  const speciesButtonsHtml = [
    ["school", "多色鲨群", "linear-gradient(135deg,#3E638B,#2B7A72,#534E96)"],
    ...SHARK_SPECIES_KEYS.map((k) => [k, sharks[k].zhName, sharks[k].light]),
  ]
    .map(
      ([key, label, swatch], idx) =>
        `<button class="ctrl ${idx === 0 ? "is-active" : ""}" data-set-shark-color="${key}"><span class="sp-dot" style="background:${swatch}"></span><span>${label}</span></button>`
    )
    .join("\n        ");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-shell="obsidian" data-backdrop="slate" class="craft-1 craft-5">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pelagic Glass Studio</title>
  <style>
    :root {
      --blur: 22px;
      --glass-alpha: 0.48;
      --glass-strong-alpha: 0.62;
      --chrome-alpha: 0.46;
      --spec-alpha: 0.96;
      --dot-alpha: 0.065;

      --text: ${light.text};
      --heading: ${light.heading};
      --muted: ${light.muted};
      --subtle: ${light.subtle};
      --primary: ${light.primary};
      --primary-soft: ${light.primarySoft};
      --accent: ${light.accent};
      --inline-code-bg: ${light.inlineCodeBg};
      --inline-code-text: ${light.inlineCodeText};
      --chrome-text: ${light.chromeText};
      --icon-color: ${light.iconPrimary};
      --border: ${light.border};
      --border-strong: ${light.borderStrong};

      --glass-bg: rgba(255, 255, 255, var(--glass-alpha));
      --glass-bg-strong: rgba(255, 255, 255, var(--glass-strong-alpha));
      --glass-chrome: rgba(244, 249, 255, var(--chrome-alpha));
      --glass-border: rgba(255, 255, 255, 0.72);
      --glass-hairline: rgba(134, 166, 208, 0.34);
      --glass-spec-top: rgba(255, 255, 255, var(--spec-alpha));
      --glass-spec-bottom: rgba(54, 96, 148, 0.14);
      --glass-sheen: linear-gradient(135deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.04) 48%, transparent 100%);
      --glass-shadow: 0 24px 64px -16px rgba(24, 48, 86, 0.24), 0 4px 14px rgba(24, 48, 86, 0.08);
      --dot-grid: rgba(62, 99, 139, var(--dot-alpha));

      --font-reading: ${typo.readingFont};
      --font-heading: ${typo.headingFont};
      --font-mono: ${typo.monoFont};
    }

    html[data-theme="dark"] {
      --text: ${dark.text};
      --heading: ${dark.heading};
      --muted: ${dark.muted};
      --subtle: ${dark.subtle};
      --primary: ${dark.primary};
      --primary-soft: ${dark.primarySoft};
      --accent: ${dark.accent};
      --inline-code-bg: ${dark.inlineCodeBg};
      --inline-code-text: ${dark.inlineCodeText};
      --chrome-text: ${dark.chromeText};
      --icon-color: ${dark.iconPrimary};
      --border: ${dark.border};
      --border-strong: ${dark.borderStrong};

      --glass-bg: rgba(20, 29, 44, var(--glass-alpha));
      --glass-bg-strong: rgba(24, 34, 52, var(--glass-strong-alpha));
      --glass-chrome: rgba(15, 22, 34, var(--chrome-alpha));
      --glass-border: rgba(168, 204, 246, 0.26);
      --glass-hairline: rgba(148, 188, 238, 0.18);
      --glass-spec-top: rgba(224, 240, 255, calc(var(--spec-alpha) * 0.30));
      --glass-spec-bottom: rgba(0, 0, 0, 0.44);
      --glass-sheen: linear-gradient(135deg, rgba(210, 232, 255, 0.11) 0%, rgba(210, 232, 255, 0.02) 48%, transparent 100%);
      --glass-shadow: 0 28px 72px -14px rgba(0, 0, 0, 0.64), 0 4px 16px rgba(0, 0, 0, 0.36);
      --dot-grid: rgba(127, 168, 214, var(--dot-alpha));
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: var(--font-reading);
      color: var(--text);
      -webkit-font-smoothing: antialiased;
      display: flex;
      flex-direction: column;
      background-color: #dbe4f0;
      background-attachment: fixed;
      transition: background 240ms ease;
    }

    .art-backdrop {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
    }

    html[data-backdrop="slate"] body {
      background-color: #dbe4f0;
      background-image:
        radial-gradient(960px 560px at 14% 8%, rgba(255, 255, 255, 0.56), transparent 58%),
        radial-gradient(840px 520px at 88% 88%, rgba(164, 190, 224, 0.38), transparent 60%);
    }
    html[data-theme="dark"][data-backdrop="slate"] body {
      background-color: #111824;
      background-image:
        radial-gradient(960px 560px at 14% 8%, rgba(56, 110, 190, 0.24), transparent 58%),
        radial-gradient(840px 520px at 88% 88%, rgba(44, 92, 152, 0.22), transparent 60%);
    }

    html[data-backdrop="glacier"] body {
      background-color: #d6e4f7;
      background-image:
        radial-gradient(900px 560px at 12% 10%, rgba(102, 164, 246, 0.58), transparent 60%),
        radial-gradient(820px 540px at 88% 14%, rgba(132, 206, 232, 0.52), transparent 58%),
        radial-gradient(920px 620px at 52% 96%, rgba(154, 178, 234, 0.48), transparent 60%),
        linear-gradient(145deg, #e7effa 0%, #cdddf3 50%, #dce7f5 100%);
    }

    html[data-backdrop="nocturne"] body {
      background-color: #0b111d;
      background-image:
        radial-gradient(920px 580px at 14% 12%, rgba(56, 114, 206, 0.42), transparent 58%),
        radial-gradient(780px 540px at 88% 18%, rgba(64, 148, 178, 0.30), transparent 56%),
        linear-gradient(155deg, #0b101b 0%, #111b2e 55%, #0c1322 100%);
    }

    .studio-bar {
      position: sticky;
      top: 0;
      z-index: 30;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px 18px;
      background: var(--glass-chrome);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(165%);
      backdrop-filter: blur(var(--blur)) saturate(165%);
      border-bottom: 1px solid var(--glass-border);
      box-shadow: 0 8px 24px -12px rgba(20, 34, 58, 0.22), inset 0 1px 0 var(--glass-spec-top);
    }

    .studio-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 650;
      font-size: 14.5px;
      color: var(--heading);
    }

    .brand-pill {
      font-size: 11.5px;
      font-weight: 500;
      padding: 2px 9px;
      border-radius: 99px;
      background: var(--primary-soft);
      color: var(--primary);
      border: 1px solid var(--glass-border);
    }

    .live-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11.5px;
      color: var(--muted);
      padding: 2px 8px;
      border-radius: 99px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #2e9f76;
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .btn-group {
      display: inline-flex;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: 10px;
      padding: 2px;
      gap: 2px;
      flex-wrap: wrap;
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
    }

    button.ctrl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 0;
      background: transparent;
      color: var(--muted);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
    }

    button.ctrl:hover {
      color: var(--heading);
      background: rgba(127, 168, 214, 0.14);
    }

    button.ctrl.is-active {
      background: var(--glass-bg-strong);
      color: var(--heading);
      box-shadow: 0 2px 6px rgba(20, 34, 58, 0.14), inset 0 1px 0 var(--glass-spec-top);
    }

    .sp-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .tuner-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      padding-top: 6px;
      border-top: 1px solid var(--glass-border);
      font-size: 12px;
      color: var(--muted);
    }

    .tuner-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .tuner-item input[type="range"] {
      width: 78px;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .tuner-val {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--heading);
      min-width: 34px;
    }

    .swatch-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      margin-left: auto;
    }

    .swatch {
      width: 19px;
      height: 19px;
      border-radius: 50%;
      border: 2px solid var(--glass-border);
      cursor: pointer;
      transition: transform 140ms ease, border-color 140ms ease;
    }
    .swatch:hover { transform: scale(1.1); }
    .swatch.is-active { border-color: var(--accent); transform: scale(1.12); }

    .stage {
      position: relative;
      z-index: 1;
      flex: 1;
      padding: 20px 22px 28px;
      display: flex;
      justify-content: center;
      align-items: stretch;
    }

    .app-window {
      width: 100%;
      max-width: 1280px;
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      overflow: hidden;
      background-color: var(--glass-chrome);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      box-shadow: var(--glass-shadow), 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      min-height: 680px;
    }

    .window-titlebar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 14px;
      border-bottom: 1px solid var(--glass-border);
      background: var(--glass-bg);
      font-size: 12px;
      color: var(--muted);
    }

    .traffic-lights {
      display: inline-flex;
      gap: 7px;
      align-items: center;
    }

    .tl {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      opacity: 0.85;
    }

    .workspace {
      flex: 1;
      display: grid;
      grid-template-columns: 52px 258px 1fr;
      gap: 10px;
      padding: 10px;
      min-height: 0;
    }

    html[data-shell="typora"] .workspace {
      grid-template-columns: 258px 1fr;
    }
    html[data-shell="typora"] .ribbon {
      display: none;
    }
    html.sidebar-collapsed .workspace {
      grid-template-columns: 52px 1fr;
    }
    html.sidebar-collapsed[data-shell="typora"] .workspace {
      grid-template-columns: 1fr;
    }
    html.sidebar-collapsed .sidebar {
      display: none;
    }

    html[data-shell="compare"] .workspace,
    html[data-shell="lab"] .workspace {
      grid-template-columns: 1fr;
    }
    html[data-shell="compare"] .ribbon,
    html[data-shell="compare"] .sidebar,
    html[data-shell="compare"] .editor-pane,
    html[data-shell="lab"] .ribbon,
    html[data-shell="lab"] .sidebar,
    html[data-shell="lab"] .editor-pane {
      display: none;
    }

    .compare-pane,
    .lab-pane {
      display: none;
      padding: 18px 20px 30px;
      overflow-y: auto;
    }

    html[data-shell="compare"] .compare-pane { display: block; }
    html[data-shell="lab"] .lab-pane { display: block; }

    /* Unobstructed Shark Solo Mode */
    .shark-solo-dock,
    .shark-glass-lens {
      display: none;
    }

    html[data-shell="shark"] .studio-bar,
    html[data-shell="shark"] .stage {
      display: none;
    }

    html[data-shell="shark"] .shark-solo-dock {
      position: fixed;
      left: 50%;
      bottom: 20px;
      transform: translateX(-50%);
      z-index: 25;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;
      max-width: 96vw;
      padding: 8px 12px;
      border-radius: 20px;
      background-color: var(--glass-chrome);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      box-shadow: var(--glass-shadow), 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
    }

    html[data-shell="shark"].has-shark-lens .shark-glass-lens {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 10;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: min(440px, 84vw);
      height: 220px;
      padding: 20px 24px;
      border-radius: 20px;
      background-color: var(--glass-bg);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      box-shadow: var(--glass-shadow), 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      pointer-events: none;
    }

    .ribbon {
      background-color: var(--glass-bg);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      border-radius: 13px;
      box-shadow: 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top), inset 0 -1px 0 var(--glass-spec-bottom);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 12px 0;
      gap: 6px;
    }

    .ribbon-btn {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: background-color 140ms ease, box-shadow 140ms ease;
    }

    .ribbon-btn:hover {
      background: var(--glass-bg-strong);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
    }

    .ribbon-btn.is-active {
      background: var(--primary-soft);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
    }

    .sidebar {
      background-color: var(--glass-bg);
      background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px), var(--glass-sheen);
      background-size: 18px 18px, 100% 100%;
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      border-radius: 13px;
      box-shadow: 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top), inset 0 -1px 0 var(--glass-spec-bottom);
      padding: 14px 10px;
      overflow-y: auto;
    }

    .sidebar-title {
      font-size: 11px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--subtle);
      padding: 2px 10px 10px;
      font-weight: 600;
    }

    .tree-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      margin: 2px 0;
      border-radius: 8px;
      font-size: 13.5px;
      color: var(--chrome-text);
      cursor: pointer;
      transition: background-color 140ms ease;
    }

    .tree-row:hover {
      background: rgba(127, 168, 214, 0.14);
    }

    .tree-row.is-active {
      background: var(--primary-soft);
      color: var(--heading);
      font-weight: 600;
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
    }

    .tree-row.is-hidden {
      display: none;
    }

    .editor-pane {
      background-color: var(--glass-bg-strong);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
      backdrop-filter: blur(var(--blur)) saturate(180%);
      border: 1px solid var(--glass-border);
      border-radius: 14px;
      box-shadow: 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      overflow-y: auto;
      padding: 36px 34px 56px;
    }

    .doc {
      display: none;
      max-width: ${typo.contentWidth};
      margin: 0 auto;
      line-height: ${typo.lineHeight};
      font-size: ${typo.fontSize};
    }
    .doc.is-active {
      display: block;
    }

    .check-list {
      list-style: none;
      padding: 0;
      margin: 12px 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .check-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      cursor: pointer;
      user-select: none;
      transition: background-color 140ms ease, border-color 140ms ease;
    }
    .check-item:hover {
      border-color: var(--glass-spec-top);
    }
    .check-item input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: var(--primary);
      cursor: pointer;
    }
    .check-item.is-checked span {
      text-decoration: line-through;
      color: var(--muted);
    }

    .doc h1,
    .doc h2,
    .doc h3 {
      font-family: var(--font-heading);
      letter-spacing: -0.015em;
    }

    .doc h1 {
      font-size: 1.85em;
      color: var(--heading);
      margin: 0 0 0.65em;
      padding-bottom: 0.35em;
      border-bottom: 1px solid var(--glass-border);
    }

    .doc h2 {
      font-size: 1.38em;
      color: var(--heading);
      margin: 1.55em 0 0.6em;
      padding-bottom: 0.25em;
      border-bottom: 1px solid var(--glass-border);
    }

    .doc p { margin: 0 0 ${typo.paragraphSpacing}; }

    .doc code:not(pre code) {
      font-family: var(--font-mono);
      font-size: 0.88em;
      background: var(--inline-code-bg);
      color: var(--inline-code-text);
      border: 1px solid var(--glass-border);
      padding: 0.12em 0.42em;
      border-radius: 5px;
    }

    .doc pre {
      font-family: var(--font-mono);
      font-size: 13.5px;
      line-height: 1.62;
      background: var(--glass-bg);
      background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px);
      background-size: 18px 18px;
      -webkit-backdrop-filter: blur(var(--blur)) saturate(165%);
      backdrop-filter: blur(var(--blur)) saturate(165%);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      padding: 14px 18px;
      overflow-x: auto;
      box-shadow: 0 8px 24px -10px rgba(24, 42, 72, 0.18), inset 0 1px 0 var(--glass-spec-top);
    }

    .doc blockquote {
      position: relative;
      margin: 1.2em 0;
      padding: 12px 18px 12px 24px;
      background-color: var(--glass-bg);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(165%);
      backdrop-filter: blur(var(--blur)) saturate(165%);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      box-shadow: 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      color: var(--muted);
    }

    .doc blockquote::before {
      content: "";
      position: absolute;
      left: 10px;
      top: 12px;
      bottom: 12px;
      width: 3px;
      border-radius: 99px;
      background: var(--primary);
      opacity: 0.72;
    }

    .doc table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      margin: 1.3em 0;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      overflow: hidden;
      font-size: 0.94em;
      box-shadow: 0 8px 22px -12px rgba(24, 42, 72, 0.18), inset 0 1px 0 var(--glass-spec-top);
    }

    .doc th {
      background: rgba(127, 168, 214, 0.12);
      color: var(--heading);
      text-align: left;
      padding: 10px 14px;
      border-bottom: 1px solid var(--glass-border);
    }

    .doc td {
      padding: 10px 14px;
      border-bottom: 1px solid var(--glass-border);
    }
    .doc tr:last-child td { border-bottom: 0; }

    .callout {
      position: relative;
      overflow: visible;
      margin: 18px 0;
      padding: 16px 22px;
      border-radius: 12px;
      border: 1px solid var(--glass-border);
      background-color: var(--glass-bg);
      background-image: var(--glass-sheen);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(175%);
      backdrop-filter: blur(var(--blur)) saturate(175%);
      box-shadow: 0 8px 22px -12px rgba(24, 42, 72, 0.14), 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease;
    }

    html.craft-1 .callout {
      padding-left: 38px;
    }

    html:not(.craft-1) .callout {
      background-image: linear-gradient(125deg, color-mix(in srgb, var(--callout-accent) 9%, transparent) 0%, transparent 48%), var(--glass-sheen);
    }

    html.no-dots .sidebar,
    html.no-dots .doc pre {
      background-image: var(--glass-sheen);
      background-size: 100% 100%;
    }

    html.no-dots #statusPulseHost {
      display: none;
    }

    html.craft-5 .callout:hover {
      transform: translateY(-1px);
      border-color: var(--glass-spec-top);
      box-shadow: 0 14px 30px -12px rgba(24, 42, 72, 0.22), 0 0 0 1px var(--glass-border), inset 0 1px 0 var(--glass-spec-top);
    }

    /* Craft 1: static aligned fade-cascade dot rail (top dot aligned with header, bottom dot with last line) */
    .callout::before {
      content: "";
      display: none;
      position: absolute;
      left: 16px;
      top: 21.5px;
      bottom: 20px;
      width: 6px;
      pointer-events: none;
      background-image: var(--callout-dot-uri);
      background-position: center top;
      background-size: 6px 9px;
      background-repeat: no-repeat space;
      -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.58) 52%, rgba(0, 0, 0, 0.16) 100%);
      mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.58) 52%, rgba(0, 0, 0, 0.16) 100%);
      transition: opacity 180ms ease;
    }
    html.craft-1 .callout::before { display: block; }
    html.craft-1 .callout.is-collapsed::before { -webkit-mask-image: none; mask-image: none; opacity: 0.85; }
    @keyframes calloutDotBreathe {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    html.craft-1.craft-pulse .callout::before {
      animation: calloutDotBreathe 2.6s ease-in-out infinite;
    }

    .callout-head {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 650;
      font-size: 0.94em;
      line-height: 1.35;
      margin: 0 0 8px;
      padding: 0;
      cursor: pointer;
      user-select: none;
    }
    .callout-head > span {
      display: inline-flex;
      align-items: center;
    }
    .callout-head svg {
      display: block;
    }

    .callout-body {
      line-height: 1.72;
    }

    /* Craft 5: collapsible shark dorsal fin indicator */
    .callout-fold {
      display: none;
      width: 14px;
      height: 14px;
      background: var(--callout-fold-uri) center / contain no-repeat;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    html.craft-5 .callout-fold { display: inline-block; }
    .callout.is-collapsed .callout-fold { transform: rotate(-90deg); }
    .callout.is-collapsed .callout-body { display: none; }
    .callout.is-collapsed .callout-head { margin-bottom: 0; }

    .craft-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin: 8px 0 14px;
    }

    .dots-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
      margin: 1em 0 1.4em;
    }

    .dots-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      background-color: var(--glass-bg);
      background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px), var(--glass-sheen);
      background-size: 18px 18px, 100% 100%;
      border: 1px solid var(--glass-border);
      box-shadow: 0 8px 22px -12px rgba(24, 42, 72, 0.14), 0 0 0 1px var(--glass-hairline), inset 0 1px 0 var(--glass-spec-top);
      transition: transform 150ms ease, border-color 150ms ease;
    }
    .dots-card:hover { transform: translateY(-1px); border-color: var(--accent); }

    .dots-visual {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      border-radius: 8px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--glass-border);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
      flex-shrink: 0;
    }

    .dots-title { font-weight: 600; font-size: 13.5px; color: var(--heading); }
    .dots-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }

    .pulse-sandbox {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 12px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
      margin-bottom: 1.1em;
    }

    .pulse-input {
      flex: 1;
      min-width: 180px;
      padding: 7px 11px;
      border-radius: 8px;
      border: 1px solid var(--glass-border);
      background: var(--glass-bg-strong);
      color: var(--text);
      font-family: inherit;
      font-size: 13.5px;
      outline: none;
    }
    .pulse-input:focus { border-color: var(--accent); }

    .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }

    .compare-card {
      border-radius: 16px;
      padding: 24px;
      border: 1px solid rgba(255, 255, 255, 0.72);
      box-shadow: 0 16px 38px -14px rgba(24, 42, 72, 0.25);
      -webkit-backdrop-filter: blur(var(--blur)) saturate(175%);
      backdrop-filter: blur(var(--blur)) saturate(175%);
    }

    .compare-light {
      background-color: rgba(255, 255, 255, var(--glass-strong-alpha));
      background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.32) 0%, transparent 58%);
      color: ${light.text};
    }

    .compare-dark {
      background-color: rgba(24, 34, 52, 0.62);
      background-image: linear-gradient(135deg, rgba(210, 232, 255, 0.10) 0%, transparent 58%);
      border-color: rgba(168, 204, 246, 0.26);
      color: ${dark.text};
    }

    .coverage-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 24px;
    }

    @media (max-width: 960px) {
      .coverage-grid { grid-template-columns: 1fr; }
    }

    .coverage-card {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 16px;
      border-radius: 14px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
    }

    .coverage-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--heading);
    }

    .coverage-count {
      font-family: var(--font-mono);
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 99px;
      background: var(--primary-soft);
      color: var(--primary);
    }

    .coverage-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .coverage-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 8px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--glass-border);
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--text);
    }

    .lab-builder {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 18px;
      padding: 18px;
      border-radius: 14px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
      margin-bottom: 24px;
    }

    .lab-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 24px;
      border-radius: 12px;
      background: var(--glass-bg-strong);
      background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px);
      background-size: 18px 18px;
      border: 1px solid var(--glass-border);
    }

    .lab-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px;
      align-content: start;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 12px;
      color: var(--muted);
    }

    .field select,
    .field input[type="text"] {
      padding: 7px 10px;
      border-radius: 8px;
      border: 1px solid var(--glass-border);
      background: var(--glass-bg-strong);
      color: var(--heading);
      font-family: inherit;
      font-size: 13px;
    }

    .lab-code {
      grid-column: 1 / -1;
      margin: 0;
      padding: 12px 14px;
      border-radius: 10px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--glass-border);
      font-family: var(--font-mono);
      font-size: 12.5px;
      color: var(--heading);
      white-space: pre;
      overflow-x: auto;
    }

    .icon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 12px;
      margin-top: 14px;
    }

    .icon-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 18px 12px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: 13px;
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
      cursor: pointer;
      transition: background-color 140ms ease, border-color 140ms ease, transform 140ms ease;
    }

    .icon-card:hover {
      background: var(--glass-bg-strong);
      border-color: var(--accent);
      transform: translateY(-2px);
    }

    .icon-name {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--muted);
    }

    .statusbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 7px 14px;
      background: var(--glass-bg);
      border-top: 1px solid var(--glass-border);
      font-size: 12px;
      color: var(--muted);
    }

    .status-pulse {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 3px 10px;
      border-radius: 99px;
      background: color-mix(in srgb, var(--pulse-accent, var(--accent)) 10%, var(--glass-bg-strong));
      border: 1px solid color-mix(in srgb, var(--pulse-accent, var(--accent)) 36%, var(--glass-border));
      box-shadow: inset 0 1px 0 var(--glass-spec-top);
      color: var(--pulse-accent, var(--accent));
      font-weight: 500;
      transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
    }

    @media (max-width: 860px) {
      .workspace { grid-template-columns: 1fr !important; }
      .ribbon, .sidebar { display: none; }
      .compare-grid, .lab-builder { grid-template-columns: 1fr; }
      .stage { padding: 10px; }
    }

    ${SHARK_MOTION_CSS}
  </style>
</head>
<body>
  <div class="art-backdrop" id="artBackdrop"></div>
  <header class="studio-bar">
    <div class="studio-row">
      <div class="brand">
        <span data-shark-pose="shark-breach" data-shark-species="blue" data-shark-size="24"></span>
        <span>Pelagic Glass Studio</span>
        <span class="brand-pill">12 Shark Poses × 6 Species</span>
        <span class="live-badge" id="liveBadge"><span class="live-dot"></span><span id="liveText">Offline Ready</span></span>
      </div>
      <div class="controls">
        <div class="btn-group" role="tablist" aria-label="Studio views">
          <button class="ctrl is-active" data-set-shell="obsidian">Obsidian 工作台</button>
          <button class="ctrl" data-set-shell="typora">Typora 2.0 玻璃窗</button>
          <button class="ctrl" data-set-shell="compare">浅/深同屏对比</button>
          <button class="ctrl" data-set-shell="lab">鲨鱼图标与 Dots 实验室</button>
          <button class="ctrl" data-set-shell="shark">只看鲨鱼</button>
        </div>
        <div class="btn-group">
          <button class="ctrl is-active" data-set-theme="light">
            <span data-shark-pose="shark-breach" data-shark-species="amber" data-shark-size="17"></span>
            <span>浅色 #DBE4F0</span>
          </button>
          <button class="ctrl" data-set-theme="dark">
            <span data-shark-pose="shark-sleep" data-shark-species="indigo" data-shark-size="17"></span>
            <span>深色 #111824</span>
          </button>
        </div>
      </div>
    </div>

    <div class="tuner-row">
      <label class="tuner-item">
        <span>磨砂模糊</span>
        <input id="tuneBlur" type="range" min="4" max="28" step="1" value="22" />
        <span class="tuner-val" id="valBlur">22px</span>
      </label>
      <label class="tuner-item">
        <span>玻璃通透</span>
        <input id="tuneAlpha" type="range" min="0.34" max="0.88" step="0.02" value="0.48" />
        <span class="tuner-val" id="valAlpha">0.48</span>
      </label>
      <div class="btn-group">
        ${speciesButtonsHtml}
      </div>
      <div class="swatch-group">
        <div class="btn-group">
          <button class="ctrl is-active" data-set-art="shark-dots">点阵鲨鱼</button>
          <button class="ctrl" data-set-art="shark-ascii">ASCII 鲨鱼</button>
          <button class="ctrl" data-set-art="none">纯净底</button>
        </div>
        <button class="ctrl" id="toggleArtSwim" style="border:1px solid var(--glass-border);background:var(--glass-bg)">静置水印</button>
        <button class="ctrl" id="toggleNoDots" style="border:1px solid var(--glass-border);background:var(--glass-bg)">零点阵纯净</button>
        <button class="swatch is-active" data-set-backdrop="slate" title="#DBE4F0 冷冰石板" style="background:#dbe4f0"></button>
        <button class="swatch" data-set-backdrop="glacier" title="冰川光晕" style="background:linear-gradient(135deg,#7db4f8,#a9d7f0)"></button>
        <button class="swatch" data-set-backdrop="nocturne" title="深蓝夜幕" style="background:linear-gradient(135deg,#183566,#1e4f68)"></button>
      </div>
    </div>
  </header>

  <div class="stage">
    <div class="app-window">
      <div class="window-titlebar">
        <div class="traffic-lights">
          <span class="tl" style="background:#e56f68"></span>
          <span class="tl" style="background:#e2b250"></span>
          <span class="tl" style="background:#56b96e"></span>
          <span id="activeDocTitle" style="margin-left:8px;font-weight:600;color:var(--heading)">Shark Glass 双语排版指南.md</span>
        </div>
        <span>点击左侧文件夹/笔记或顶部视图切换实时体验</span>
      </div>

      <main class="workspace">
        <aside class="ribbon" aria-label="Obsidian ribbon">
          ${ribbonIcons
            .map(
              ([pose, species, label, action]) =>
                `<div class="ribbon-btn ${action === "toggle-sidebar" ? "is-active" : ""}" title="${label}" data-ribbon-action="${action}" data-kubai-trigger><span data-shark-pose="${pose}" data-shark-species="${species}" data-shark-size="20"></span></div>`
            )
            .join("\n          ")}
        </aside>

        <aside class="sidebar" aria-label="File tree">
          <div class="sidebar-title">Shark Vault / 目录树（6 色分层鲨鱼）</div>
          ${sidebarItems
            .map((item) => {
              const attrs =
                item.kind === "folder"
                  ? `data-folder-toggle="${item.groupId}"`
                  : `data-doc-id="${item.docId}"${item.folderGroup ? ` data-folder-group="${item.folderGroup}"` : ""}`;
              return `<div class="tree-row ${item.active ? "is-active" : ""}" style="padding-left:${10 + item.depth * 14}px" ${attrs} data-kubai-trigger>
                  <span data-shark-pose="${item.pose}" data-shark-species="${item.species}" data-shark-size="18"></span>
                  <span>${item.label}</span>
                </div>`;
            })
            .join("\n          ")}
        </aside>

        <section class="editor-pane">
          <article class="doc is-active" data-doc-panel="guide" data-doc-title="Shark Glass 双语排版指南.md">
            <h1>Pelagic Glass：多色鲨鱼宇宙 × 液态磨砂玻璃主题</h1>
            <p>
              整页底层是铺满对角线的<strong>静置多色鲨群点阵水印</strong>（支持切换为 <code>ASCII 字符着色器</code> 或 <code>6 种鲨鱼物种单色</code>），穿过 <code>#DBE4F0</code> 上方 <code>22px / 0.48</code> 液态磨砂玻璃自然折射；所有 UI 与 Callout 图标均为 12 款 Kubai 语法立体鲨鱼。
            </p>

            <h2>1. Callout 定制工艺（可逐项开关对比）</h2>
            <div class="craft-bar">
              <div class="btn-group" role="group" aria-label="Callout left bar style">
                <button class="ctrl is-active" data-set-callout-bar="static">静置点阵</button>
                <button class="ctrl" data-set-callout-bar="pulse">轻柔脉冲</button>
                <button class="ctrl" data-set-callout-bar="none">无点阵纯净</button>
              </div>
              <div class="btn-group">
                <button class="ctrl is-active" data-toggle-craft="craft-5">折叠背鳍+高光</button>
              </div>
            </div>
            ${calloutCards
              .map(([kind, title, body, lightHex, darkHex]) => {
                const entry = iconsConfig.calloutIcons[kind];
                const craft = calloutCraftMap[kind];
                return `<div class="callout" data-kind="${kind}" data-light-color="${lightHex}" data-dark-color="${darkHex}" style="--callout-accent:${lightHex};--callout-dot-uri:url('${craft.light.staticDotUri}');--callout-fold-uri:url('${craft.light.foldFinUri}')">
              <div class="callout-head" data-kubai-trigger style="color:${lightHex}">
                <span data-shark-pose="${entry.pose}" data-shark-species="${entry.species}" data-shark-size="20" data-shark-fixed-color="${lightHex}"></span>
                <span>${title}</span>
                <span class="callout-fold" title="点击折叠/展开"></span>
              </div>
              <div class="callout-body">${body}</div>
            </div>`;
              })
              .join("\n            ")}

            <h2>2. Dots Engine 实时写作脉搏与 <code>&#96;&#96;&#96;dots</code> 状态块</h2>
            <div class="pulse-sandbox">
              <input class="pulse-input" id="guidePulseInput" type="text" placeholder="在这里随便输入文字，观察左下角 16px 状态灯平滑 morph → typing..." />
              <div class="btn-group">
                <button class="ctrl is-active" data-pulse-state="breathe">Idle</button>
                <button class="ctrl" data-pulse-state="typing">Writing</button>
                <button class="ctrl" data-pulse-state="check">Saved</button>
              </div>
              <div class="btn-group">
                <button class="ctrl is-active" data-morph-kind="wave">wave</button>
                <button class="ctrl" data-morph-kind="sweep">sweep</button>
                <button class="ctrl" data-morph-kind="dissolve">dissolve</button>
              </div>
            </div>
            <div class="dots-grid">
              <div class="dots-card">
                <div class="dots-visual" data-dots-pattern="progressRing" data-dots-lattice="circle" data-dots-size="34" data-dots-input="0.72"></div>
                <div>
                  <div class="dots-title">草稿进度 · progressRing</div>
                  <div class="dots-sub">72% · circle · round</div>
                </div>
              </div>
              <div class="dots-card">
                <div class="dots-visual" data-dots-pattern="orbit" data-dots-lattice="circle" data-dots-size="34"></div>
                <div>
                  <div class="dots-title">双链索引 · orbit</div>
                  <div class="dots-sub">syncing · circle · round</div>
                </div>
              </div>
              <div class="dots-card">
                <div class="dots-visual" data-dots-pattern="radar" data-dots-lattice="hex" data-dots-size="34"></div>
                <div>
                  <div class="dots-title">声呐扫描 · radar</div>
                  <div class="dots-sub">active · hex · round</div>
                </div>
              </div>
            </div>

            <h2>3. 代码与对比表格</h2>
            <blockquote>
              大青鲨、礁鲨青、豹纹琥珀、珊瑚红、鲸鲨靛与深海银——每种鲨鱼对应一类信息语义，静静伏在液态玻璃之下。
            </blockquote>
            <pre><code>// 12 Shark Poses x 6 Species Colors + Diagonal Watermark
import { renderSharkSvg } from "./packages/shark-icons/catalog";
import { mountArtOverlay } from "./packages/dots-engine-core/art-overlay";</code></pre>
            <table>
              <thead>
                <tr><th>产物</th><th>入口文件</th><th>鲨鱼主题与玻璃特性</th></tr>
              </thead>
              <tbody>
                <tr><td>Typora 2.0</td><td><code>theme.toml</code> + <code>theme.css</code></td><td>静置对角线鲨群水印 + <code>window-glass</code> + 6 色 Callout</td></tr>
                <tr><td>Typora 1.x</td><td><code>kubai-slate.css</code> / <code>-dark.css</code></td><td>鲨鱼文件夹/文档树 + 鲨鱼复选框 + 磨砂画布</td></tr>
                <tr><td>Obsidian</td><td><code>theme.css</code> + <code>kubai-icons-motion</code></td><td>全量 12 姿态多色鲨鱼 UI + Dots 脉搏 + 鲨群水印开关</td></tr>
              </tbody>
            </table>
          </article>

          <article class="doc" data-doc-panel="typora2" data-doc-title="Typora 2.0 主题变量对照.md">
            <h1>Typora 2.0 主题变量对照 · <code>theme.toml</code></h1>
            <p>
              本页展示 Typora 2.0 规范（<code>theme.toml</code> + <code>theme.css</code>）与浅/深色光学磨砂玻璃 Token 的完整映射，确保两侧窗口、侧栏目录与 Callout 保持同一套深海石板色阶。
            </p>
            <div class="callout" data-kind="note" data-light-color="${sharks.blue.light}" data-dark-color="${sharks.blue.dark}" style="--callout-accent:${sharks.blue.light};--callout-dot-uri:url('${calloutCraftMap.note.light.staticDotUri}');--callout-fold-uri:url('${calloutCraftMap.note.light.foldFinUri}')">
              <div class="callout-head" data-kubai-trigger style="color:${sharks.blue.light}">
                <span data-shark-pose="shark-doc" data-shark-species="blue" data-shark-size="20" data-shark-fixed-color="${sharks.blue.light}"></span>
                <span>NOTE · Schema 严格校验</span>
                <span class="callout-fold" title="点击折叠/展开"></span>
              </div>
              <div class="callout-body">所有 <code>[vars]</code> 与 <code>[chrome]</code> 键值已对照官方 <code>schemas/typora-theme-1.json</code> 完成校验，开启 <code>window-glass = true</code> 与对角线静态鲨群画布透出。</div>
            </div>
            <table>
              <thead>
                <tr><th>语义 Token</th><th>浅色 <code>#DBE4F0</code></th><th>深色 <code>#111824</code></th><th>用途</th></tr>
              </thead>
              <tbody>
                <tr><td><code>chromeBg</code></td><td><code>${light.chromeBg}</code></td><td><code>${dark.chromeBg}</code></td><td>窗口主画布底色</td></tr>
                <tr><td><code>bg</code></td><td><code>${light.bg}</code></td><td><code>${dark.bg}</code></td><td>纸张 / 视口表面底色</td></tr>
                <tr><td><code>glass.alpha</code></td><td><code>${light.glass.alpha}</code> (blur <code>${light.glass.blur}</code>)</td><td><code>${dark.glass.alpha}</code> (blur <code>${dark.glass.blur}</code>)</td><td>侧栏与 Callout 磨砂通透度</td></tr>
                <tr><td><code>primary</code></td><td><code>${light.primary}</code></td><td><code>${dark.primary}</code></td><td>大青鲨主强调色与高亮选中</td></tr>
              </tbody>
            </table>
          </article>

          <article class="doc" data-doc-panel="callouts" data-doc-title="Callouts 与知识图谱.md">
            <h1>Callouts 与知识图谱 · 6 种鲨鱼物种语义</h1>
            <p>
              在 Obsidian 与 Typora 2.0 中，每一类信息块对应一只专属鲨鱼物种与固定色阶；点击任意耳签即可折叠，右侧小背鳍自动旋转 <code>-90deg</code>。
            </p>
            <div class="callout" data-kind="important" data-light-color="${sharks.indigo.light}" data-dark-color="${sharks.indigo.dark}" style="--callout-accent:${sharks.indigo.light};--callout-dot-uri:url('${calloutCraftMap.important.light.staticDotUri}');--callout-fold-uri:url('${calloutCraftMap.important.light.foldFinUri}')">
              <div class="callout-head" data-kubai-trigger style="color:${sharks.indigo.light}">
                <span data-shark-pose="shark-hammer" data-shark-species="indigo" data-shark-size="20" data-shark-fixed-color="${sharks.indigo.light}"></span>
                <span>IMPORTANT · 无框玻璃 + 静置渐变点阵竖条</span>
                <span class="callout-fold" title="点击折叠/展开"></span>
              </div>
              <div class="callout-body">保留左侧<strong>静置渐变点阵竖条</strong>、无框纯净标题与<strong>可折叠鲨鱼背鳍 + 悬停高光</strong>，保持卡片呼吸感与正文可读性。</div>
            </div>
            <table>
              <thead>
                <tr><th>物种代号</th><th>中文名称</th><th>Callout 类型</th><th>浅色 Hex / 深色 Hex</th></tr>
              </thead>
              <tbody>
                ${SHARK_SPECIES_KEYS.map((k) => `<tr><td><code>${k}</code></td><td>${sharks[k].zhName}</td><td><code>${k === "blue" ? "note" : k === "reef" ? "tip" : k === "indigo" ? "important" : k === "amber" ? "warning" : k === "coral" ? "danger" : "quote / meta"}</code></td><td><code>${sharks[k].light}</code> / <code>${sharks[k].dark}</code></td></tr>`).join("\n                ")}
              </tbody>
            </table>
          </article>

          <article class="doc" data-doc-panel="dots" data-doc-title="Dots 脉搏与进度状态块.md">
            <h1>Dots 脉搏与 <code>&#96;&#96;&#96;dots</code> 状态块</h1>
            <p>
              内置 Dots Engine 纯 TS 内核（<code>dot-matrix-bake-pool</code> 零 Worker 空闲烘焙），把状态灯、写作脉搏和文章内的进度卡统一为同一套海蓝色点阵语言。
            </p>
            <div class="pulse-sandbox">
              <input class="pulse-input" id="pulseInput" type="text" placeholder="全局检索 / 键入笔记内容触发右下与左下角 typing 脉搏..." />
              <div class="btn-group">
                <button class="ctrl" data-pulse-state="breathe">Idle</button>
                <button class="ctrl" data-pulse-state="typing">Writing</button>
                <button class="ctrl" data-pulse-state="check">Saved</button>
              </div>
            </div>
            <div class="dots-grid">
              <div class="dots-card">
                <div class="dots-visual" data-dots-pattern="typing" data-dots-lattice="circle" data-dots-size="34"></div>
                <div>
                  <div class="dots-title">写作态 · typing</div>
                  <div class="dots-sub">按键联动 morph · 16px 状态栏</div>
                </div>
              </div>
              <div class="dots-card">
                <div class="dots-visual" data-dots-pattern="check" data-dots-lattice="rounded" data-dots-size="34"></div>
                <div>
                  <div class="dots-title">已保存 · check</div>
                  <div class="dots-sub">rounded · wave morph</div>
                </div>
              </div>
            </div>
          </article>

          <article class="doc" data-doc-panel="release" data-doc-title="发布清单与致谢墙.md">
            <h1>发布清单与致谢墙 · <code><span id="releaseCount">4 / 5</span></code> 已就绪</h1>
            <p>勾选下方发布前检查项实时体验鲨鱼主题的交互清单状态，并查看开源组件致谢。</p>
            <ul class="check-list" id="releaseChecklist">
              <li class="check-item is-checked"><input type="checkbox" checked /><span>Typora 2.0 theme.toml + window-glass Schema 校验通过</span></li>
              <li class="check-item is-checked"><input type="checkbox" checked /><span>Typora 1.x 浅色 #DBE4F0 / 深色 #111824 双版本编译</span></li>
              <li class="check-item is-checked"><input type="checkbox" checked /><span>Obsidian 主题 + kubai-icons-motion 12 姿态鲨鱼插件构建</span></li>
              <li class="check-item is-checked"><input type="checkbox" checked /><span>整页静态对角线多色鲨群水印 + Callout 3 合 1 工艺精简</span></li>
              <li class="check-item"><input type="checkbox" /><span>将 dist 产物同步安装到本机 Typora / Obsidian 库（npm run install-local -- --apply）</span></li>
            </ul>
            <blockquote>
              致谢：<a href="https://github.com/Kubai087" target="_blank" rel="noreferrer">Kubai Icons</a> 分层图标语法设计灵感、Dots Engine 点阵微动效引擎与 Typora 2.0 玻璃窗口实验协议。
            </blockquote>
          </article>
        </section>

        <!-- Side-by-Side Comparison View -->
        <section class="compare-pane">
          <div class="compare-grid">
            <div class="compare-card compare-light">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
                <strong style="font-size:16px;color:${light.heading}">浅色 #DBE4F0 · 日光鲨鱼玻璃</strong>
                <span class="brand-pill" style="background:${light.primarySoft};color:${light.primary}">Light</span>
              </div>
              <p style="font-size:14.5px;line-height:1.7">
                冷冰石板底色 <code>#DBE4F0</code> 上躺着静置的对角线多色鲨群点阵水印，透过半透明磨砂玻璃片自然显影。
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
                ${SHARK_SPECIES_KEYS.map(
                  (k) =>
                    `<span title="${sharks[k].zhName}" data-shark-pose="shark-breach" data-shark-species="${k}" data-shark-size="26" data-shark-fixed-color="${sharks[k].light}"></span>`
                ).join("")}
              </div>
              <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.62);border:1px solid rgba(172,194,224,0.7)">
                <span id="compareLightDots"></span>
                <div>
                  <div style="font-weight:600;font-size:13px;color:${light.heading}">6 Species · Light Reef</div>
                  <div style="font-size:12px;color:${light.muted}">#3E638B · #2B7A72 · #A66E24 · #B14852 · #534E96</div>
                </div>
              </div>
            </div>

            <div class="compare-card compare-dark">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
                <strong style="font-size:16px;color:${dark.heading}">深色 #111824 · 深海夜间鲨鱼</strong>
                <span class="brand-pill" style="background:${dark.primarySoft};color:${dark.primary}">Dark</span>
              </div>
              <p style="font-size:14.5px;line-height:1.7">
                深海石板 <code>#111824</code> 配高提亮冷色鲨鱼物种色阶，所有金属/高光边缘自动柔化，夜间长篇写作不刺眼。
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
                ${SHARK_SPECIES_KEYS.map(
                  (k) =>
                    `<span title="${sharks[k].zhName}" data-shark-pose="shark-breach" data-shark-species="${k}" data-shark-size="26" data-shark-fixed-color="${sharks[k].dark}"></span>`
                ).join("")}
              </div>
              <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;background:rgba(28,38,56,0.62);border:1px solid rgba(140,176,224,0.25)">
                <span id="compareDarkDots"></span>
                <div>
                  <div style="font-weight:600;font-size:13px;color:${dark.heading}">6 Species · Abyssal Dark</div>
                  <div style="font-size:12px;color:${dark.muted}">#7FA8D6 · #66BEB2 · #DDA959 · #E07D86 · #9E98E0</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Shark Icons & Dots Lab -->
        <section class="lab-pane">
          <h2 style="margin:0 0 10px;color:var(--heading)">12 款 Kubai 语法分层鲨鱼图标 × 6 种物种配色</h2>
          <div class="btn-group" style="margin-bottom:14px" id="labSpeciesFilter">
            <button class="ctrl is-active" data-lab-species="mixed">多色混编</button>
            ${SHARK_SPECIES_KEYS.map(
              (k) =>
                `<button class="ctrl" data-lab-species="${k}"><span class="sp-dot" style="background:${sharks[k].light}"></span><span>${sharks[k].zhName}</span></button>`
            ).join("")}
          </div>
          <div class="icon-grid" id="sharkGalleryGrid">
            ${SHARK_POSES.map((pose, idx) => {
              const species = SHARK_SPECIES_KEYS[idx % SHARK_SPECIES_KEYS.length];
              return `<div class="icon-card" data-kubai-trigger>
                <span data-gallery-pose="${pose}" data-default-species="${species}"></span>
                <span class="icon-name">${pose}</span>
              </div>`;
            }).join("\n            ")}
          </div>

          <h2 style="margin:26px 0 12px;color:var(--heading)">Obsidian 全场景与 agy-ANKS 图标覆盖总览</h2>
          <div class="coverage-grid">
            <div class="coverage-card">
              <div class="coverage-head">
                <span>Obsidian 官方 Callout 家族</span>
                <span class="coverage-count">${totalCalloutCount} 个标识</span>
              </div>
              <div class="coverage-chips">
                ${coverageCallouts
                  .map(
                    (it) =>
                      `<span class="coverage-chip" data-kubai-trigger><span data-shark-pose="${it.pose}" data-shark-species="${it.species}" data-shark-size="16"></span><span>${it.label}</span></span>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="coverage-card">
              <div class="coverage-head">
                <span>核心 UI + 设置 + Crisp / BRAT</span>
                <span class="coverage-count">${totalUiCount} 个类</span>
              </div>
              <div class="coverage-chips">
                ${coverageUiItems
                  .map(
                    (it) =>
                      `<span class="coverage-chip" data-kubai-trigger><span data-shark-pose="${it.pose}" data-shark-species="${it.species}" data-shark-size="16"></span><span>${it.label}</span></span>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="coverage-card">
              <div class="coverage-head">
                <span>agy-ANKS V2.2 目录与文件</span>
                <span class="coverage-count">CSS + 插件双兜底</span>
              </div>
              <div class="coverage-chips">
                ${coverageAnksItems
                  .map(
                    (it) =>
                      `<span class="coverage-chip" data-kubai-trigger><span data-shark-pose="${it.pose}" data-shark-species="${it.species}" data-shark-size="16"></span><span>${it.label}</span></span>`
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <h2 style="margin:26px 0 12px;color:var(--heading)">Dots Engine 交互生成器（可复制进 Obsidian 笔记）</h2>
          <div class="lab-builder">
            <div class="lab-stage">
              <div id="labDotsHost"></div>
              <div style="font-size:12.5px;color:var(--muted)" id="labCaption">progressRing · circle · round</div>
              <button class="ctrl is-active" id="copyDotsBtn">复制 &#96;&#96;&#96;dots 代码块</button>
            </div>
            <div class="lab-form">
              <label class="field">
                <span>Pattern（动画模式）</span>
                <select id="labPattern"></select>
              </label>
              <label class="field">
                <span>Lattice（点阵排列）</span>
                <select id="labLattice"></select>
              </label>
              <label class="field">
                <span>Dot Shape（点粒子形状）</span>
                <select id="labDot"></select>
              </label>
              <label class="field">
                <span>Morph（切换过渡）</span>
                <select id="labMorph"></select>
              </label>
              <label class="field">
                <span>Label（标题）</span>
                <input id="labLabel" type="text" value="大青鲨研究进度" />
              </label>
              <label class="field">
                <span>Progress（进度: <span id="labProgVal">72%</span>）</span>
                <input id="labProgress" type="range" min="0" max="100" value="72" />
              </label>
              <pre class="lab-code" id="labCodeOut"></pre>
            </div>
          </div>
        </section>
      </main>

      <footer class="statusbar">
        <div class="status-pulse">
          <span id="statusPulseHost"></span>
          <span id="statusPulseLabel">Idle · breathe</span>
        </div>
        <div>Pelagic Glass · 12 Shark Poses × 6 Species + Dots Engine</div>
      </footer>
    </div>
  </div>

  <!-- Shark Solo Mode Lens & Floating Dock -->
  <div class="shark-glass-lens" aria-hidden="true">
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:var(--muted)">
      <span style="font-weight:600;color:var(--heading)">Liquid Glass Lens</span>
      <span>blur 22px · alpha 0.48</span>
    </div>
    <div style="font-size:14.5px;line-height:1.7;color:var(--text)">
      静置在对角线上的多色鲨群，穿过这块磨砂玻璃折射出柔和的蓝绿靛光影。
    </div>
  </div>

  <div class="shark-solo-dock">
    <div class="btn-group">
      ${speciesButtonsHtml}
    </div>
    <div class="btn-group">
      <button class="ctrl is-active" data-set-art="shark-dots">点阵鲨鱼</button>
      <button class="ctrl" data-set-art="shark-ascii">ASCII 鲨鱼</button>
    </div>
    <button class="ctrl" id="toggleArtSwimSolo" style="border:1px solid var(--glass-border);background:var(--glass-bg)">静置水印</button>
    <button class="ctrl" id="toggleSharkLens" style="border:1px solid var(--glass-border);background:var(--glass-bg)">叠加磨砂玻璃片</button>
    <div class="btn-group">
      <button class="ctrl is-active" data-set-theme="light">浅色 #DBE4F0</button>
      <button class="ctrl" data-set-theme="dark">深色 #111824</button>
    </div>
    <button class="ctrl is-active" data-set-shell="obsidian">返回工作台</button>
  </div>

  <script>
${motionBundleJs}
  </script>
  <script>
    (function () {
      const root = document.documentElement;
      const lightDots = ${JSON.stringify(light.dotsColors)};
      const darkDots = ${JSON.stringify(dark.dotsColors)};
      const speciesMap = ${JSON.stringify(sharks)};
      const craftMap = ${JSON.stringify(calloutCraftMap)};
      let dotsHandles = [];
      let statusHandle = null;
      let labHandle = null;
      let artHandle = null;
      let morphKind = "wave";
      let resetTimer = null;
      let gallerySpecies = "mixed";
      let activeArtColor = "school";
      let artAnimated = false;
      const folderState = { g1: true, g2: true };

      function buildSpeciesDotsRamp(hex, isDark) {
        const clean = (hex || "").replace("#", "");
        if (clean.length !== 6) return isDark ? darkDots : lightDots;
        const r = parseInt(clean.slice(0, 2), 16);
        const g = parseInt(clean.slice(2, 4), 16);
        const b = parseInt(clean.slice(4, 6), 16);
        const mix = (tr, tg, tb, t) =>
          "rgb(" +
          Math.round(r + (tr - r) * t) + ", " +
          Math.round(g + (tg - g) * t) + ", " +
          Math.round(b + (tb - b) * t) + ")";
        return [
          "rgb(" + r + ", " + g + ", " + b + ")",
          isDark ? mix(224, 240, 255, 0.24) : mix(18, 42, 74, 0.16),
          isDark ? mix(242, 248, 255, 0.46) : mix(220, 236, 255, 0.34),
        ];
      }

      function currentDotsColors() {
        const isDark = root.getAttribute("data-theme") === "dark";
        if (activeArtColor === "school") {
          return isDark ? darkDots : lightDots;
        }
        return buildSpeciesDotsRamp(speciesHex(activeArtColor), isDark);
      }

      function syncPulseAndDotsColors() {
        const colors = currentDotsColors();
        dotsHandles.forEach((entry) => {
          if (!entry.customHex) entry.handle.setColors(colors);
        });
        statusHandle?.setColors(colors);
        labHandle?.setColors(colors);
        const pulsePill = document.getElementById("statusPulseHost")?.closest(".status-pulse");
        if (pulsePill) {
          pulsePill.style.setProperty("--pulse-accent", colors[0]);
        }
      }

      function speciesHex(key) {
        const isDark = root.getAttribute("data-theme") === "dark";
        const entry = speciesMap[key] || speciesMap.blue;
        return isDark ? entry.dark : entry.light;
      }

      function mountAllSharks() {
        const KP = window.KubaiPreview;
        if (!KP || !KP.mountSharkIcon) return;

        document.querySelectorAll("[data-shark-pose]").forEach((host) => {
          const pose = host.getAttribute("data-shark-pose");
          const sp = host.getAttribute("data-shark-species") || "blue";
          const size = Number(host.getAttribute("data-shark-size") || 20);
          const color = host.getAttribute("data-shark-fixed-color") || speciesHex(sp);
          KP.mountSharkIcon(host, pose, { size, color });
        });

        document.querySelectorAll("[data-gallery-pose]").forEach((host) => {
          const pose = host.getAttribute("data-gallery-pose");
          const sp = gallerySpecies === "mixed" ? host.getAttribute("data-default-species") : gallerySpecies;
          KP.mountSharkIcon(host, pose, { size: 32, color: speciesHex(sp) });
        });
      }

      function initDots() {
        const KP = window.KubaiPreview;
        if (!KP || !KP.mountDotMatrix) return;
        const colors = currentDotsColors();

        document.querySelectorAll("[data-dots-pattern]").forEach((el) => {
          const customHex = el.getAttribute("data-dots-color");
          const size = Number(el.getAttribute("data-dots-size") || 32);
          const handle = KP.mountDotMatrix(el, {
            pattern: el.getAttribute("data-dots-pattern"),
            lattice: el.getAttribute("data-dots-lattice") || "circle",
            size,
            maxDensity: size <= 20 ? 5 : 9,
            input: el.hasAttribute("data-dots-input") ? Number(el.getAttribute("data-dots-input")) : 0.5,
            colors: customHex ? [customHex] : colors,
          });
          dotsHandles.push({ handle, customHex });
        });

        const pulseHost = document.getElementById("statusPulseHost");
        if (pulseHost) {
          statusHandle = KP.mountDotMatrix(pulseHost, {
            pattern: "breathe",
            lattice: "circle",
            size: 16,
            maxDensity: 5,
            colors,
            ariaLabel: "Writing pulse",
          });
          const pulsePill = pulseHost.closest(".status-pulse");
          if (pulsePill) {
            pulsePill.style.setProperty("--pulse-accent", colors[0]);
          }
        }

        const cLight = document.getElementById("compareLightDots");
        if (cLight) {
          KP.mountDotMatrix(cLight, { pattern: "orbit", lattice: "circle", size: 32, colors: lightDots });
        }
        const cDark = document.getElementById("compareDarkDots");
        if (cDark) {
          KP.mountDotMatrix(cDark, { pattern: "orbit", lattice: "circle", size: 32, colors: darkDots });
        }

        initLab(KP);

        const artLayer = document.getElementById("artBackdrop");
        if (artLayer && KP.mountArtOverlay) {
          artHandle = KP.mountArtOverlay(artLayer, {
            mode: "shark-dots",
            color: "school",
            animated: false,
            dark: root.getAttribute("data-theme") === "dark",
            opacity: 0.72,
          });
        }
      }

      function initLab(KP) {
        const patSel = document.getElementById("labPattern");
        const latSel = document.getElementById("labLattice");
        const dotSel = document.getElementById("labDot");
        const morphSel = document.getElementById("labMorph");
        const lblInput = document.getElementById("labLabel");
        const progInput = document.getElementById("labProgress");
        const progVal = document.getElementById("labProgVal");
        const codeOut = document.getElementById("labCodeOut");
        const caption = document.getElementById("labCaption");
        const host = document.getElementById("labDotsHost");
        if (!patSel || !host) return;

        (KP.DOT_MATRIX_PATTERN_NAMES || ["orbit", "progressRing", "radar", "breathe", "typing", "check"]).forEach((n) => {
          const o = document.createElement("option");
          o.value = n;
          o.textContent = n;
          if (n === "progressRing") o.selected = true;
          patSel.appendChild(o);
        });
        (KP.DOT_MATRIX_LATTICES || ["circle", "square", "rounded", "ring", "hex"]).forEach((n) => {
          const o = document.createElement("option");
          o.value = n;
          o.textContent = n;
          if (n === "circle") o.selected = true;
          latSel.appendChild(o);
        });
        (KP.DOT_MATRIX_DOTS || ["round", "square", "diamond", "star", "plus"]).forEach((n) => {
          const o = document.createElement("option");
          o.value = n;
          o.textContent = n;
          if (n === "round") o.selected = true;
          dotSel.appendChild(o);
        });
        (KP.DOT_MATRIX_MORPHS || ["wave", "sweep", "dissolve", "flow"]).forEach((n) => {
          const o = document.createElement("option");
          o.value = n;
          o.textContent = n;
          if (n === "wave") o.selected = true;
          morphSel.appendChild(o);
        });

        function renderLab(remount) {
          const pattern = patSel.value;
          const lattice = latSel.value;
          const dot = dotSel.value;
          const label = lblInput.value || "大青鲨研究进度";
          const pct = Number(progInput.value);
          progVal.textContent = pct + "%";
          caption.textContent = pattern + " · " + lattice + " · " + dot;

          const fence = "\x60\x60\x60";
          codeOut.textContent =
            fence + "dots\\n" +
            "pattern: " + pattern + "\\n" +
            "lattice: " + lattice + "\\n" +
            "dot: " + dot + "\\n" +
            "label: " + label + "\\n" +
            "progress: " + pct + "%\\n" +
            fence;

          if (remount) {
            labHandle?.destroy();
            labHandle = KP.mountDotMatrix(host, {
              pattern,
              lattice,
              dot,
              size: 64,
              input: pct / 100,
              colors: currentDotsColors(),
            });
          } else {
            labHandle?.setInput(pct / 100);
          }
        }

        [patSel, latSel, dotSel].forEach((el) => el.addEventListener("change", () => renderLab(true)));
        lblInput.addEventListener("input", () => renderLab(false));
        progInput.addEventListener("input", () => renderLab(false));

        document.getElementById("copyDotsBtn")?.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(codeOut.textContent);
            const btn = document.getElementById("copyDotsBtn");
            if (btn) {
              btn.textContent = "已复制代码块";
              setTimeout(() => (btn.textContent = "复制 " + "\x60\x60\x60" + "dots 代码块"), 1400);
            }
          } catch {}
        });

        renderLab(true);
      }

      function setPulseState(pattern, labelText) {
        if (!statusHandle) return;
        const lbl = document.getElementById("statusPulseLabel");
        if (lbl) lbl.textContent = labelText;
        document.querySelectorAll("[data-pulse-state]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-pulse-state") === pattern);
        });
        statusHandle.setPattern(pattern, morphKind);
      }

      function syncTheme(mode) {
        root.setAttribute("data-theme", mode);
        if (mode === "dark" && root.getAttribute("data-backdrop") === "glacier") {
          setBackdrop("nocturne");
        } else if (mode === "light" && root.getAttribute("data-backdrop") === "nocturne") {
          setBackdrop("slate");
        }
        document.querySelectorAll("[data-set-theme]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-theme") === mode);
        });
        document.querySelectorAll(".callout").forEach((c) => {
          const kind = c.getAttribute("data-kind") || "note";
          const hex = c.getAttribute(mode === "dark" ? "data-dark-color" : "data-light-color");
          const craft = craftMap[kind]?.[mode === "dark" ? "dark" : "light"];
          c.style.setProperty("--callout-accent", hex);
          if (craft) {
            c.style.setProperty("--callout-dot-uri", "url('" + craft.staticDotUri + "')");
            c.style.setProperty("--callout-fold-uri", "url('" + craft.foldFinUri + "')");
          }
          const head = c.querySelector(".callout-head");
          if (head) head.style.color = hex;
          const iconHost = c.querySelector("[data-shark-pose]");
          if (iconHost) iconHost.setAttribute("data-shark-fixed-color", hex);
        });
        syncPulseAndDotsColors();
        artHandle?.setDark(mode === "dark");
        mountAllSharks();
      }

      function setBackdrop(name) {
        root.setAttribute("data-backdrop", name);
        document.querySelectorAll("[data-set-backdrop]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-backdrop") === name);
        });
      }

      function setShell(shell) {
        root.setAttribute("data-shell", shell);
        document.querySelectorAll("[data-set-shell]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-shell") === shell);
        });
        if (shell === "shark") {
          artHandle?.setOpacity(0.92);
        } else {
          artHandle?.setOpacity(0.72);
          root.classList.remove("has-shark-lens");
          document.getElementById("toggleSharkLens")?.classList.remove("is-active");
        }
      }

      function setArtMode(mode) {
        if (mode !== "none" && root.classList.contains("no-dots")) {
          root.classList.remove("no-dots");
          document.getElementById("toggleNoDots")?.classList.remove("is-active");
        }
        document.querySelectorAll("[data-set-art]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-art") === mode);
        });
        artHandle?.setMode(mode);
      }

      function setCalloutBar(mode) {
        root.classList.toggle("craft-1", mode !== "none");
        root.classList.toggle("craft-pulse", mode === "pulse");
        document.querySelectorAll("[data-set-callout-bar]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-callout-bar") === mode);
        });
      }

      function setNoDots(enabled) {
        root.classList.toggle("no-dots", enabled);
        const btn = document.getElementById("toggleNoDots");
        if (btn) btn.classList.toggle("is-active", enabled);
        if (enabled) {
          setCalloutBar("none");
          setArtMode("none");
        } else {
          setCalloutBar("static");
          setArtMode("shark-dots");
        }
      }

      function setArtColor(colorKey) {
        activeArtColor = colorKey;
        document.querySelectorAll("[data-set-shark-color]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-set-shark-color") === colorKey);
        });
        artHandle?.setColor(colorKey);
        syncPulseAndDotsColors();
      }

      function toggleSwim() {
        artAnimated = !artAnimated;
        artHandle?.setAnimated(artAnimated);
        ["toggleArtSwim", "toggleArtSwimSolo"].forEach((id) => {
          const btn = document.getElementById(id);
          if (!btn) return;
          btn.classList.toggle("is-active", artAnimated);
          btn.textContent = artAnimated ? "轻游中" : "静置水印";
        });
      }

      const tuneBlur = document.getElementById("tuneBlur");
      const tuneAlpha = document.getElementById("tuneAlpha");
      tuneBlur?.addEventListener("input", () => {
        root.style.setProperty("--blur", tuneBlur.value + "px");
        document.getElementById("valBlur").textContent = tuneBlur.value + "px";
      });
      tuneAlpha?.addEventListener("input", () => {
        const a = Number(tuneAlpha.value);
        root.style.setProperty("--glass-alpha", String(a));
        root.style.setProperty("--glass-strong-alpha", String(Math.min(0.95, +(a + 0.14).toFixed(2))));
        root.style.setProperty("--chrome-alpha", String(Math.min(0.92, +(a + 0.02).toFixed(2))));
        document.getElementById("valAlpha").textContent = a.toFixed(2);
      });

      document.querySelectorAll("[data-toggle-craft]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cls = btn.getAttribute("data-toggle-craft");
          const active = root.classList.toggle(cls);
          btn.classList.toggle("is-active", active);
        });
      });

      document.querySelectorAll(".callout-head").forEach((head) => {
        head.addEventListener("click", () => {
          if (!root.classList.contains("craft-5")) return;
          head.closest(".callout")?.classList.toggle("is-collapsed");
        });
      });

      document.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.addEventListener("click", () => syncTheme(btn.getAttribute("data-set-theme")));
      });
      document.querySelectorAll("[data-set-backdrop]").forEach((btn) => {
        btn.addEventListener("click", () => setBackdrop(btn.getAttribute("data-set-backdrop")));
      });
      document.querySelectorAll("[data-set-art]").forEach((btn) => {
        btn.addEventListener("click", () => setArtMode(btn.getAttribute("data-set-art")));
      });
      document.querySelectorAll("[data-set-callout-bar]").forEach((btn) => {
        btn.addEventListener("click", () => setCalloutBar(btn.getAttribute("data-set-callout-bar")));
      });
      document.getElementById("toggleNoDots")?.addEventListener("click", () => {
        setNoDots(!root.classList.contains("no-dots"));
      });
      document.querySelectorAll("[data-set-shark-color]").forEach((btn) => {
        btn.addEventListener("click", () => setArtColor(btn.getAttribute("data-set-shark-color")));
      });
      document.querySelectorAll("[data-set-shell]").forEach((btn) => {
        btn.addEventListener("click", () => setShell(btn.getAttribute("data-set-shell")));
      });
      document.querySelectorAll("[data-lab-species]").forEach((btn) => {
        btn.addEventListener("click", () => {
          gallerySpecies = btn.getAttribute("data-lab-species") || "mixed";
          document.querySelectorAll("[data-lab-species]").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
          mountAllSharks();
        });
      });

      document.getElementById("toggleArtSwim")?.addEventListener("click", toggleSwim);
      document.getElementById("toggleArtSwimSolo")?.addEventListener("click", toggleSwim);
      document.getElementById("toggleSharkLens")?.addEventListener("click", (e) => {
        const active = root.classList.toggle("has-shark-lens");
        e.currentTarget.classList.toggle("is-active", active);
      });

      document.querySelectorAll("[data-pulse-state]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = btn.getAttribute("data-pulse-state");
          const labels = { breathe: "Idle · breathe", typing: "Writing · typing", check: "Saved · check" };
          setPulseState(p, labels[p] || p);
        });
      });
      document.querySelectorAll("[data-morph-kind]").forEach((btn) => {
        btn.addEventListener("click", () => {
          morphKind = btn.getAttribute("data-morph-kind") || "wave";
          document.querySelectorAll("[data-morph-kind]").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
        });
      });

      function openDoc(docId) {
        document.querySelectorAll("[data-doc-panel]").forEach((panel) => {
          const active = panel.getAttribute("data-doc-panel") === docId;
          panel.classList.toggle("is-active", active);
          if (active) {
            const titleEl = document.getElementById("activeDocTitle");
            if (titleEl) titleEl.textContent = panel.getAttribute("data-doc-title") || docId;
          }
        });
        document.querySelectorAll(".tree-row[data-doc-id]").forEach((row) => {
          row.classList.toggle("is-active", row.getAttribute("data-doc-id") === docId);
        });
        const editor = document.querySelector(".editor-pane");
        if (editor) editor.scrollTop = 0;
      }

      function toggleFolder(groupId) {
        const nextOpen = !folderState[groupId];
        folderState[groupId] = nextOpen;
        document.querySelectorAll('.tree-row[data-folder-group="' + groupId + '"]').forEach((child) => {
          child.classList.toggle("is-hidden", !nextOpen);
        });
        const row = document.querySelector('.tree-row[data-folder-toggle="' + groupId + '"]');
        const iconHost = row?.querySelector("[data-shark-pose]");
        if (iconHost) {
          const pose = nextOpen ? "shark-folder-open" : "shark-folder";
          const species = nextOpen ? "reef" : "blue";
          iconHost.setAttribute("data-shark-pose", pose);
          iconHost.setAttribute("data-shark-species", species);
          window.KubaiPreview?.mountSharkIcon?.(iconHost, pose, { size: 18, color: speciesHex(species) });
        }
      }

      function setSidebarVisible(visible) {
        root.classList.toggle("sidebar-collapsed", !visible);
        const btn = document.querySelector('.ribbon-btn[data-ribbon-action="toggle-sidebar"]');
        if (btn) btn.classList.toggle("is-active", visible);
      }

      document.querySelectorAll("[data-doc-id]").forEach((row) => {
        row.addEventListener("click", () => {
          openDoc(row.getAttribute("data-doc-id"));
        });
      });

      document.querySelectorAll("[data-folder-toggle]").forEach((row) => {
        row.addEventListener("click", () => toggleFolder(row.getAttribute("data-folder-toggle")));
      });

      document.querySelectorAll("[data-ribbon-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const action = btn.getAttribute("data-ribbon-action");
          if (action === "toggle-sidebar") {
            if (root.getAttribute("data-shell") === "compare" || root.getAttribute("data-shell") === "lab" || root.getAttribute("data-shell") === "shark") {
              setShell("obsidian");
              setSidebarVisible(true);
            } else {
              setSidebarVisible(root.classList.contains("sidebar-collapsed"));
            }
          } else if (action === "search") {
            setShell("obsidian");
            openDoc("dots");
            requestAnimationFrame(() => document.getElementById("pulseInput")?.focus());
          } else if (action === "files") {
            setShell("obsidian");
            setSidebarVisible(true);
          } else if (action === "graph") {
            setShell("obsidian");
            openDoc("callouts");
          } else if (action === "daily") {
            setShell("obsidian");
            openDoc("dots");
          } else if (action === "stars") {
            setShell("obsidian");
            openDoc("release");
          } else if (action === "settings") {
            setShell("lab");
          }
        });
      });

      document.querySelectorAll("#releaseChecklist input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          cb.closest(".check-item")?.classList.toggle("is-checked", cb.checked);
          const all = document.querySelectorAll("#releaseChecklist input[type='checkbox']");
          const checked = Array.from(all).filter((el) => el.checked).length;
          const counter = document.getElementById("releaseCount");
          if (counter) counter.textContent = checked + " / " + all.length;
        });
      });

      ["pulseInput", "guidePulseInput"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", () => {
          setPulseState("typing", "Writing · typing");
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => setPulseState("breathe", "Idle · breathe"), 1800);
        });
      });

      if (location.protocol.startsWith("http")) {
        try {
          const es = new EventSource("/events");
          es.onopen = () => {
            const t = document.getElementById("liveText");
            if (t) t.textContent = "Live Auto-Reload";
          };
          es.onmessage = (ev) => {
            if (ev.data === "reload") location.reload();
          };
        } catch {}
      }

      mountAllSharks();
      initDots();

      const urlParams = new URLSearchParams(location.search);
      if (urlParams.get("view") === "shark") {
        setShell("shark");
      }
      if (urlParams.get("mode") === "nodots") {
        setNoDots(true);
      }
    })();
  </script>
</body>
</html>
`;
}
