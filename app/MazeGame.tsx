"use client";

/* Maze Solver — ventana pygame llevada a la web (port fiel de Maze.py).
   Canvas + loop con requestAnimationFrame; al cerrar se cancela el loop,
   se quitan los listeners y se restaura el scroll de la página. */

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

/* Celda de 12 px (en el pygame original eran 20): todos los elementos del
   laberinto se derivan de CELL (jugador, rastro, BFS, DFS, bot), así que al
   reducirla todo se encoge en la misma proporción y el laberinto más grande
   (67×35) mide 804×420 px y cabe en la pantalla del navegador. */
const CELL = 12;
const MENU_W = 800;
const MENU_H = 600;
const BOT_INTERVAL = 50; // ms entre pasos del bot (intervalo_bot en Maze.py)
const MOVE_COOLDOWN = 70; // ms entre movimientos del jugador con tecla sostenida

type Difficulty = "Easy" | "Normal" | "Hard";
type View = "MAIN" | "DIFFICULTY" | "PRACTICAL" | "THEORY" | "PLAYING";
type Rgb = [number, number, number];
type Pt = [number, number];

const DIFFICULTY_DIMS: Record<Difficulty, { cols: [number, number]; rows: [number, number] }> = {
  Easy: { cols: [10, 23], rows: [10, 20] },
  Normal: { cols: [23, 45], rows: [20, 30] },
  Hard: { cols: [45, 67], rows: [30, 36] },
};

/* Paletas type_block de Maze.py por dificultad (exactas). */
const PALETTES: Record<Difficulty, Rgb[][]> = {
  Easy: [
    [[30, 30, 42], [74, 74, 96], [46, 204, 113], [115, 40, 40], [76, 110, 105], [200, 200, 200]],
    [[20, 20, 30], [60, 60, 80], [50, 220, 120], [130, 50, 50], [90, 120, 115], [220, 220, 220]],
    [[40, 30, 30], [90, 70, 70], [40, 190, 100], [140, 60, 60], [70, 100, 110], [210, 210, 210]],
    [[25, 35, 45], [70, 85, 100], [60, 210, 130], [120, 45, 45], [80, 115, 110], [190, 190, 190]],
    [[35, 25, 40], [80, 65, 90], [45, 200, 110], [125, 55, 55], [85, 105, 115], [230, 230, 230]],
  ],
  Normal: [
    [[25, 30, 48], [65, 75, 105], [38, 220, 110], [130, 45, 45], [65, 120, 115], [210, 210, 210]],
    [[18, 22, 35], [55, 65, 90], [42, 235, 125], [140, 55, 55], [75, 130, 125], [225, 225, 225]],
    [[32, 25, 38], [75, 60, 95], [35, 205, 105], [145, 50, 50], [60, 110, 120], [215, 215, 215]],
    [[20, 32, 45], [60, 80, 105], [45, 215, 120], [135, 48, 48], [70, 125, 120], [205, 205, 205]],
    [[28, 22, 42], [70, 55, 90], [40, 225, 115], [150, 60, 60], [80, 115, 125], [230, 230, 230]],
  ],
  Hard: [
    [[15, 15, 22], [45, 45, 65], [30, 210, 100], [160, 40, 40], [50, 100, 105], [180, 180, 180]],
    [[12, 15, 25], [40, 50, 75], [240, 160, 40], [170, 50, 50], [55, 90, 115], [190, 190, 190]],
    [[20, 15, 25], [60, 45, 75], [50, 220, 150], [150, 45, 60], [60, 90, 110], [170, 170, 170]],
    [[15, 22, 18], [45, 70, 55], [220, 200, 60], [165, 55, 45], [45, 105, 90], [185, 185, 185]],
    [[10, 10, 15], [35, 35, 50], [40, 230, 130], [180, 35, 35], [40, 110, 110], [200, 200, 200]],
  ],
};

const PRACTICAL_TEXT = [
  "GUÍA PRÁCTICA & CONTROLES",
  "• Movimiento: Usa las teclas de Flechas o WASD.",
  "• Generar Laberinto: Presiona [R] en partida para crear",
  "  un mapa completamente nuevo al instante.",
  "• Objetivo: Encuentra la celda de salida (Color Verde).",
  "• Menú: Presiona [ESC] en cualquier momento para regresar.",
];

const THEORY_TEXT = [
  "BIOLOGÍA DE LOS ALGORITMOS DE LABERINTOS",
  "• Recursive Backtracker (El Explorador Voraz):",
  "  Una célula única devora el citoplasma sólido de 2 en 2 pasos.",
  "  Si choca contra un callejón sin salida, retrocede sobre su propio",
  "  rastro (backtrack) buscando nuevas rutas voraces, creando",
  "  pasillos largos, sinuosos y serpenteantes.",
  "• Algoritmo de Prim (La Colonia Creciente):",
  "  Una red celular marca todas sus paredes vecinas como fronteras.",
  "  Al azar, devora una pared vecina para conectar dos zonas y",
  "  expande el territorio, generando una estructura orgánica",
  "  y ramificada de múltiples frentes simultáneos.",
];

interface GameState {
  view: View;
  completed: boolean;
  difficulty: Difficulty;
  algorithm: "Prim" | "Backtracker";
  shortcuts: boolean;
  chanceText: string;
  cols: number;
  rows: number;
  grid: number[][];
  palette: Rgb[];
  player: Pt;
  start: Pt;
  goal: Pt;
  positions: Pt[];
  trailOn: boolean;
  bfsOn: boolean;
  dfsOn: boolean;
  bfsPath: Pt[];
  dfsPath: Pt[];
  botOn: boolean;
  bot: Pt;
  botSteps: number;
  botVisits: Map<string, number>;
  qTable: Record<string, Record<string, number>>;
  epsilon: number;
  serial: number;
  mouse: { x: number; y: number };
}

const randInt = (min: number, maxExclusive: number) =>
  Math.floor(Math.random() * (maxExclusive - min)) + min;
const odd = (n: number) => (n % 2 ? n : n + 1);
const rgb = (c: Rgb) => `rgb(${c[0]},${c[1]},${c[2]})`;
const key2 = (r: number, c: number) => `${r},${c}`;

function generatePrim(cols: number, rows: number): number[][] {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(1));
  const walls: [number, number, number, number][] = [];
  const addWalls = (r: number, c: number) => {
    const neigh: [number, number, number, number][] = [
      [2, 0, 1, 0],
      [-2, 0, -1, 0],
      [0, 2, 0, 1],
      [0, -2, 0, -1],
    ];
    for (const [dr, dc, pr, pc] of neigh) {
      const nr = r + dr;
      const nc = c + dc;
      if (0 <= nr && nr < rows && 0 <= nc && nc < cols) walls.push([r + pr, c + pc, nr, nc]);
    }
  };
  grid[1][1] = 0;
  addWalls(1, 1);
  while (walls.length) {
    const i = randInt(0, walls.length);
    const [pr, pc, dr, dc] = walls.splice(i, 1)[0];
    if (grid[dr][dc] === 1) {
      grid[pr][pc] = 0;
      grid[dr][dc] = 0;
      addWalls(dr, dc);
    }
  }
  grid[rows - 2][cols - 2] = 2;
  return grid;
}

function generateBacktracker(cols: number, rows: number): number[][] {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(1));
  const stack: Pt[] = [[1, 1]];
  grid[1][1] = 0;
  const dirs: Pt[] = [
    [2, 0],
    [-2, 0],
    [0, 2],
    [0, -2],
  ];
  while (stack.length) {
    const [r, c] = stack[stack.length - 1];
    const options = dirs.filter(([dr, dc]) => {
      const nr = r + dr;
      const nc = c + dc;
      return nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1;
    });
    if (!options.length) {
      stack.pop();
      continue;
    }
    const [dr, dc] = options[randInt(0, options.length)];
    grid[r + dr / 2][c + dc / 2] = 0;
    grid[r + dr][c + dc] = 0;
    stack.push([r + dr, c + dc]);
  }
  grid[rows - 2][cols - 2] = 2;
  return grid;
}

function solve(grid: number[][], start: Pt, goal: Pt, mode: "bfs" | "dfs"): Pt[] {
  const rows = grid.length;
  const cols = grid[0].length;
  const prev = new Map<string, Pt | null>();
  const visited = new Set<string>([key2(start[0], start[1])]);
  prev.set(key2(start[0], start[1]), null);
  const frontier: Pt[] = [start];
  const dirs: Pt[] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  while (frontier.length) {
    const cur = mode === "bfs" ? frontier.shift()! : frontier.pop()!;
    if (cur[0] === goal[0] && cur[1] === goal[1]) {
      const path: Pt[] = [];
      let node: Pt | null = cur;
      while (node) {
        path.unshift(node);
        node = prev.get(key2(node[0], node[1])) ?? null;
      }
      return path;
    }
    for (const [dr, dc] of dirs) {
      const nr = cur[0] + dr;
      const nc = cur[1] + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (grid[nr][nc] === 1) continue;
      const k = key2(nr, nc);
      if (!visited.has(k)) {
        visited.add(k);
        prev.set(k, cur);
        frontier.push([nr, nc]);
      }
    }
  }
  return [];
}

function newMaze(g: GameState) {
  const dims = DIFFICULTY_DIMS[g.difficulty];
  g.cols = odd(randInt(dims.cols[0], dims.cols[1]));
  g.rows = odd(randInt(dims.rows[0], dims.rows[1]));
  g.grid =
    g.algorithm === "Prim" ? generatePrim(g.cols, g.rows) : generateBacktracker(g.cols, g.rows);
  if (g.shortcuts) {
    const chance = parseInt(g.chanceText, 10);
    const pct = Number.isNaN(chance) ? 5 : chance;
    for (let r = 1; r < g.rows - 1; r++)
      for (let c = 1; c < g.cols - 1; c++)
        if (g.grid[r][c] === 1 && Math.random() * 100 < pct) g.grid[r][c] = 0;
  }
  const palettes = PALETTES[g.difficulty];
  g.palette = palettes[randInt(0, palettes.length)];
  g.start = [1, 1];
  g.goal = [g.rows - 2, g.cols - 2];
  g.player = [1, 1];
  g.bot = [1, 1];
  g.positions = [[1, 1]];
  g.completed = false;
  g.bfsOn = false;
  g.dfsOn = false;
  g.bfsPath = [];
  g.dfsPath = [];
  g.botSteps = 0;
  g.botVisits = new Map();
  g.serial += 1;
}

function createGame(): GameState {
  const g: GameState = {
    view: "MAIN",
    completed: false,
    difficulty: "Normal",
    algorithm: "Prim",
    shortcuts: false,
    chanceText: "",
    cols: 0,
    rows: 0,
    grid: [],
    palette: PALETTES.Normal[1],
    player: [1, 1],
    start: [1, 1],
    goal: [1, 1],
    positions: [[1, 1]],
    trailOn: true,
    bfsOn: false,
    dfsOn: false,
    bfsPath: [],
    dfsPath: [],
    botOn: false,
    bot: [1, 1],
    botSteps: 0,
    botVisits: new Map(),
    qTable: {},
    epsilon: 0.2,
    serial: 0,
    mouse: { x: -1, y: -1 },
  };
  newMaze(g);
  return g;
}

function isWall(g: GameState, r: number, c: number) {
  return r < 0 || r >= g.rows || c < 0 || c >= g.cols || g.grid[r][c] === 1;
}

function tryMovePlayer(g: GameState, dr: number, dc: number) {
  if (g.completed) return;
  const nr = g.player[0] + dr;
  const nc = g.player[1] + dc;
  if (isWall(g, nr, nc)) return;
  if (g.grid[nr][nc] === 2) {
    g.completed = true;
    return;
  }
  g.player = [nr, nc];
  g.positions.push([nr, nc]);
}

/* Bot Q-learning: misma lógica sensorial que Maze.py (paredes + dirección a la meta). */
function botStep(g: GameState) {
  if (g.botSteps >= 1000) {
    newMaze(g);
    return;
  }
  const [r, c] = g.bot;
  const sensor = [
    isWall(g, r - 1, c) ? 1 : 0,
    isWall(g, r + 1, c) ? 1 : 0,
    isWall(g, r, c - 1) ? 1 : 0,
    isWall(g, r, c + 1) ? 1 : 0,
    Math.sign(g.goal[1] - c),
    Math.sign(g.goal[0] - r),
  ];
  const dirs: Pt[] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const valid = [0, 1, 2, 3].filter((a) => sensor[a] !== 1);
  if (!valid.length) return;

  const stateKey = `(${sensor[0]}, ${sensor[1]}, ${sensor[2]}, ${sensor[3]}, ${sensor[4]}, ${sensor[5]})`;
  const qState = g.qTable[stateKey] ?? {};
  let action: number;
  if (Math.random() < g.epsilon) {
    action = valid[randInt(0, valid.length)];
  } else {
    let best = -Infinity;
    const scored = valid.map((a) => {
      const dest = `${c + dirs[a][1]},${r + dirs[a][0]}`;
      const penalizacion = Math.min(g.botVisits.get(dest) ?? 0, 10) * 2.0;
      const score = (qState[String(a)] ?? 0) - penalizacion;
      if (score > best) best = score;
      return [a, score] as [number, number];
    });
    const ties = scored.filter(([, s]) => s === best).map(([a]) => a);
    action = ties[randInt(0, ties.length)];
  }

  const nr = r + dirs[action][0];
  const nc = c + dirs[action][1];
  const destKey = `${nc},${nr}`;
  const visitasPrevias = g.botVisits.get(destKey) ?? 0;
  g.botVisits.set(destKey, visitasPrevias + 1);
  g.botSteps += 1;

  const reward = g.grid[nr][nc] === 2 ? 100 : visitasPrevias === 0 ? -1 : visitasPrevias < 3 ? -3 : -6;
  const terminal = g.grid[nr][nc] === 2;
  const alpha = 0.1;
  const gamma = 0.9;
  const qActual = qState[String(action)] ?? 0;
  const nextQ = g.qTable[
    `(${(isWall(g, nr - 1, nc) ? 1 : 0)}, ${(isWall(g, nr + 1, nc) ? 1 : 0)}, ${(isWall(g, nr, nc - 1) ? 1 : 0)}, ${(isWall(g, nr, nc + 1) ? 1 : 0)}, ${Math.sign(g.goal[1] - nc)}, ${Math.sign(g.goal[0] - nr)})`
  ];
  const maxNext = terminal || !nextQ ? 0 : Math.max(0, ...Object.values(nextQ));
  if (!g.qTable[stateKey]) g.qTable[stateKey] = {};
  g.qTable[stateKey][String(action)] = qActual + alpha * (reward + gamma * maxNext - qActual);

  if (terminal) {
    newMaze(g);
    return;
  }
  g.bot = [nr, nc];
}

/* ---------- Dibujo (equivalente a los .draw de Maze.py) ---------- */

interface Btn {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  base: Rgb;
  hover: Rgb;
  active?: boolean;
  fontSize?: number;
}

const BTN_SECONDARY: Rgb = [45, 45, 60];
const BTN_PRIMARY: Rgb = [0, 122, 255];
const BTN_PRIMARY_HOVER: Rgb = [50, 150, 255];

function menuButtons(g: GameState): Btn[] {
  if (g.view === "MAIN")
    return [
      { id: "play", x: 260, y: 210, w: 280, h: 50, label: "CONTINUAR", base: BTN_PRIMARY, hover: BTN_PRIMARY_HOVER, fontSize: 18 },
      { id: "practical", x: 260, y: 280, w: 280, h: 50, label: "GUÍA PRÁCTICA", base: BTN_SECONDARY, hover: [65, 65, 85], fontSize: 18 },
      { id: "theory", x: 260, y: 350, w: 280, h: 50, label: "GUÍA TEÓRICA", base: BTN_SECONDARY, hover: [65, 65, 85], fontSize: 18 },
      { id: "exit", x: 260, y: 440, w: 280, h: 50, label: "SALIR", base: BTN_SECONDARY, hover: [220, 70, 70], fontSize: 18 },
    ];
  if (g.view === "DIFFICULTY")
    return [
      { id: "easy", x: 110, y: 140, w: 140, h: 50, label: "EASY", base: BTN_SECONDARY, hover: [50, 105, 75], active: g.difficulty === "Easy", fontSize: 18 },
      { id: "normal", x: 330, y: 140, w: 140, h: 50, label: "NORMAL", base: BTN_SECONDARY, hover: [158, 138, 84], active: g.difficulty === "Normal", fontSize: 18 },
      { id: "hard", x: 550, y: 140, w: 140, h: 50, label: "HARD", base: BTN_SECONDARY, hover: [166, 91, 91], active: g.difficulty === "Hard", fontSize: 18 },
      { id: "shortcuts", x: 330, y: 210, w: 140, h: 30, label: "AGREGAR ATAJOS", base: BTN_SECONDARY, hover: [85, 110, 150], active: g.shortcuts, fontSize: 14 },
      { id: "prim", x: 225, y: 315, w: 150, h: 40, label: "PRIM", base: BTN_SECONDARY, hover: [91, 104, 138], active: g.algorithm === "Prim", fontSize: 18 },
      { id: "backtracker", x: 425, y: 315, w: 150, h: 40, label: "BACKTRACKER", base: BTN_SECONDARY, hover: [122, 98, 82], active: g.algorithm === "Backtracker", fontSize: 18 },
      { id: "start", x: 260, y: 440, w: 280, h: 50, label: "EMPEZAR", base: BTN_SECONDARY, hover: [68, 98, 85], fontSize: 18 },
      { id: "back", x: 260, y: 515, w: 280, h: 40, label: "← Volver al Menú", base: BTN_SECONDARY, hover: [65, 65, 85], fontSize: 18 },
    ];
  if (g.view === "PRACTICAL" || g.view === "THEORY")
    return [{ id: "back", x: 260, y: 515, w: 280, h: 40, label: "← Volver al Menú", base: BTN_SECONDARY, hover: [65, 65, 85], fontSize: 18 }];
  return [];
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawButton(ctx: CanvasRenderingContext2D, g: GameState, b: Btn) {
  const hover = g.mouse.x >= b.x && g.mouse.x <= b.x + b.w && g.mouse.y >= b.y && g.mouse.y <= b.y + b.h;
  ctx.fillStyle = rgb(hover || b.active ? b.hover : b.base);
  roundRect(ctx, b.x, b.y, b.w, b.h, 8);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${b.fontSize ?? 18}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
}

function drawMenu(ctx: CanvasRenderingContext2D, g: GameState) {
  ctx.fillStyle = "rgb(18,18,24)";
  ctx.fillRect(0, 0, MENU_W, MENU_H);
  ctx.textBaseline = "alphabetic";

  if (g.view === "MAIN") {
    ctx.fillStyle = "#f5f5f7";
    ctx.font = "bold 36px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("LABERINTO MODULAR", MENU_W / 2, 116);
    ctx.fillStyle = "#a0a0af";
    ctx.font = "15px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Generación dinámica y gestión de estados", MENU_W / 2, 148);
  } else if (g.view === "PRACTICAL" || g.view === "THEORY") {
    ctx.fillStyle = "rgb(28,28,38)";
    roundRect(ctx, 70, 50, 660, 450, 12);
    ctx.fill();
    const lines = g.view === "PRACTICAL" ? PRACTICAL_TEXT : THEORY_TEXT;
    let y = 95;
    lines.forEach((line, i) => {
      if (i === 0) {
        ctx.fillStyle = "rgb(0,180,255)";
        ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
      } else if (line.includes("• Recursive") || line.includes("• Algoritmo")) {
        ctx.fillStyle = "rgb(255,200,80)";
        ctx.font = "bold 16px 'Segoe UI', Arial, sans-serif";
        y += 10;
      } else {
        ctx.fillStyle = "#f5f5f7";
        ctx.font = "15px 'Segoe UI', Arial, sans-serif";
      }
      ctx.textAlign = "left";
      ctx.fillText(line, 100, y);
      y += 27;
    });
  } else if (g.view === "DIFFICULTY") {
    ctx.fillStyle = "rgb(0,180,255)";
    ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MODO DE DIFICULTAD", MENU_W / 2, 118);
    ctx.fillText("ALGORITMO DE GENERACIÓN", MENU_W / 2, 288);
    if (g.shortcuts) {
      ctx.fillStyle = "rgb(200,200,200)";
      ctx.font = "15px Arial, sans-serif";
      ctx.fillText(`Probabilidad de: ${g.chanceText}%`, MENU_W / 2 + 120, 230);
    }
  }
  menuButtons(g).forEach((b) => drawButton(ctx, g, b));
}

function circle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

/* Base estática del laberinto pre-renderizada: el loop solo dibuja la imagen
   + elementos dinámicos, por eso se mueve fluido. */
function buildBase(g: GameState): HTMLCanvasElement {
  const base = document.createElement("canvas");
  base.width = g.cols * CELL;
  base.height = g.rows * CELL;
  const bctx = base.getContext("2d")!;
  for (let r = 0; r < g.rows; r++)
    for (let c = 0; c < g.cols; c++) {
      bctx.fillStyle = rgb(g.palette[g.grid[r][c]]);
      bctx.fillRect(c * CELL, r * CELL, CELL, CELL);
    }
  return base;
}

function drawMazeDynamic(ctx: CanvasRenderingContext2D, g: GameState) {
  const center = (p: Pt) => [p[1] * CELL + CELL / 2, p[0] * CELL + CELL / 2] as const;

  if (g.trailOn)
    for (const p of g.positions) {
      const [x, y] = center(p);
      circle(ctx, x, y, CELL / 2, rgb(g.palette[3]));
    }
  if (g.dfsOn)
    for (const p of g.dfsPath) {
      const [x, y] = center(p);
      circle(ctx, x, y, CELL / 6, rgb(g.palette[4]));
    }
  if (g.bfsOn)
    for (const p of g.bfsPath) {
      const [x, y] = center(p);
      circle(ctx, x, y, CELL / 3, rgb(g.palette[5]));
    }

  if (g.botOn) {
    const [x, y] = center(g.bot);
    circle(ctx, x, y, Math.max(4, CELL / 3), "rgb(0,120,255)");
  }

  const [px, py] = center(g.player);
  circle(ctx, px, py, CELL / 2, "red");

  if (g.completed) {
    const W = g.cols * CELL;
    const H = g.rows * CELL;
    ctx.fillStyle = "rgba(10,12,16,0.55)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f5f5f7";
    ctx.font = `bold ${Math.max(13, Math.min(22, W / 16))}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("¡Laberinto completado!", W / 2, H / 3 - 30);
    const bw = Math.min(150, W * 0.62);
    const bh = 45;
    const by = (H - bh) / 3;
    const bx = (W - bw) / 2;
    drawButton(ctx, g, { id: "replay", x: bx, y: by, w: bw, h: bh, label: "Repetir", base: BTN_PRIMARY, hover: BTN_PRIMARY_HOVER, fontSize: 15 });
    drawButton(ctx, g, { id: "home", x: bx, y: by + 1.5 * bh, w: bw, h: bh, label: "Volver al Menú", base: BTN_SECONDARY, hover: [65, 65, 85], fontSize: 15 });
  }
}

/* ---------- Componente ---------- */

export default function MazeGame() {
  const router = useRouter();
  const [hud, setHud] = useState({ bfs: false, dfs: false, bot: false, trail: true });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<GameState | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const padDirRef = useRef<[number, number] | null>(null);
  const lastMoveRef = useRef(0);
  const baseRef = useRef<{ serial: number; canvas: HTMLCanvasElement } | null>(null);
  const [activeDir, setActiveDir] = useState<"up" | "left" | "down" | "right" | null>(null);

  const syncHud = (g: GameState) =>
    setHud({ bfs: g.bfsOn, dfs: g.dfsOn, bot: g.botOn, trail: g.trailOn });

  const toggleBfs = () => {
    const g = gameRef.current;
    if (!g || g.view !== "PLAYING") return;
    g.bfsOn = !g.bfsOn;
    if (g.bfsOn) g.bfsPath = solve(g.grid, g.player, g.goal, "bfs");
    syncHud(g);
  };
  const toggleDfs = () => {
    const g = gameRef.current;
    if (!g || g.view !== "PLAYING") return;
    g.dfsOn = !g.dfsOn;
    if (g.dfsOn) g.dfsPath = solve(g.grid, g.player, g.goal, "dfs");
    syncHud(g);
  };
  const toggleBot = () => {
    const g = gameRef.current;
    if (!g || g.view !== "PLAYING") return;
    g.botOn = !g.botOn;
    syncHud(g);
  };
  const toggleTrail = () => {
    const g = gameRef.current;
    if (!g || g.view !== "PLAYING") return;
    g.trailOn = !g.trailOn;
    syncHud(g);
  };
  const regenerate = () => {
    const g = gameRef.current;
    if (!g || g.view !== "PLAYING") return;
    newMaze(g);
    syncHud(g);
  };
  const toMenu = () => {
    const g = gameRef.current;
    if (!g) return;
    g.view = "MAIN";
    g.completed = false;
  };
  const close = () => {
    setActiveDir(null);
    router.push("/projects/maze");
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!gameRef.current) gameRef.current = createGame();
    const g = gameRef.current;
    syncHud(g);

    /* Cargar memoria Q del bot (bot_brain.json del proyecto Python). */
    fetch("/projects/maze-python/files/bot_brain.json")
      .then((r) => r.json())
      .then((brain) => {
        const nivel = brain?.[g.difficulty.toLowerCase()];
        if (nivel?.q_table) {
          g.qTable = nivel.q_table;
          g.epsilon = typeof nivel.epsilon === "number" ? nivel.epsilon : 0.2;
        }
      })
      .catch(() => {});

    canvas.focus({ preventScroll: true });

    const held = keysRef.current;
    let raf = 0;
    let lastBot = 0;
    let lastW = 0;
    let lastH = 0;
    let lastFit = true;

    /* Tamaño propio por laberinto, como pygame.display.set_mode(CELL×cols, CELL×rows):
       el laberinto se dibuja 1:1 (bloque de CELL px, siempre el mismo tamaño y
       proporción); la ventana mide exactamente lo que ocupa el laberinto.
       El menú (800×600 lógicos) solo se escala uniformemente si no cabe en
       la pantalla, para que el marco completo nunca sobresalga. */
    const applySize = (dw: number, dh: number, fitToScreen: boolean) => {
      if (!dw || !dh) return;
      let dispW = dw;
      let dispH = dh;
      if (fitToScreen) {
        const s = Math.min(1, (window.innerWidth - 60) / dw, (window.innerHeight - 250) / dh);
        dispW = Math.floor(dw * s);
        dispH = Math.floor(dh * s);
      }
      canvas.style.width = `${dispW}px`;
      canvas.style.height = `${dispH}px`;
      if (windowRef.current) windowRef.current.style.width = `${dispW + 28}px`;
    };
    const onResize = () => applySize(lastW, lastH, lastFit);

    const completedButtons = (): Btn[] => {
      const bw = Math.min(150, g.cols * CELL * 0.62);
      const bh = 45;
      const H = g.rows * CELL;
      const by = (H - bh) / 3;
      const bx = (g.cols * CELL - bw) / 2;
      return [
        { id: "replay", x: bx, y: by, w: bw, h: bh, label: "Repetir", base: BTN_PRIMARY, hover: BTN_PRIMARY_HOVER },
        { id: "home", x: bx, y: by + 1.5 * bh, w: bw, h: bh, label: "Volver al Menú", base: BTN_SECONDARY, hover: [65, 65, 85] },
      ];
    };

    const handleMenuButton = (id: string) => {
      switch (id) {
        case "play":
          g.view = "DIFFICULTY";
          break;
        case "practical":
          g.view = "PRACTICAL";
          break;
        case "theory":
          g.view = "THEORY";
          break;
        case "exit":
          close();
          break;
        case "back":
          g.view = "MAIN";
          break;
        case "easy":
          g.difficulty = "Easy";
          break;
        case "normal":
          g.difficulty = "Normal";
          break;
        case "hard":
          g.difficulty = "Hard";
          break;
        case "shortcuts":
          g.shortcuts = !g.shortcuts;
          break;
        case "prim":
          g.algorithm = "Prim";
          break;
        case "backtracker":
          g.algorithm = "Backtracker";
          break;
        case "start":
          newMaze(g);
          g.view = "PLAYING";
          syncHud(g);
          break;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      g.mouse = {
        x: ((e.clientX - rect.left) * canvas.width) / rect.width,
        y: ((e.clientY - rect.top) * canvas.height) / rect.height,
      };
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) * canvas.width) / rect.width;
      const y = ((e.clientY - rect.top) * canvas.height) / rect.height;
      if (g.view === "PLAYING") {
        if (!g.completed) return;
        for (const b of completedButtons())
          if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
            if (b.id === "replay") {
              g.player = [g.start[0], g.start[1]];
              g.positions = [[g.start[0], g.start[1]]];
              g.completed = false;
            } else toMenu();
          }
        return;
      }
      for (const b of menuButtons(g))
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) handleMenuButton(b.id);
    };

    const DIR_KEYS: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      KeyW: [-1, 0],
      ArrowDown: [1, 0],
      KeyS: [1, 0],
      ArrowLeft: [0, -1],
      KeyA: [0, -1],
      ArrowRight: [0, 1],
      KeyD: [0, 1],
    };

    const DIR_NAMES: Record<string, "up" | "left" | "down" | "right"> = {
      ArrowUp: "up",
      KeyW: "up",
      ArrowDown: "down",
      KeyS: "down",
      ArrowLeft: "left",
      KeyA: "left",
      ArrowRight: "right",
      KeyD: "right",
    };
    const syncActiveDir = () => {
      for (const code of Object.keys(DIR_KEYS))
        if (held.has(code)) {
          setActiveDir(DIR_NAMES[code]);
          return;
        }
      if (!padDirRef.current) setActiveDir(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
      held.add(e.code);
      syncActiveDir();

      /* Movimiento discreto inmediato (además del sostenido por loop). */
      const dir = DIR_KEYS[e.code];
      if (dir && g.view === "PLAYING" && !e.repeat) {
        tryMovePlayer(g, dir[0], dir[1]);
        lastMoveRef.current = performance.now();
      }

      if (e.repeat) return;

      if (g.view === "DIFFICULTY") {
        if (e.code === "Escape") {
          g.view = "MAIN";
          return;
        }
        if (g.shortcuts) {
          if (e.code === "Backspace") g.chanceText = g.chanceText.slice(0, -1);
          else if (/^[0-9]$/.test(e.key) && g.chanceText.length < 2) g.chanceText += e.key;
        }
        return;
      }
      if (g.view === "PRACTICAL" || g.view === "THEORY") {
        if (e.code === "Escape") g.view = "MAIN";
        return;
      }
      if (g.view === "MAIN") {
        if (e.code === "Escape") close();
        return;
      }
      /* PLAYING */
      switch (e.code) {
        case "Escape":
          toMenu();
          break;
        case "KeyR":
          regenerate();
          break;
        case "KeyO":
          toggleBfs();
          break;
        case "KeyP":
          toggleDfs();
          break;
        case "KeyT":
          toggleTrail();
          break;
        case "KeyB":
          toggleBot();
          break;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") e.preventDefault();
      held.delete(e.code);
      syncActiveDir();
    };
    const onBlur = () => held.clear();

    const loop = (t: number) => {
      const wantW = g.view === "PLAYING" ? g.cols * CELL : MENU_W;
      const wantH = g.view === "PLAYING" ? g.rows * CELL : MENU_H;
      if (wantW !== lastW || wantH !== lastH) {
        canvas.width = wantW;
        canvas.height = wantH;
        lastW = wantW;
        lastH = wantH;
        lastFit = g.view !== "PLAYING";
        applySize(wantW, wantH, lastFit);
      }

      if (g.view === "PLAYING") {
        if (!g.completed) {
          let dir: [number, number] | null = padDirRef.current;
          if (!dir)
            for (const [code, d] of Object.entries(DIR_KEYS))
              if (held.has(code)) {
                dir = d;
                break;
              }
          if (dir && t - lastMoveRef.current >= MOVE_COOLDOWN) {
            tryMovePlayer(g, dir[0], dir[1]);
            lastMoveRef.current = t;
          }
          if (g.botOn && t - lastBot >= BOT_INTERVAL) {
            botStep(g);
            lastBot = t;
          }
        }
        if (!baseRef.current || baseRef.current.serial !== g.serial)
          baseRef.current = { serial: g.serial, canvas: buildBase(g) };
        ctx.drawImage(baseRef.current.canvas, 0, 0);
        drawMazeDynamic(ctx, g);
      } else {
        drawMenu(ctx, g);
      }
      raf = requestAnimationFrame(loop);
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(loop);

    /* Salida limpia: cancelar loop, quitar listeners y restaurar scroll. */
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("resize", onResize);
      held.clear();
      setActiveDir(null);
      padDirRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  type DirName = "up" | "left" | "down" | "right";
  const padProps = (name: DirName, dir: [number, number]) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      padDirRef.current = dir;
      setActiveDir(name);
      const g = gameRef.current;
      if (g && g.view === "PLAYING" && !g.completed) {
        tryMovePlayer(g, dir[0], dir[1]);
        lastMoveRef.current = performance.now();
      }
    },
    onPointerUp: () => {
      padDirRef.current = null;
      setActiveDir(null);
    },
    onPointerLeave: () => {
      padDirRef.current = null;
      setActiveDir(null);
    },
    onPointerCancel: () => {
      padDirRef.current = null;
      setActiveDir(null);
    },
  });
  const blur =
    (fn: () => void) =>
    (e: React.MouseEvent<HTMLButtonElement>) => {
      fn();
      e.currentTarget.blur();
    };

  return (
    <section className="maze-page-wrap" aria-label="Ventana de pygame: Laberinto Modular">
      <div className="maze-window" ref={windowRef}>
            <div className="maze-titlebar">
              <span className="maze-dots" aria-hidden="true">
                <i className="dot r" />
                <i className="dot y" />
                <i className="dot g" />
              </span>
              <span className="maze-title">Laberinto Modular — pygame (web)</span>
              <button type="button" className="maze-close" onClick={close} aria-label="Salir del juego">
                Salir <X size={14} />
              </button>
            </div>

            <canvas ref={canvasRef} tabIndex={0} className="maze-canvas" aria-label="Ventana del juego Maze (pygame en la web)" />

            <div className="maze-controls">
              <div className="maze-hud">
                <button type="button" className={hud.bfs ? "active" : ""} onClick={blur(toggleBfs)}>
                  BFS · O
                </button>
                <button type="button" className={hud.dfs ? "active" : ""} onClick={blur(toggleDfs)}>
                  DFS · P
                </button>
                <button type="button" className={hud.bot ? "active" : ""} onClick={blur(toggleBot)}>
                  Bot · B
                </button>
                <button type="button" className={hud.trail ? "active" : ""} onClick={blur(toggleTrail)}>
                  Rastro · T
                </button>
                <button type="button" onClick={blur(regenerate)}>
                  Nuevo · R
                </button>
                <button type="button" onClick={blur(toMenu)}>
                  Menú · Esc
                </button>
                <button type="button" className="maze-exit-btn" onClick={blur(close)}>
                  Volver al proyecto
                </button>
              </div>

              <div className="maze-dpad" aria-label="Teclas de movimiento">
                <button type="button" className={`up${activeDir === "up" ? " active" : ""}`} {...padProps("up", [-1, 0])} aria-label="Arriba (W / flecha arriba)">
                  ↑
                </button>
                <button type="button" className={`left${activeDir === "left" ? " active" : ""}`} {...padProps("left", [0, -1])} aria-label="Izquierda (A / flecha izquierda)">
                  ←
                </button>
                <button type="button" className={`down${activeDir === "down" ? " active" : ""}`} {...padProps("down", [1, 0])} aria-label="Abajo (S / flecha abajo)">
                  ↓
                </button>
                <button type="button" className={`right${activeDir === "right" ? " active" : ""}`} {...padProps("right", [0, 1])} aria-label="Derecha (D / flecha derecha)">
                  →
                </button>
              </div>
            </div>

            <p className="maze-help">
              WASD / flechas para moverte · <b>R</b> nuevo laberinto · <b>O</b> BFS · <b>P</b> DFS ·{" "}
              <b>B</b> bot · <b>T</b> rastro · <b>Esc</b> menú o salir · clic en la ventana para jugar
            </p>
      </div>
    </section>
  );
}
