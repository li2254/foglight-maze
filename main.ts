// 《守灯人 · 雾海迷宫》make.fun 入口（Node 22）
// 职责：把 game/ 与 screenshots/ 暂存到输出目录，并写出 dossier.json
// 描述本作品，供平台收录与展示。游戏本体是纯静态文件，离线可玩。
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "dist");

function listFiles(dir: string, prefix = ""): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) out.push(...listFiles(full, rel));
    else out.push(rel);
  }
  return out;
}

function stage(from: string, to: string): string[] {
  if (!existsSync(from)) {
    console.warn(`[foglight-maze] missing ${from}, skipped`);
    return [];
  }
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  return listFiles(to);
}

const gameFiles = stage(join(root, "game"), join(outDir, "game"));
const shotFiles = stage(join(root, "screenshots"), join(outDir, "screenshots"));

const dossier = {
  title: "守灯人 · 雾海迷宫",
  slug: "foglight-maze",
  tagline: "提灯穿石墙，拾光屑，取黄铜钥匙开铁门，抵达灯塔之门。",
  description:
    "A lighthouse keeper crosses a fog-bound stone maze on a small island: " +
    "gather six shards of light, find the brass key, open the iron gate and " +
    "reach the lighthouse door. Three difficulties, procedurally generated " +
    "mazes with guaranteed reachability, a fog-of-war minimap that fills in " +
    "as you explore, click-to-pathfind mouse control plus WASD, synthesized " +
    "WebAudio sound, and local best records. Single static HTML file, " +
    "fully offline, zero network requests.",
  entry: "game/index.html",
  screenshots: shotFiles.map((f) => `screenshots/${f}`),
  files: [...gameFiles.map((f) => `game/${f}`), ...shotFiles.map((f) => `screenshots/${f}`)],
  controls: ["WASD / arrow keys to move", "Mouse click to pathfind (drag to re-route)",
             "P pause", "R restart", "M mute"],
  features: [
    "3 difficulties (15x11 / 21x15 / 27x19), seeded procedural mazes",
    "Iron gate is a true chokepoint: exit unreachable until the key opens it",
    "With the key, clicking the exit pathfinds through the gate automatically",
    "Gate opens while standing still, including diagonal adjacency, never through walls",
    "Rating baseline parSteps from three BFS shortest paths (start-key-gate-exit)",
    "Minimap fills in as you explore; HUD tracks time, steps, shards, exploration",
    "Canvas hand-drawn art, WebAudio synthesized sound, no external assets",
  ],
  generatedAt: new Date().toISOString(),
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`[foglight-maze] staged ${gameFiles.length} game file(s), ` +
            `${shotFiles.length} screenshot(s) -> ${outDir}`);
console.log(`[foglight-maze] dossier written: ${join(outDir, "dossier.json")}`);
