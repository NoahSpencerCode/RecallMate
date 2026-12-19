/**
 * A small, safe math-expression compiler for ```plot blocks: `1/(1+exp(-x))`,
 * `max(0, x)`, `x^2 - 2*x`. No eval: the text is parsed into a closure of x.
 *
 * Operators: + - * / ^ (right-associative, binds tighter than unary minus, so
 * -x^2 = -(x^2)), parentheses. Constants: pi, e. Functions: exp, log/ln
 * (natural), log2, log10, sqrt, abs, sin, cos, tan, tanh, sigmoid, relu,
 * softplus, erf, floor, ceil, sign, step (1 for x ≥ 0), max, min.
 * Multiplication is always written: 2*x, not 2x.
 */

export type Compiled = { ok: true; fn: (x: number) => number } | { ok: false; error: string };

type Node = (x: number) => number;

function erf(x: number): number {
  // Abramowitz–Stegun 7.1.26, error below 1.5e-7: plenty for a drawn curve.
  const sign = x < 0 ? -1 : 1;
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return sign * y;
}

const UNARY: Record<string, (v: number) => number> = {
  exp: Math.exp,
  log: Math.log,
  ln: Math.log,
  log2: Math.log2,
  log10: Math.log10,
  sqrt: Math.sqrt,
  abs: Math.abs,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  tanh: Math.tanh,
  sigmoid: (v) => 1 / (1 + Math.exp(-v)),
  relu: (v) => Math.max(0, v),
  softplus: (v) => (v > 30 ? v : Math.log1p(Math.exp(v))),
  erf,
  floor: Math.floor,
  ceil: Math.ceil,
  sign: Math.sign,
  step: (v) => (v >= 0 ? 1 : 0),
};
const VARIADIC: Record<string, (...v: number[]) => number> = { max: Math.max, min: Math.min };
const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E };

type Token = { type: 'num'; value: number } | { type: 'id'; value: string } | { type: 'op'; value: string };

function tokenize(src: string): Token[] | string {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    const num = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(src.slice(i));
    if (num) {
      tokens.push({ type: 'num', value: Number(num[0]) });
      i += num[0].length;
      continue;
    }
    const id = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i));
    if (id) {
      tokens.push({ type: 'id', value: id[0] });
      i += id[0].length;
      continue;
    }
    const op = ch === '−' ? '-' : ch === '·' || ch === '×' ? '*' : ch;
    if ('+-*/^(),'.includes(op)) {
      tokens.push({ type: 'op', value: op });
      i++;
      continue;
    }
    return `unexpected "${ch}"`;
  }
  return tokens;
}

export function compileExpr(src: string): Compiled {
  const tokens = tokenize(src);
  if (typeof tokens === 'string') return { ok: false, error: tokens };
  let pos = 0;
  const peek = () => tokens[pos];
  const isOp = (v: string) => peek()?.type === 'op' && peek()!.value === v;
  const fail = (msg: string): never => {
    throw new Error(msg);
  };

  // expr := term (('+'|'-') term)*
  const expr = (): Node => {
    let left = term();
    while (isOp('+') || isOp('-')) {
      const op = (tokens[pos++] as { value: string }).value;
      const a = left;
      const b = term();
      left = op === '+' ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return left;
  };
  // term := unary (('*'|'/') unary)*
  const term = (): Node => {
    let left = unary();
    while (isOp('*') || isOp('/')) {
      const op = (tokens[pos++] as { value: string }).value;
      const a = left;
      const b = unary();
      left = op === '*' ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
    }
    return left;
  };
  // unary := ('-'|'+') unary | power
  const unary = (): Node => {
    if (isOp('-')) {
      pos++;
      const a = unary();
      return (x) => -a(x);
    }
    if (isOp('+')) {
      pos++;
      return unary();
    }
    return power();
  };
  // power := atom ('^' unary)?
  const power = (): Node => {
    const base = atom();
    if (isOp('^')) {
      pos++;
      const exp = unary();
      return (x) => Math.pow(base(x), exp(x));
    }
    return base;
  };
  const atom = (): Node => {
    const t = tokens[pos++];
    if (!t) return fail('the expression ends too early');
    if (t.type === 'num') return () => t.value;
    if (t.type === 'op' && t.value === '(') {
      const inner = expr();
      if (!isOp(')')) fail('a "(" is never closed');
      pos++;
      return inner;
    }
    if (t.type === 'id') {
      if (t.value === 'x') return (x) => x;
      if (t.value in CONSTANTS) return () => CONSTANTS[t.value];
      if (t.value in UNARY || t.value in VARIADIC) {
        if (!isOp('(')) fail(`${t.value} needs parentheses: ${t.value}(…)`);
        pos++;
        const args: Node[] = [expr()];
        while (isOp(',')) {
          pos++;
          args.push(expr());
        }
        if (!isOp(')')) fail(`${t.value}( is never closed`);
        pos++;
        if (t.value in UNARY) {
          if (args.length !== 1) fail(`${t.value} takes one argument`);
          const f = UNARY[t.value];
          const a = args[0];
          return (x) => f(a(x));
        }
        if (args.length < 2) fail(`${t.value} takes two or more arguments`);
        const f = VARIADIC[t.value];
        return (x) => f(...args.map((a) => a(x)));
      }
      return fail(`unknown name "${t.value}" (the variable is x; write 2*x, not 2x)`);
    }
    return fail(`unexpected "${t.value}"`);
  };

  try {
    if (!tokens.length) return { ok: false, error: 'the expression is empty' };
    const fn = expr();
    if (pos < tokens.length) {
      const t = tokens[pos];
      return { ok: false, error: `unexpected "${t.value}"${t.type !== 'op' ? ' (write * for multiplication)' : ''}` };
    }
    return { ok: true, fn };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}
