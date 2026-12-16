/**
 * Guitar chord diagrams, written in a ```chord block so a card can show a chord box.
 *
 *   ```chord
 *   name: C
 *   frets: x 3 2 0 1 0
 *   fingers: - 3 2 - 1 -
 *   ```
 *
 * - frets (required): six entries from the low E string (6th) to the high E
 *   string (1st): x for a muted string, 0 for an open one, or a fret number.
 *   When every entry is one character the spaces can go: x32010.
 * - fingers (optional): six entries, - for none, 1–4 or T (thumb).
 * - name (optional): printed above the box, e.g. C, Fmaj7, E7♯9.
 * - base (optional): the fret at the top of the box. By default the box starts
 *   at the nut when every note fits in the first four frets, otherwise at the
 *   lowest fretted note.
 *
 * Lines without a key also work: a line of six frets is the frets, and any
 * other line is the name. A barre is drawn when one finger holds the same fret
 * on two or more strings. Several chords in one block, separated by a blank
 * line, sit side by side (a progression).
 */

export type ChordString = { fret: number | null; finger: string | null };

export type Chord = {
  name: string | null;
  /** Low E string first. fret null = muted, 0 = open. */
  strings: ChordString[];
  /** The fret at the top of the box (1 = the nut is shown). */
  base: number;
  /** How many fret rows the box shows. */
  rows: number;
  barres: { fret: number; finger: string; from: number; to: number }[];
};

export type ChordParse = { ok: true; chord: Chord } | { ok: false; error: string };

const STRINGS = 6;
const MAX_FRET = 24;
/** The widest stretch a box shows; wider shapes are almost always typos. */
const MAX_SPAN = 5;
const STRING_NAMES = ['6th (low E)', '5th (A)', '4th (D)', '3rd (G)', '2nd (B)', '1st (high E)'];

function entries(value: string): string[] {
  const trimmed = value.trim();
  const spaced = trimmed.split(/[\s,]+/).filter(Boolean);
  if (spaced.length === STRINGS) return spaced;
  return /^\S{6}$/.test(trimmed) ? [...trimmed] : spaced;
}

function parseFrets(value: string): (number | null)[] | string {
  const list = entries(value);
  if (list.length !== STRINGS) return `frets needs ${STRINGS} entries (low E to high E), found ${list.length}`;
  const frets: (number | null)[] = [];
  for (const entry of list) {
    if (/^[xX]$/.test(entry)) frets.push(null);
    else if (/^\d{1,2}$/.test(entry) && Number(entry) <= MAX_FRET) frets.push(Number(entry));
    else return `"${entry}" isn't a fret: use x, 0 or 1–${MAX_FRET}`;
  }
  return frets;
}

function parseFingers(value: string): (string | null)[] | string {
  const list = entries(value);
  if (list.length !== STRINGS) return `fingers needs ${STRINGS} entries, found ${list.length}`;
  const fingers: (string | null)[] = [];
  for (const entry of list) {
    if (/^[-xX0]$/.test(entry)) fingers.push(null);
    else if (/^[1-4tT]$/.test(entry)) fingers.push(entry.toUpperCase());
    else return `"${entry}" isn't a finger: use -, 1–4 or T`;
  }
  return fingers;
}

export function parseChord(source: string): ChordParse {
  let name: string | null = null;
  let frets: (number | null)[] | null = null;
  let fingers: (string | null)[] | null = null;
  let base: number | null = null;

  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const keyed = /^(name|frets|fingers|base)\s*:\s*(.*)$/i.exec(line);
    const key = keyed?.[1].toLowerCase();
    const value = keyed ? keyed[2] : line;
    if (key === 'name') name = value.trim() || null;
    else if (key === 'base') {
      if (!/^\d{1,2}$/.test(value.trim()) || Number(value) < 1 || Number(value) > MAX_FRET) {
        return { ok: false, error: `base must be a fret from 1 to ${MAX_FRET}` };
      }
      base = Number(value);
    } else if (key === 'fingers') {
      const parsed = parseFingers(value);
      if (typeof parsed === 'string') return { ok: false, error: parsed };
      fingers = parsed;
    } else if (key === 'frets' || (!key && !frets && /^[xX\d\s,]+$/.test(value))) {
      const parsed = parseFrets(value);
      if (typeof parsed === 'string') return { ok: false, error: parsed };
      frets = parsed;
    } else if (!key && !name) name = value;
    else return { ok: false, error: `don't know what "${line}" means: use name:, frets:, fingers: or base:` };
  }

  if (!frets) return { ok: false, error: 'a chord needs frets, e.g. frets: x32010' };
  const fretted = frets.filter((f): f is number => f !== null && f > 0);
  if (frets.every((f) => f === null)) return { ok: false, error: 'every string is muted' };
  if (fingers) {
    for (let i = 0; i < STRINGS; i++) {
      if (fingers[i] && !(frets[i] && frets[i]! > 0)) {
        return { ok: false, error: `the ${STRING_NAMES[i]} string has a finger but no fretted note` };
      }
    }
  }

  const low = fretted.length ? Math.min(...fretted) : 1;
  const high = fretted.length ? Math.max(...fretted) : 1;
  if (high - low + 1 > MAX_SPAN) return { ok: false, error: `the shape spans frets ${low}–${high}, wider than ${MAX_SPAN} frets` };
  const top = base ?? (high <= 4 ? 1 : low);
  if (fretted.some((f) => f < top)) return { ok: false, error: `base ${top} is above a fretted note` };
  const rows = Math.max(4, high - top + 1);
  if (rows > MAX_SPAN) return { ok: false, error: `base ${top} leaves fret ${high} off the box` };

  const strings = frets.map((fret, i) => ({ fret, finger: fingers?.[i] ?? null }));

  // A barre: one finger on the same fret across two or more strings.
  const barres: Chord['barres'] = [];
  const byFinger = new Map<string, number[]>();
  strings.forEach((s, i) => {
    if (s.finger && s.finger !== 'T' && s.fret) byFinger.set(`${s.finger}@${s.fret}`, [...(byFinger.get(`${s.finger}@${s.fret}`) ?? []), i]);
  });
  for (const [key, list] of byFinger) {
    if (list.length < 2) continue;
    const [finger, fret] = key.split('@');
    barres.push({ fret: Number(fret), finger, from: Math.min(...list), to: Math.max(...list) });
  }

  return { ok: true, chord: { name, strings, base: top, rows, barres } };
}

/** Every chord in a ```chord block; chords are separated by blank lines. */
export function parseChords(source: string): { ok: true; chords: Chord[] } | { ok: false; error: string } {
  const parts = source.split(/\n\s*\n/).filter((part) => part.trim());
  if (!parts.length) return { ok: false, error: 'the chord block is empty' };
  const chords: Chord[] = [];
  for (const [i, part] of parts.entries()) {
    const parsed = parseChord(part);
    if (!parsed.ok) return { ok: false, error: parts.length > 1 ? `chord ${i + 1}: ${parsed.error}` : parsed.error };
    chords.push(parsed.chord);
  }
  return { ok: true, chords };
}

/**
 * A chord block as one line of text, for previews and the question recap:
 * "(133211)", or "C (x32010), G (320003)" for named chords.
 */
export function chordText(source: string): string {
  const parsed = parseChords(source);
  if (!parsed.ok) return source.replace(/\s*\n\s*/g, ' ').trim();
  return parsed.chords
    .map((chord) => {
      const frets = chord.strings.map((s) => (s.fret === null ? 'x' : String(s.fret)));
      const compact = frets.every((f) => f.length === 1) ? frets.join('') : frets.join(' ');
      return chord.name ? `${chord.name} (${compact})` : `(${compact})`;
    })
    .join(', ');
}

/** What a screen reader says for a chord box. */
export function describeChord(chord: Chord): string {
  const parts = chord.strings.map((s, i) => {
    const string = `${STRING_NAMES[i]} string`;
    if (s.fret === null) return `${string} muted`;
    if (s.fret === 0) return `${string} open`;
    return `${string} fret ${s.fret}${s.finger ? `, ${s.finger === 'T' ? 'thumb' : `finger ${s.finger}`}` : ''}`;
  });
  return `${chord.name ? `${chord.name} chord` : 'Chord'} diagram: ${parts.join('; ')}.`;
}
