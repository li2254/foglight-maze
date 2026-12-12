# 守灯人 · 雾海迷宫 (Foglight Maze)

黄昏雾海边，守灯人提着油灯穿过石墙迷宫：拾起散落的光屑，取黄铜钥匙
打开铁门，抵达灯塔之门，把光重新点亮。

**直接打开 `game/index.html` 即可离线游玩**（单文件、零网络请求、
无外部素材，桌面浏览器键盘 + 鼠标）。

## 玩法

- 三个难度：微光 15×11 / 雾海 21×15 / 长夜 27×19，迷宫程序生成，
  保证可达；铁门是真卡点——没钥匙时出口不可达，环路也绕不过去。
- 收集 6 个光屑（门前/门后各半），找到黄铜钥匙，打开铁门，
  抵达灯塔之门（出口）结算：用时 / 步数 / 光屑 / 探索 / S-A-B-C 评级。
- 小地图边走边填，只显示探索过的区域；出口灯光穿雾可见，
  HUD 实时显示用时、步数、光屑、探索进度与当前目标。
- 移动顺滑不卡格；暂停、重开、静音齐全；最佳成绩本地保存；
  小窗口自动等比缩放不裁切。

## 操作

| 操作 | 方式 |
|---|---|
| 移动 | WASD / 方向键，或鼠标点击地面自动寻路（按住拖拽改道） |
| 持钥匙点出口 | 自动寻路穿过铁门（走到门前自动开门） |
| 暂停 / 重开 / 静音 | P（或 Esc）/ R / M，也可点侧栏按钮 |
| 开始 / 下一关 | Enter 或点击按钮；标题屏按 1/2/3 选难度 |

## 设计要点（详见 DESIGN.md）

- 铁门压在起点→出口最短路约 70% 处，并逐个候选验证「堵门时出口
  不可达」；钥匙放在门前区域远端（优先死胡同）。
- 拾取 / 开门 / 结算每帧检测：静止贴铁门也开门；触发距离 1.5 格
  覆盖斜邻，并有隔墙校验（斜邻两中间格全是墙时不误开）。
- 评分基线 parSteps = 起点→钥匙 + 钥匙→铁门 + 铁门→出口三段 BFS
  最短路之和，动态计算。
- 美术全部 Canvas 程序化手绘（石墙、砂径、油灯光晕、雾幕、灯塔
  光束），音效全部 WebAudio 合成。

## 目录

- `game/index.html` — 游戏本体（单文件）
- `main.ts` — Node 22 入口：暂存 game/ 与 screenshots/ 并写 dossier.json
- `screenshots/` — 真实试玩截图（标题 / 探索 / 开门 / 结算）
- `DESIGN.md` — 设计稿
- `vendor/makefun-game.ts` — 占位，提交前替换为官方 kit 原样文件
- `LICENSE` — MIT

## English summary

A lighthouse keeper crosses a fog-bound stone maze: gather six shards of
light, find the brass key, open the iron gate (a true chokepoint — the exit
is unreachable without the key), and reach the lighthouse door. Three
difficulties, seeded procedural mazes with guaranteed reachability, a
fog-of-war minimap that fills in as you explore, click-to-pathfind mouse
control plus WASD, synthesized WebAudio sound, local best records, and an
S/A/B/C rating against a BFS-derived par. One static HTML file, fully
offline, zero network requests, no external assets.

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/li2254/foglight-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/li2254/foglight-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
