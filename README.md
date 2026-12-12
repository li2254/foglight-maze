# 守灯人 · 雾海迷宫 Keeper of the Foglight

黄昏的雾漫过海边石墙花园，灯塔的光还差最后一程。你是今晚的守灯人：
提着油灯穿过程序生成的迷宫，拾起散落的**光屑**，取**黄铜钥匙**开启铁门，
抵达**灯塔之门**——你走过的路，会在小地图上逐格点亮。

原创作品：玩法、美术（Canvas 程序化绘制）、音效（WebAudio 合成）与名字均为原创，
不使用任何外部素材，游戏运行零网络请求。

## 怎么玩

- **直接玩**：双击 `game/index.html`（file:// 离线可玩）。
- **本地服务**：Node 22 运行 `node main.ts`，打开 http://localhost:4173 。
- 窗口较小时画面会自动等比缩放，迷宫与 HUD 始终完整可见。

### 操作

| 操作 | 方式 |
|---|---|
| 移动 | `W A S D` / 方向键（平滑移动，贴墙滑动） |
| 点击前往 | 鼠标点击任意可达格，自动寻路（按键即接管） |
| 暂停 | `Esc` / `P` |
| 重开本关 | `R` |
| 静音 | `M` |

### 规则

1. 选难度：**微光** 15×11 / **雾海** 21×15 / **长夜** 27×19，关卡递进规模微增。
2. 探索迷宫：未走过的区域被雾压暗，小地图只显示走过的地方，探索率实时统计。
3. 拾**光屑**（多藏在死胡同），找**黄铜钥匙**——铁门封着通往出口的必经之路，
   没有钥匙到不了灯塔之门。
4. 抵达出口结算：用时、步数、光屑、探索率综合评级 **S / A / B / C**，
   最佳成绩保存在浏览器本地。

迷宫由种子程序生成（同难度同关卡可复现），生成时经 BFS 验证：
出口、钥匙、全部光屑可达，且无钥匙时出口不可达。

## 结构

```
main.ts                  Node 22 入口（零依赖静态服务）
vendor/makefun-game.ts   make.fun kit 文件位置（见文件内说明）
game/index.html          游戏本体（单文件，全部逻辑/美术/音效）
screenshots/             真实渲染截图
DESIGN.md                设计文档
LICENSE                  MIT
```

## English Summary

**Keeper of the Foglight** is an original maze-exploration game. At dusk, fog
rolls over a seaside stone-wall garden and the lighthouse is one last stretch
away. You are tonight's keeper: carry your oil lamp through a procedurally
generated maze, gather the scattered **light shards**, find the **brass key**
to open the iron gate, and reach the **lighthouse door** — every path you walk
lights up cell by cell on the minimap.

### How to play

- **Directly**: open `game/index.html` in a desktop browser (works offline via
  `file://`, zero network requests).
- **Local server**: run `node main.ts` with Node 22 and open
  http://localhost:4173 .
- On smaller windows the stage scales down proportionally so the maze and
  HUD always stay fully visible.

### Controls

| Action | Input |
|---|---|
| Move | `W A S D` / arrow keys (smooth movement, wall sliding) |
| Click to walk | Click any reachable cell to auto-pathfind (keys take over) |
| Pause | `Esc` / `P` |
| Restart level | `R` |
| Mute | `M` |

### Rules

1. Pick a difficulty: **Glimmer** 15×11 / **Fogsea** 21×15 / **Long Night**
   27×19; later levels grow slightly.
2. Explore: unexplored areas are dimmed by fog, and the minimap only shows
   where you have walked, with a live exploration percentage.
3. Collect **light shards** (often hidden in dead ends) and find the **brass
   key** — the iron gate blocks the only route to the exit, so the lighthouse
   door is unreachable without it.
4. Reaching the exit scores the run (time, steps, shards, exploration) with an
   **S / A / B / C** grade; best results are saved in the browser locally.

Mazes are generated from a seed (reproducible per difficulty and level) and
verified with BFS at generation time: the exit, the key, and every shard are
reachable, and the exit is unreachable without the key.

### Structure

```
main.ts                  Node 22 entry point (zero-dependency static server)
vendor/makefun-game.ts   make.fun kit file location (see notes inside)
game/index.html          The game itself (single file: logic, art, audio)
screenshots/             Real rendered screenshots
DESIGN.md                Design document
LICENSE                  MIT
```

### Originality

An original work: gameplay, art (procedurally drawn on Canvas), sound effects
(synthesized with WebAudio), and the name are all original. No external assets
are used, and the game makes zero network requests.
