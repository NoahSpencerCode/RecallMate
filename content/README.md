# Study packs

Each subject lives in `content/packs/<subject>/`:

- `category.json`: `{ "id", "name", "tagline", "packs": [pack ids in display order] }`
- `<pack-id>.json`: one pack of exactly **100 cards**.

```json
{
  "id": "calc-derivatives",
  "title": "Derivative Rules",
  "course": "Calculus I",
  "description": "What the pack covers, in at most 300 characters.",
  "cards": [
    {
      "id": "quotient-rule",
      "title": "Quotient rule: $\\dfrac{d}{dx}\\left[\\dfrac{f}{g}\\right] = \\,?$",
      "body": "$\\dfrac{f'g - fg'}{g^2}$\n\n**Low d-high minus high d-low**, over the square of what's below.\n\nWhy: write $\\frac{f}{g} = f \\cdot g^{-1}$, then use the product and chain rules.\nExample: $\\dfrac{d}{dx}\\left[\\dfrac{\\sin x}{x}\\right] = \\dfrac{x\\cos x - \\sin x}{x^2}$\nWatch out: order matters in the numerator; in the product rule it doesn't.",
      "answer": "(f'g - fg')/g^2",
      "acceptedAnswers": ["(g f' - f g')/g^2"],
      "answerDisplay": "$\\dfrac{f'g - fg'}{g^2}$",
      "searchQuery": "quotient rule derivative formula"
    }
  ]
}
```

`npm run packs:build -- --out supabase/migrations/<timestamp>_<name>.sql` turns the packs into a Supabase migration.

## Cards

| Field | What it is |
| --- | --- |
| `id` | kebab-case, at most 60 characters, unique in the pack. Students' copies point at it: never rename or reuse an existing id (you may rewrite its text). |
| `title` | The front: one question with one right answer, at most 200 characters including markup. |
| `body` | The back; see "How the back is laid out". At most 1,500 characters. |
| `answer` | Optional. Makes it a typed card; see "Typed answers". |
| `acceptedAnswers` | Optional. Other typed answers that also count. |
| `answerDisplay` | Optional. The typed answer formatted for display, in markup (`$\\frac{1}{6}$`, `$\\ce{H2SO4}$`, `` `git stash` ``). Leave it out when the answer is a plain word. |
| `searchQuery` | **Required.** What the card's "Learn more on Google" link searches: 3–10 plain words naming the specific concept and answer, e.g. `quotient rule derivative formula`, `Krebs cycle location mitochondrial matrix`, `git stash save uncommitted changes`. No markup, at most 100 characters. |

## How the back is laid out

The app shows the back in this order, so write the body to match:

1. **The answer box.** The body's **first line** is the answer, short: a value, a term, a formula or one sentence. Typed cards show `answerDisplay` (or `answer`) in the box instead, so on typed cards the first line is hidden: put only the answer there.
2. **A blank line**, then the explanation in short paragraphs (one to three sentences each), with a blank line between paragraphs.
3. **Callout boxes**: a line that starts with one of these labels becomes a colored box. Use one or two per card; they're what makes a card easy to scan.
   - `Why:` the reason or derivation
   - `Example:` a quick worked example or a concrete case
   - `Watch out:` the classic mistake or trap
   - `Tip:` a shortcut or exam strategy
   - `Mnemonic:` a memory hook
   - `Key idea:` the one-line takeaway
4. **Lists**: lines starting with `- ` (or `1. ` for steps) become a bulleted or numbered list.
5. A "Learn more on Google" link built from `searchQuery`.

Use `**…**` to highlight the one to three most important terms on the back (not whole sentences).

## Typed answers

- Use them when the answer is short and unambiguous: a number, a term, an expression someone could type on a phone keyboard. Every pack needs at least 20; use more where it's natural (math, chemistry, code).
- Plain text only, at most 80 characters: no `$`, backslashes or backticks. Write math the way people type it: `x^2`, `sqrt(x)`, `pi`, `1/2`, `e^(2x)`, `-inf`, `H2SO4`.
- Checking ignores case, spaces, a leading "the/a/an" before a word, `*` and `·`, `x²` vs `x^2`, `π` vs `pi`, and how numbers are written (`1,5` = `1.5`, `.5` = `0.50`, `1,000` = `1000`). Anything else must match exactly, so list real alternatives in `acceptedAnswers`: synonyms, abbreviations, `1/2` vs `0.5`, reordered terms (`2x + 1` vs `1 + 2x`). Normalizing turns `√` into `sqrt` but adds no parentheses, so list `sqrt(3)/2` and `sqrt3/2` when both are natural.
- For numeric answers, ask for the number only and put the unit and rounding in the prompt.
- A one-letter typo in a word of five or more letters gets a free retry, not credit.

## Markup

Titles, bodies and `answerDisplay` support:

| Write | For |
| --- | --- |
| `$…$` | Inline math in LaTeX (KaTeX): `$F = ma$`, `$\\sin^2\\theta + \\cos^2\\theta = 1$`, `$\\lim_{x \\to 0}$`, `$\\int_a^b f(x)\\,dx$`, `$\\vec{v}$`, `$\\mathbb{R}^n$`, `$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$` |
| `$$…$$` | A long equation on its own line |
| `$\\ce{…}$` | Chemistry (mhchem): `$\\ce{H2SO4}$`, `$\\ce{Fe^3+}$`, `$\\ce{2H2 + O2 -> 2H2O}$`, `$\\ce{CH3COOH <=> CH3COO- + H+}$` |
| `` `…` `` | Inline code: `` `git stash` ``, `` `SELECT * FROM users` `` |
| ` ```lang ` … ` ``` ` | A code block of up to 8 lines |
| ` ```chord ` … ` ``` ` | Guitar chord boxes, drawn as diagrams (see below) |
| ` ```tab ` … ` ``` ` | Guitar tablature, shown in a monospace box: six lines, high E on top (`e|---0---|`) |
| ` ```plot ` … ` ``` ` | A chart of curves and data (see Visual aids) |
| ` ```bars ` … ` ``` ` | A horizontal bar chart |
| ` ```grid ` … ` ``` ` | A heatmap of numbers: attention weights, a confusion matrix, a kernel |
| ` ```diagram ` … ` ``` ` | Boxes and arrows, or a layered neural network |
| `\| a \| b \|` rows | A table (header row, then `\|---\|---\|`, then rows) |
| `**…**` | A highlighted key term |
| `\\$` | A literal dollar sign |

A ` ```chord ` block lists each string from the low E (6th) to the high E (1st):

````
```chord
name: C
frets: x 3 2 0 1 0
fingers: - 3 2 - 1 -
```
````

- `frets` is required: `x` for a muted string, `0` for an open one, or a fret number. Single-digit shapes can drop the spaces (`x32010`); write `8 10 10 9 8 8` when a fret has two digits.
- `fingers` (`-`, `1`–`4` or `T` for the thumb) and `name` are optional. A barre is drawn when one finger holds the same fret on two or more strings.
- The box starts at the nut when every note fits in the first four frets; otherwise it starts at the lowest fretted note and shows a "5fr" label. `base: 5` sets it by hand.
- Several chords in one block, separated by a blank line, sit side by side, which suits a progression.
- Leave `name` out when the card asks the learner to name the chord. Where only one line of text fits (list previews, the question shown above the answer), a chord shows as its frets: `(x32010)`.

## Visual aids

The app draws these blocks; they sit in the explanation (never on the answer line). Each block's labels are **plain text**: no `$…$`, backticks or `**`. Use Unicode instead: `xₜ`, `hₜ₋₁`, `θ`, `σ`, `x²`, `×`, `→`, `≤`. In the JSON file each line ends with `\n`.

**```plot** draws up to 4 series over one x range:

````
```plot
title: Sigmoid vs ReLU
x: -4 to 4
y: -0.5 to 4
xlabel: pre-activation z
ylabel: output
f: sigmoid(x) | sigmoid
f: max(0, x) | ReLU
line: (1, 2.3) (2, 1.4) (3, 0.9) | train loss
points: (0.5, 1) (1.5, 2) | samples
vline: 0 | threshold
hline: 1
mark: (2, 0.3) | minimum
```
````

- `f:` is a function of `x`: `+ - * / ^`, parentheses, `pi`, `e`, and `exp log ln log2 log10 sqrt abs sin cos tan tanh sigmoid relu softplus erf floor ceil sign step max min`. Write `2*x`, not `2x`. `-x^2` means `-(x^2)`.
- `line:` joins points written `(x, y) (x, y) …`; `points:` draws them as dots.
- `x:` is required with `f:` (otherwise it comes from the data); `y:` is optional and is needed when a curve shoots off (e.g. `1/x`).
- With two or more series, name each after a `|`. At most 6 `vline`/`hline`/`mark` lines.
- Plot real formulas and real or clearly illustrative numbers. If the numbers are made up to show a shape, say so in the text ("an illustrative run").

**```bars** is one `label: number` per line (2–10 bars, labels up to 24 characters), plus optional `title:`, `unit:` (shown after each value, e.g. `%` or ` ms`) and `highlight: <label>`:

````
```bars
title: Softmax output
cat: 0.71
dog: 0.24
fox: 0.05
highlight: cat
```
````

**```grid** is rows of numbers separated by spaces (up to 8×8, each value at most 6 characters as written), with optional `title:`, `rows:` and `cols:` labels separated by `|` (at most 12 characters each), `highlight: row,col …` (counting from 1) and `values: off` to hide the numbers. Negative and positive values get a two-color scale; otherwise darker means larger.

````
```grid
title: Attention weights
cols: The | cat | sat
rows: The | cat | sat
0.80 0.10 0.10
0.20 0.70 0.10
0.10 0.50 0.40
highlight: 3,2
```
````

**```diagram** draws boxes and arrows from top to bottom (`direction: right` for a short chain of up to 5 steps). Write `id[Label]` the first time a box appears and `id` after that; `a -> b -> c` chains arrows; `a -> c : skip` labels a single arrow; `h -> h : hₜ₋₁` loops back to itself. No other loops. At most 12 boxes, 4 side by side, labels up to 40 characters.

````
```diagram
title: Residual block
x[Input x] -> c1[Conv 3×3] -> r[ReLU] -> c2[Conv 3×3] -> add[Add]
x -> add : skip
```
````

`layers:` draws a fully connected network instead (2–6 layers of 1–8 neurons), with optional `labels:`:

````
```diagram
layers: 3 4 4 2
labels: Input | Hidden | Hidden | Output
```
````

**Tables** compare things side by side: 2–4 columns, up to 8 rows, cells up to 60 characters. Cells can hold inline math, code and `**…**`. Put `---:` in the separator to right-align a column of numbers.

```
| Format | Bits | Range |
|---|---:|---|
| FP16 | 16 | $\pm 65504$ |
| BF16 | 16 | $\pm 3.4 \times 10^{38}$ |
```

- Put every formula, variable, expression and number-with-units in math: `$x$`, `$9.8\\,\\mathrm{m/s^2}$`, `$25\\,^\\circ\\mathrm{C}$`. Prose stays outside math.
- In the JSON file every backslash is doubled: `"$\\frac{a}{b}$"`, and a newline is `\n` (a blank line is `\n\n`). The examples above are written that way.
- Code identifiers, commands, keywords and short snippets go in backticks.

## Quality bar

- College level, exam-relevant and correct. Double-check every number, formula, sign, unit and definition.
- One idea per card, with prompts specific enough to have one right answer (give units and conditions).
- Mix definitions, formulas, short worked problems, conceptual "why" cards and common mistakes, ordered from fundamentals to harder material.
- No repeated prompts within a subject. American English, concise, no emoji.

## Validate

```sh
PACKS=calc-limits,calc-derivatives npx jest content --silent   # some packs, or whole subjects
npx jest content                                                 # everything
```
