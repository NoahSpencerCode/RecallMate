/**
 * Drawn visual aids for card explanations, written as fenced blocks
 * (the full reference with examples is in content/README.md):
 *
 *   ```plot     curves and data: f: 1/(1+exp(-x)) | sigmoid, line: (1, 2) (2, 1.5),
 *               points:, vline:, hline:, mark:, over x: -4 to 4 (y: optional)
 *   ```bars     a horizontal bar chart: one "label: value" per line
 *   ```grid     a heatmap of numbers (attention weights, a confusion matrix,
 *               a kernel), with optional rows:/cols: labels and highlight:
 *   ```diagram  boxes and arrows: a[Input] -> b[Conv 3×3] -> c[Output], or a
 *               fully connected network: layers: 3 4 2
 *
 * Every parser returns { ok: false, error } for a malformed block, so the
 * content validator can reject it with a message a writer can act on.
 */
import { compileExpr } from './expr';

export const VISUAL_LANGS = ['plot', 'bars', 'grid', 'diagram'] as const;
export type VisualLang = (typeof VISUAL_LANGS)[number];
export const isVisualLang = (lang?: string): lang is VisualLang => !!lang && (VISUAL_LANGS as readonly string[]).includes(lang);

type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

const NUM = String.raw`[-−]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?`;
const num = (s: string) => Number(s.replace('−', '-'));
const isNum = (s: string) => new RegExp(`^${NUM}$`).test(s.trim());

/** Splits "key: value" lines; returns null for a line without a known key. */
function keyed(line: string, keys: string[]): [string, string] | null {
  const m = /^([a-z]+)\s*:\s*(.*)$/i.exec(line.trim());
  if (!m || !keys.includes(m[1].toLowerCase())) return null;
  return [m[1].toLowerCase(), m[2].trim()];
}

/** "label text | series name" → [text, name]. */
function withLabel(value: string): [string, string | null] {
  const bar = value.lastIndexOf('|');
  if (bar === -1) return [value.trim(), null];
  return [value.slice(0, bar).trim(), value.slice(bar + 1).trim() || null];
}

function parseRange(value: string, what: string): Result<[number, number]> {
  const m = new RegExp(`^(${NUM})\\s*(?:to|\\.\\.|…|,)\\s*(${NUM})$`).exec(value.trim());
  if (!m) return fail(`${what} must look like "-4 to 4"`);
  const lo = num(m[1]);
  const hi = num(m[2]);
  if (!(hi > lo)) return fail(`${what}: the second number must be larger`);
  return { ok: true, value: [lo, hi] };
}

// ---------------------------------------------------------------------------
// plot

export type PlotSeries =
  | { kind: 'f'; label: string | null; samples: [number, number][] }
  | { kind: 'line' | 'points'; label: string | null; data: [number, number][] };
export type PlotGuide = { kind: 'vline' | 'hline'; at: number; label: string | null };
export type PlotMark = { x: number; y: number; label: string | null };
export type Plot = {
  title: string | null;
  xlabel: string | null;
  ylabel: string | null;
  x: [number, number];
  y: [number, number];
  series: PlotSeries[];
  guides: PlotGuide[];
  marks: PlotMark[];
};

export const MAX_SERIES = 4;
const SAMPLES = 241;

function parsePairs(value: string, what: string): Result<[number, number][]> {
  const re = new RegExp(`\\(\\s*(${NUM})\\s*,\\s*(${NUM})\\s*\\)`, 'g');
  const pairs: [number, number][] = [];
  const leftover = value.replace(re, (_, a, b) => {
    pairs.push([num(a), num(b)]);
    return '';
  });
  if (leftover.trim() || !pairs.length) return fail(`${what} needs points written as (x, y) (x, y) …`);
  if (pairs.length > 200) return fail(`${what} has more than 200 points`);
  return { ok: true, value: pairs };
}

export function parsePlot(source: string): Result<Plot> {
  let title: string | null = null;
  let xlabel: string | null = null;
  let ylabel: string | null = null;
  let xr: [number, number] | null = null;
  let yr: [number, number] | null = null;
  const fns: { src: string; label: string | null }[] = [];
  const series: PlotSeries[] = [];
  const guides: PlotGuide[] = [];
  const marks: PlotMark[] = [];
  const KEYS = ['title', 'x', 'y', 'xlabel', 'ylabel', 'f', 'line', 'points', 'vline', 'hline', 'mark'];

  for (const raw of source.split('\n')) {
    if (!raw.trim()) continue;
    const kv = keyed(raw, KEYS);
    if (!kv) return fail(`don't know what "${raw.trim()}" means: start the line with one of ${KEYS.join(', ')}:`);
    const [key, value] = kv;
    if (key === 'title') title = value || null;
    else if (key === 'xlabel') xlabel = value || null;
    else if (key === 'ylabel') ylabel = value || null;
    else if (key === 'x' || key === 'y') {
      const r = parseRange(value, key);
      if (!r.ok) return r;
      if (key === 'x') xr = r.value;
      else yr = r.value;
    } else if (key === 'f') {
      const [expr, label] = withLabel(value);
      fns.push({ src: expr, label });
    } else if (key === 'line' || key === 'points') {
      const [pts, label] = withLabel(value);
      const pairs = parsePairs(pts, key);
      if (!pairs.ok) return pairs;
      const data = key === 'line' ? [...pairs.value].sort((a, b) => a[0] - b[0]) : pairs.value;
      series.push({ kind: key, label, data });
    } else if (key === 'vline' || key === 'hline') {
      const [at, label] = withLabel(value);
      if (!isNum(at)) return fail(`${key} needs a number, e.g. ${key}: 0 | threshold`);
      guides.push({ kind: key, at: num(at), label });
    } else {
      const [pt, label] = withLabel(value);
      const pair = parsePairs(pt, 'mark');
      if (!pair.ok || pair.value.length !== 1) return fail('mark needs one point: mark: (2, 0.3) | minimum');
      marks.push({ x: pair.value[0][0], y: pair.value[0][1], label });
    }
  }

  if (fns.length + series.length === 0) return fail('a plot needs at least one f:, line: or points: series');
  if (fns.length + series.length > MAX_SERIES) return fail(`a plot shows at most ${MAX_SERIES} series`);
  if (guides.length + marks.length > 6) return fail('a plot takes at most 6 vline/hline/mark lines');
  if (fns.length && !xr) return fail('a plot with f: needs an x range, e.g. x: -4 to 4');

  const data = series.flatMap((s) => (s.kind === 'f' ? [] : s.data));
  const x: [number, number] = xr ?? [Math.min(...data.map((p) => p[0])), Math.max(...data.map((p) => p[0]))];
  if (!(x[1] > x[0])) return fail('the points need at least two different x values, or set x:');

  const out: PlotSeries[] = [];
  for (const f of fns) {
    const compiled = compileExpr(f.src);
    if (!compiled.ok) return fail(`f: ${f.src}: ${compiled.error}`);
    const samples: [number, number][] = [];
    for (let i = 0; i < SAMPLES; i++) {
      const xv = x[0] + ((x[1] - x[0]) * i) / (SAMPLES - 1);
      samples.push([xv, compiled.fn(xv)]);
    }
    if (!samples.some(([, yv]) => Number.isFinite(yv))) return fail(`f: ${f.src} has no finite values on the x range`);
    out.push({ kind: 'f', label: f.label, samples });
  }
  // Functions first, then data, in the order written, so colors follow the text.
  const ordered: PlotSeries[] = [];
  let fi = 0;
  let si = 0;
  for (const raw of source.split('\n')) {
    const k = keyed(raw, ['f', 'line', 'points'])?.[0];
    if (k === 'f') ordered.push(out[fi++]);
    else if (k) ordered.push(series[si++]);
  }
  const labelled = ordered.filter((s) => s.label);
  if (ordered.length > 1 && labelled.length !== ordered.length) return fail('with two or more series, name each one: f: … | name');

  let y = yr;
  if (!y) {
    const ys = [
      ...ordered.flatMap((s) => (s.kind === 'f' ? s.samples : s.data).map((p) => p[1])),
      ...marks.map((m) => m.y),
      ...guides.filter((g) => g.kind === 'hline').map((g) => g.at),
    ].filter(Number.isFinite);
    let lo = Math.min(...ys);
    let hi = Math.max(...ys);
    if (hi - lo > 1e6) return fail('the curve runs off to huge values: set a y range, e.g. y: -1 to 5');
    if (hi === lo) {
      lo -= 1;
      hi += 1;
    }
    const pad = (hi - lo) * 0.08;
    y = [lo - pad, hi + pad];
  }
  return { ok: true, value: { title, xlabel, ylabel, x, y, series: ordered, guides, marks } };
}

// ---------------------------------------------------------------------------
// bars

export type Bars = { title: string | null; unit: string; bars: { label: string; value: number; highlight: boolean }[] };

export function parseBars(source: string): Result<Bars> {
  let title: string | null = null;
  let unit = '';
  let highlight: string | null = null;
  const bars: Bars['bars'] = [];
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const kv = keyed(line, ['title', 'unit', 'highlight']);
    if (kv) {
      if (kv[0] === 'title') title = kv[1] || null;
      else if (kv[0] === 'unit') unit = kv[1];
      else highlight = kv[1];
      continue;
    }
    const m = new RegExp(`^(.+?)\\s*:\\s*(${NUM})\\s*$`).exec(line);
    if (!m) return fail(`"${line}" should be "label: number"`);
    bars.push({ label: m[1].trim(), value: num(m[2]), highlight: false });
  }
  if (bars.length < 2) return fail('a bar chart needs at least two "label: number" lines');
  if (bars.length > 10) return fail('a bar chart shows at most 10 bars');
  if (bars.some((b) => b.label.length > 24)) return fail('keep bar labels to 24 characters');
  if (highlight) {
    const hit = bars.find((b) => b.label === highlight);
    if (!hit) return fail(`highlight: "${highlight}" isn't one of the bar labels`);
    hit.highlight = true;
  }
  return { ok: true, value: { title, unit, bars } };
}

// ---------------------------------------------------------------------------
// grid

export type Grid = {
  title: string | null;
  rows: string[] | null;
  cols: string[] | null;
  cells: number[][];
  /** Cells as written, so 0.10 stays "0.10". */
  text: string[][];
  highlight: [number, number][];
  values: boolean;
};

export function parseGrid(source: string): Result<Grid> {
  let title: string | null = null;
  let rows: string[] | null = null;
  let cols: string[] | null = null;
  let values = true;
  const highlight: [number, number][] = [];
  const text: string[][] = [];
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const kv = keyed(line, ['title', 'rows', 'cols', 'highlight', 'values']);
    if (kv) {
      const [key, value] = kv;
      if (key === 'title') title = value || null;
      else if (key === 'rows' || key === 'cols') {
        const labels = value.split('|').map((s) => s.trim());
        if (labels.some((l) => !l || l.length > 12)) return fail(`${key}: labels are separated by | and at most 12 characters each`);
        if (key === 'rows') rows = labels;
        else cols = labels;
      } else if (key === 'values') {
        if (!/^(on|off)$/.test(value)) return fail('values: must be on or off');
        values = value === 'on';
      } else {
        for (const cell of value.split(/\s+/).filter(Boolean)) {
          const m = /^(\d+),(\d+)$/.exec(cell);
          if (!m) return fail('highlight: lists cells as row,col (counting from 1), e.g. highlight: 1,1 2,3');
          highlight.push([Number(m[1]) - 1, Number(m[2]) - 1]);
        }
      }
      continue;
    }
    const row = line.split(/\s+/);
    if (!row.every(isNum)) return fail(`"${line}" should be a row of numbers separated by spaces`);
    text.push(row);
  }
  if (!text.length) return fail('a grid needs rows of numbers');
  const width = text[0].length;
  if (text.some((r) => r.length !== width)) return fail('every grid row needs the same number of cells');
  if (text.length > 8 || width > 8) return fail('a grid is at most 8×8');
  if (rows && rows.length !== text.length) return fail(`rows: has ${rows.length} labels for ${text.length} rows`);
  if (cols && cols.length !== width) return fail(`cols: has ${cols.length} labels for ${width} columns`);
  if (highlight.some(([r, c]) => r < 0 || c < 0 || r >= text.length || c >= width)) return fail('a highlight: cell is outside the grid');
  if (values && text.some((r) => r.some((c) => c.length > 6))) return fail('cell values are at most 6 characters; round them');
  const cells = text.map((r) => r.map(num));
  return { ok: true, value: { title, rows, cols, cells, text, highlight, values } };
}

// ---------------------------------------------------------------------------
// diagram

export type DiagramNode = { id: string; label: string; rank: number; order: number };
export type DiagramEdge = { from: string; to: string; label: string | null };
export type Diagram =
  | { kind: 'flow'; title: string | null; direction: 'down' | 'right'; nodes: DiagramNode[]; edges: DiagramEdge[] }
  | { kind: 'network'; title: string | null; layers: number[]; labels: string[] | null };

const NODE = /^([A-Za-z0-9_]+)(?:\[([^\]]+)\])?$/;

export function parseDiagram(source: string): Result<Diagram> {
  let title: string | null = null;
  let direction: 'down' | 'right' = 'down';
  let layers: number[] | null = null;
  let layerLabels: string[] | null = null;
  const nodes = new Map<string, { id: string; label: string; index: number }>();
  const edges: DiagramEdge[] = [];
  let flowLines = 0;

  const node = (text: string): string | { error: string } => {
    const m = NODE.exec(text.trim());
    if (!m) return { error: `"${text.trim()}" isn't a node: write id or id[Label]` };
    const [, id, label] = m;
    const existing = nodes.get(id);
    if (label && existing && existing.label !== label.trim()) return { error: `node ${id} has two labels` };
    if (!existing) nodes.set(id, { id, label: (label ?? id).trim(), index: nodes.size });
    return id;
  };

  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const kv = keyed(line, ['title', 'direction', 'layers', 'labels']);
    if (kv) {
      const [key, value] = kv;
      if (key === 'title') title = value || null;
      else if (key === 'direction') {
        if (value !== 'down' && value !== 'right') return fail('direction: is down or right');
        direction = value;
      } else if (key === 'layers') {
        const list = value.split(/[\s,]+/).filter(Boolean);
        if (!list.every((n) => /^\d+$/.test(n))) return fail('layers: lists neuron counts, e.g. layers: 3 4 2');
        layers = list.map(Number);
      } else layerLabels = value.split('|').map((s) => s.trim());
      continue;
    }
    flowLines++;
    let body = line;
    let label: string | null = null;
    const colon = line.lastIndexOf(' : ');
    if (colon !== -1) {
      body = line.slice(0, colon);
      label = line.slice(colon + 3).trim() || null;
    }
    const parts = body.split('->');
    if (parts.length < 2 && !label) {
      const single = node(parts[0]);
      if (typeof single !== 'string') return fail(single.error);
      continue;
    }
    if (parts.length < 2) return fail(`"${line}" has a label but no arrow`);
    if (label && parts.length > 2) return fail('an edge label (" : text") goes on a line with a single arrow');
    if (label && label.length > 24) return fail('keep edge labels to 24 characters');
    const ids: string[] = [];
    for (const part of parts) {
      const id = node(part);
      if (typeof id !== 'string') return fail(id.error);
      ids.push(id);
    }
    for (let i = 0; i + 1 < ids.length; i++) edges.push({ from: ids[i], to: ids[i + 1], label });
  }

  if (layers) {
    if (flowLines) return fail('a layers: network can\'t also have boxes and arrows; use two diagrams');
    if (layers.length < 2 || layers.length > 6) return fail('layers: lists 2 to 6 layers');
    if (layers.some((n) => n < 1 || n > 8)) return fail('each layer has 1 to 8 neurons (draw a wide layer as 8 and say so in the text)');
    if (layerLabels && layerLabels.length !== layers.length) return fail(`labels: has ${layerLabels.length} names for ${layers.length} layers`);
    if (layerLabels?.some((l) => !l || l.length > 14)) return fail('layer labels are at most 14 characters, separated by |');
    return { ok: true, value: { kind: 'network', title, layers, labels: layerLabels } };
  }
  if (layerLabels) return fail('labels: only goes with layers:');
  if (nodes.size < 2) return fail('a diagram needs at least two boxes joined by ->');
  if (nodes.size > 12) return fail('a diagram has at most 12 boxes');
  if ([...nodes.values()].some((n) => n.label.length > 40)) return fail('keep box labels to 40 characters');

  // Rank = longest path from a source, ignoring self-loops; any other cycle is an error.
  const ids = [...nodes.keys()];
  const rank = new Map(ids.map((id) => [id, 0]));
  const forward = edges.filter((e) => e.from !== e.to);
  for (let pass = 0; pass <= ids.length; pass++) {
    let changed = false;
    for (const e of forward) {
      if (rank.get(e.to)! < rank.get(e.from)! + 1) {
        rank.set(e.to, rank.get(e.from)! + 1);
        changed = true;
      }
    }
    if (!changed) break;
    if (pass === ids.length) return fail('the arrows form a loop; only a box pointing to itself (a -> a) can loop');
  }
  const byRank = new Map<number, string[]>();
  for (const id of ids) byRank.set(rank.get(id)!, [...(byRank.get(rank.get(id)!) ?? []), id]);
  if ([...byRank.values()].some((list) => list.length > 4)) return fail('at most 4 boxes sit side by side in one step of a diagram');
  if (direction === 'right' && byRank.size > 5) return fail('direction: right fits at most 5 steps; use direction: down');

  const out: DiagramNode[] = ids.map((id) => ({
    id,
    label: nodes.get(id)!.label,
    rank: rank.get(id)!,
    order: byRank.get(rank.get(id)!)!.indexOf(id),
  }));
  const seen = new Set<string>();
  for (const e of edges) {
    const key = `${e.from}>${e.to}`;
    if (seen.has(key)) return fail(`the arrow ${e.from} -> ${e.to} appears twice`);
    seen.add(key);
  }
  return { ok: true, value: { kind: 'flow', title, direction, nodes: out, edges } };
}

// ---------------------------------------------------------------------------
// Shared entry points

export type Visual =
  | { lang: 'plot'; plot: Plot }
  | { lang: 'bars'; bars: Bars }
  | { lang: 'grid'; grid: Grid }
  | { lang: 'diagram'; diagram: Diagram };

export function parseVisual(lang: VisualLang, source: string): Result<Visual> {
  switch (lang) {
    case 'plot': {
      const r = parsePlot(source);
      return r.ok ? { ok: true, value: { lang, plot: r.value } } : r;
    }
    case 'bars': {
      const r = parseBars(source);
      return r.ok ? { ok: true, value: { lang, bars: r.value } } : r;
    }
    case 'grid': {
      const r = parseGrid(source);
      return r.ok ? { ok: true, value: { lang, grid: r.value } } : r;
    }
    case 'diagram': {
      const r = parseDiagram(source);
      return r.ok ? { ok: true, value: { lang, diagram: r.value } } : r;
    }
  }
}

const fmt = (n: number) => (Math.abs(n) >= 1000 || Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(3))));

/** What a screen reader says for a visual, and what one-line contexts show. */
export function describeVisual(visual: Visual): string {
  switch (visual.lang) {
    case 'plot': {
      const p = visual.plot;
      const names = p.series.map((s) => s.label).filter(Boolean);
      return `Chart${p.title ? `: ${p.title}` : ''}${names.length ? ` (${names.join(', ')})` : ''}, x from ${fmt(p.x[0])} to ${fmt(p.x[1])}${p.xlabel ? ` (${p.xlabel})` : ''}.`;
    }
    case 'bars': {
      const b = visual.bars;
      return `${b.title ? `${b.title}: ` : 'Bar chart: '}${b.bars.map((bar) => `${bar.label} ${fmt(bar.value)}${b.unit}`).join(', ')}.`;
    }
    case 'grid': {
      const g = visual.grid;
      const rows = g.text.map((r, i) => `${g.rows ? `${g.rows[i]}: ` : ''}${r.join(', ')}`);
      return `${g.title ? `${g.title}. ` : ''}Grid${g.cols ? ` with columns ${g.cols.join(', ')}` : ''}: ${rows.join('; ')}.`;
    }
    case 'diagram': {
      const d = visual.diagram;
      if (d.kind === 'network') {
        return `${d.title ? `${d.title}. ` : ''}Network diagram, layers of ${d.layers.join(', ')} neurons${d.labels ? ` (${d.labels.join(', ')})` : ''}, each layer fully connected to the next.`;
      }
      const label = new Map(d.nodes.map((n) => [n.id, n.label]));
      const arrows = d.edges.map((e) => `${label.get(e.from)} → ${label.get(e.to)}${e.label ? ` (${e.label})` : ''}`);
      return `${d.title ? `${d.title}. ` : ''}Diagram: ${arrows.join('; ')}.`;
    }
  }
}

/** A visual block as one line of text, for previews and the question recap. */
export function visualText(lang: VisualLang, source: string): string {
  const parsed = parseVisual(lang, source);
  if (!parsed.ok) return `[${lang}]`;
  const v = parsed.value;
  if (v.lang === 'diagram' && v.diagram.kind === 'flow') {
    const label = new Map(v.diagram.nodes.map((n) => [n.id, n.label]));
    return v.diagram.edges.map((e) => `${label.get(e.from)} → ${label.get(e.to)}`).join(', ');
  }
  if (v.lang === 'bars') return v.bars.bars.map((b) => `${b.label} ${fmt(b.value)}${v.bars.unit}`).join(', ');
  return `[${describeVisual(v).replace(/\.$/, '')}]`;
}

// ---------------------------------------------------------------------------
// Tables (Markdown pipe tables in the explanation)

export type Table = { header: string[]; rows: string[][]; align: ('left' | 'right' | 'center')[] };

/** Cells of one "| a | b |" line. Pipes inside $…$ or `…` don't split cells. */
export function tableCells(line: string): string[] {
  const inner = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
  let cell = '';
  let math = false;
  let code = false;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '\\' && inner[i + 1] === '|') {
      cell += '|';
      i++;
      continue;
    }
    if (ch === '$' && !code) math = !math;
    if (ch === '`' && !math) code = !code;
    if (ch === '|' && !math && !code) {
      cells.push(cell.trim());
      cell = '';
      continue;
    }
    cell += ch;
  }
  cells.push(cell.trim());
  return cells;
}

const SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/;

export function parseTable(lines: string[]): Result<Table> {
  if (lines.length < 3) return fail('a table needs a header row, a |---|---| row and at least one row');
  if (!SEPARATOR.test(lines[1].trim())) return fail('the second table line must be the separator, e.g. |---|---|');
  const header = tableCells(lines[0]);
  const align = tableCells(lines[1]).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : 'left'));
  const rows = lines.slice(2).map(tableCells);
  if (header.length < 2 || header.length > 4) return fail('a table has 2 to 4 columns (phones are narrow)');
  if (align.length !== header.length || rows.some((r) => r.length !== header.length)) return fail('every table row needs the same number of cells as the header');
  if (rows.length > 8) return fail('a table has at most 8 rows');
  if ([header, ...rows].some((r) => r.some((c) => c.length > 60))) return fail('keep table cells to 60 characters');
  return { ok: true, value: { header, rows, align } };
}
