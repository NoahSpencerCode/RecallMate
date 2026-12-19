import { describe, expect, it } from '@jest/globals';

import { compileExpr } from '../expr';
import { parseBlocks, plainText } from '../rich';
import { parseBars, parseDiagram, parseGrid, parsePlot, parseTable, tableCells, visualText } from '../visuals';

const value = (src: string, x: number) => {
  const c = compileExpr(src);
  if (!c.ok) throw new Error(c.error);
  return c.fn(x);
};

describe('compileExpr', () => {
  it('follows precedence: ^ before unary minus before * and +', () => {
    expect(value('-x^2', 3)).toBe(-9);
    expect(value('2^3^2', 0)).toBe(512);
    expect(value('1 + 2*x', 4)).toBe(9);
    expect(value('(1 + 2)*x', 4)).toBe(12);
    expect(value('x/2/2', 8)).toBe(2);
  });
  it('knows the functions an ML card needs', () => {
    expect(value('1/(1+exp(-x))', 0)).toBeCloseTo(0.5);
    expect(value('sigmoid(x)', 0)).toBeCloseTo(0.5);
    expect(value('max(0, x)', -2)).toBe(0);
    expect(value('relu(x)', 3)).toBe(3);
    expect(value('tanh(x)', 0)).toBe(0);
    expect(value('0.5*x*(1+erf(x/sqrt(2)))', 1)).toBeCloseTo(0.8413, 3);
    expect(value('softplus(x)', 0)).toBeCloseTo(Math.log(2));
    expect(value('log(e)', 0)).toBeCloseTo(1);
    expect(value('min(x, 1, 2)', 5)).toBe(1);
    expect(value('2*pi', 0)).toBeCloseTo(6.2832, 3);
    expect(value('x × 2 − 1', 3)).toBe(5);
  });
  it('rejects what it cannot read, with a hint', () => {
    expect(compileExpr('2x')).toEqual({ ok: false, error: expect.stringContaining('write * for multiplication') });
    expect(compileExpr('foo(x)')).toEqual({ ok: false, error: expect.stringContaining('unknown name') });
    expect(compileExpr('(x + 1')).toEqual({ ok: false, error: expect.stringContaining('never closed') });
    expect(compileExpr('exp x')).toEqual({ ok: false, error: expect.stringContaining('parentheses') });
    expect(compileExpr('max(x)').ok).toBe(false);
    expect(compileExpr('x; alert(1)').ok).toBe(false);
    expect(compileExpr('').ok).toBe(false);
  });
});

describe('parsePlot', () => {
  it('samples functions over the x range and pads the y range', () => {
    const r = parsePlot('title: Activations\nx: -4 to 4\nf: sigmoid(x) | sigmoid\nf: tanh(x) | tanh\nxlabel: z');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.series).toHaveLength(2);
    expect(r.value.x).toEqual([-4, 4]);
    expect(r.value.y[0]).toBeLessThan(-0.99);
    expect(r.value.y[1]).toBeGreaterThan(0.99);
    expect(r.value.xlabel).toBe('z');
  });
  it('takes data lines, points, guides and marks', () => {
    const r = parsePlot('line: (1, 2.3) (2, 1.1) (3, 0.7) | train\nline: (1, 2.4) (2, 1.6) (3, 1.8) | validation\nvline: 2 | early stop\nmark: (2, 1.6) | best');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.x).toEqual([1, 3]);
    expect(r.value.guides[0]).toEqual({ kind: 'vline', at: 2, label: 'early stop' });
    expect(r.value.marks[0]).toEqual({ x: 2, y: 1.6, label: 'best' });
  });
  it('keeps series in the order written', () => {
    const r = parsePlot('x: 0 to 1\nline: (0, 0) (1, 1) | data\nf: x^2 | fit');
    expect(r.ok && r.value.series.map((s) => s.label)).toEqual(['data', 'fit']);
  });
  it('rejects malformed plots', () => {
    expect(parsePlot('f: x^2').ok).toBe(false); // no x range
    expect(parsePlot('x: 0 to 1').ok).toBe(false); // no series
    expect(parsePlot('x: 1 to 0\nf: x').ok).toBe(false);
    expect(parsePlot('x: 0 to 1\nf: x\nf: x^2').ok).toBe(false); // unnamed series
    expect(parsePlot('x: 0 to 1\ncolor: red\nf: x').ok).toBe(false);
    expect(parsePlot('x: 0.1 to 1\nf: exp(1/x^3)').ok).toBe(false); // huge: needs y:
    expect(parsePlot('x: 0.1 to 1\ny: 0 to 5\nf: exp(1/x^3)').ok).toBe(true);
    expect(parsePlot('line: 1 2, 3 4').ok).toBe(false);
    expect(parsePlot('x: 0 to 1\nf: x | a\nf: x | b\nf: x | c\nf: x | d\nf: x | e').ok).toBe(false);
  });
});

describe('parseBars', () => {
  it('reads label: value lines with a highlight', () => {
    const r = parseBars('title: Softmax\ncat: 0.71\ndog: 0.24\nfox: 0.05\nhighlight: cat');
    expect(r.ok && r.value.bars.map((b) => [b.label, b.value, b.highlight])).toEqual([
      ['cat', 0.71, true],
      ['dog', 0.24, false],
      ['fox', 0.05, false],
    ]);
  });
  it('allows units and negative values', () => {
    const r = parseBars('unit: %\nA: -3\nB: 5');
    expect(r.ok && r.value.unit).toBe('%');
  });
  it('rejects malformed bars', () => {
    expect(parseBars('cat: 1').ok).toBe(false);
    expect(parseBars('cat: lots\ndog: 2').ok).toBe(false);
    expect(parseBars('cat: 1\ndog: 2\nhighlight: cow').ok).toBe(false);
  });
});

describe('parseGrid', () => {
  it('reads rows of numbers with labels and highlights', () => {
    const r = parseGrid('cols: The | cat\nrows: The | cat\n0.9 0.1\n0.3 0.7\nhighlight: 2,2');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.cells).toEqual([
      [0.9, 0.1],
      [0.3, 0.7],
    ]);
    expect(r.value.text[1][0]).toBe('0.3');
    expect(r.value.highlight).toEqual([[1, 1]]);
  });
  it('rejects malformed grids', () => {
    expect(parseGrid('1 2\n3').ok).toBe(false);
    expect(parseGrid('rows: a\n1 2\n3 4').ok).toBe(false);
    expect(parseGrid('1 2\n3 4\nhighlight: 3,1').ok).toBe(false);
    expect(parseGrid('a b\n1 2').ok).toBe(false);
    expect(parseGrid(Array.from({ length: 9 }, () => '1').join('\n')).ok).toBe(false);
  });
});

describe('parseDiagram', () => {
  it('ranks boxes by their longest path from a source', () => {
    const r = parseDiagram('x[Input] -> a[Conv] -> b[ReLU] -> y[Add]\nx -> y : skip');
    expect(r.ok).toBe(true);
    if (!r.ok || r.value.kind !== 'flow') return;
    expect(r.value.nodes.map((n) => [n.id, n.rank])).toEqual([
      ['x', 0],
      ['a', 1],
      ['b', 2],
      ['y', 3],
    ]);
    expect(r.value.edges.at(-1)).toEqual({ from: 'x', to: 'y', label: 'skip' });
  });
  it('allows a self-loop and a lone box', () => {
    expect(parseDiagram('x[x_t] -> h[Hidden state]\nh -> h : h_{t-1}\nh -> y[y_t]').ok).toBe(true);
  });
  it('draws a layered network', () => {
    const r = parseDiagram('layers: 3 4 2\nlabels: Input | Hidden | Output');
    expect(r.ok && r.value.kind === 'network' && r.value.layers).toEqual([3, 4, 2]);
  });
  it('rejects malformed diagrams', () => {
    expect(parseDiagram('a -> b -> a').ok).toBe(false); // a loop
    expect(parseDiagram('a[One] -> b\na[Two] -> c').ok).toBe(false);
    expect(parseDiagram('a').ok).toBe(false);
    expect(parseDiagram('layers: 3 20 2').ok).toBe(false);
    expect(parseDiagram('layers: 3 2\na -> b').ok).toBe(false);
    expect(parseDiagram('a -> b -> c : label').ok).toBe(false);
    expect(parseDiagram('a -> b\na -> b').ok).toBe(false);
  });
});

describe('tables', () => {
  it('splits cells but not pipes inside math or code', () => {
    expect(tableCells('| $|x|$ | `a|b` | c |')).toEqual(['$|x|$', '`a|b`', 'c']);
  });
  it('parses a pipe table into a block', () => {
    const blocks = parseBlocks('Compare:\n\n| Model | Params |\n|---|---:|\n| ResNet-50 | 25.6 M |\n\nAfter.');
    expect(blocks.map((b) => b.kind)).toEqual(['paragraph', 'table', 'paragraph']);
    const table = blocks[1].kind === 'table' ? parseTable(blocks[1].lines) : null;
    expect(table?.ok && table.value).toEqual({ header: ['Model', 'Params'], rows: [['ResNet-50', '25.6 M']], align: ['left', 'right'] });
  });
  it('rejects malformed tables', () => {
    expect(parseTable(['| a | b |', '| c | d |', '| e | f |']).ok).toBe(false);
    expect(parseTable(['| a | b |', '|---|---|', '| c |']).ok).toBe(false);
    expect(parseTable(['| a |', '|---|', '| c |']).ok).toBe(false);
  });
});

describe('one-line text', () => {
  it('shows a short description instead of the block source', () => {
    expect(visualText('diagram', 'a[Input] -> b[Output]')).toBe('Input → Output');
    expect(visualText('bars', 'a: 1\nb: 2')).toBe('a 1, b 2');
    expect(plainText('See ```plot\nx: 0 to 1\nf: x\n``` here')).toContain('[Chart');
  });
});
