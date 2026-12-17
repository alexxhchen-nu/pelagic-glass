import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = { apply: false, obsidianVault: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--apply") args.apply = true;
    else if (a === "--dry-run") args.apply = false;
    else if (a === "--obsidian-vault" && argv[i + 1]) {
      args.obsidianVault = path.resolve(argv[++i]);
    }
  }
  return args;
}

function defaultTyporaThemesDir() {
  if (process.platform === "win32") {
    const appData = process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    return path.join(appData, "Typora", "themes");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "abnerworks.Typora", "themes");
  }
  return path.join(os.homedir(), ".config", "Typora", "themes");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const typoraThemesDir = defaultTyporaThemesDir();

  const tasks = [
    {
      label: "Typora 1.x Light",
      src: path.join(rootDir, "dist", "typora-1", "pelagic-glass.css"),
      dest: path.join(typoraThemesDir, "pelagic-glass.css"),
    },
    {
      label: "Typora 1.x Dark",
      src: path.join(rootDir, "dist", "typora-1", "pelagic-glass-dark.css"),
      dest: path.join(typoraThemesDir, "pelagic-glass-dark.css"),
    },
    {
      label: "Typora 1.x Light (Pure / Zero-Dots)",
      src: path.join(rootDir, "dist", "typora-1", "pelagic-glass-nodots.css"),
      dest: path.join(typoraThemesDir, "pelagic-glass-nodots.css"),
    },
    {
      label: "Typora 1.x Dark (Pure / Zero-Dots)",
      src: path.join(rootDir, "dist", "typora-1", "pelagic-glass-dark-nodots.css"),
      dest: path.join(typoraThemesDir, "pelagic-glass-dark-nodots.css"),
    },
  ];

  if (opts.obsidianVault) {
    const obsThemeDir = path.join(opts.obsidianVault, ".obsidian", "themes", "Pelagic Glass");
    const obsPureThemeDir = path.join(opts.obsidianVault, ".obsidian", "themes", "Pelagic Glass Pure");
    const obsPluginDir = path.join(opts.obsidianVault, ".obsidian", "plugins", "pelagic-glass-icons");
    tasks.push(
      {
        label: "Obsidian Theme CSS (Standard)",
        src: path.join(rootDir, "dist", "obsidian-theme", "theme.css"),
        dest: path.join(obsThemeDir, "theme.css"),
      },
      {
        label: "Obsidian Theme Manifest (Standard)",
        src: path.join(rootDir, "dist", "obsidian-theme", "manifest.json"),
        dest: path.join(obsThemeDir, "manifest.json"),
      },
      {
        label: "Obsidian Theme CSS (Pure / Zero-Dots)",
        src: path.join(rootDir, "dist", "obsidian-theme-nodots", "theme.css"),
        dest: path.join(obsPureThemeDir, "theme.css"),
      },
      {
        label: "Obsidian Theme Manifest (Pure / Zero-Dots)",
        src: path.join(rootDir, "dist", "obsidian-theme-nodots", "manifest.json"),
        dest: path.join(obsPureThemeDir, "manifest.json"),
      },
      {
        label: "Obsidian Motion Plugin JS",
        src: path.join(rootDir, "dist", "obsidian-plugin", "main.js"),
        dest: path.join(obsPluginDir, "main.js"),
      },
      {
        label: "Obsidian Motion Plugin Manifest",
        src: path.join(rootDir, "dist", "obsidian-plugin", "manifest.json"),
        dest: path.join(obsPluginDir, "manifest.json"),
      },
      {
        label: "Obsidian Motion Plugin CSS",
        src: path.join(rootDir, "dist", "obsidian-plugin", "styles.css"),
        dest: path.join(obsPluginDir, "styles.css"),
      }
    );
  }

  console.log(opts.apply ? "[APPLY MODE]" : "[DRY-RUN MODE] (pass --apply to copy files)");
  for (const t of tasks) {
    if (!fs.existsSync(t.src)) {
      throw new Error(`Built file missing: ${t.src}. Run npm run build first.`);
    }
    console.log(`- ${t.label}: ${path.relative(rootDir, t.src)} -> ${t.dest}`);
    if (opts.apply) {
      fs.mkdirSync(path.dirname(t.dest), { recursive: true });
      fs.copyFileSync(t.src, t.dest);
    }
  }

  if (!opts.apply) {
    console.log("\nDry-run complete. Re-run with --apply (and optionally --obsidian-vault <path>) to install.");
  } else {
    console.log("\nInstall complete. Restart/reload Typora or Obsidian to apply.");
  }
}

main();
