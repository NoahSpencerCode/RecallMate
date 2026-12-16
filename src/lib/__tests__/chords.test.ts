import { describe, expect, it } from '@jest/globals';

import { chordText, describeChord, parseChord, parseChords, type Chord } from '../chords';
import { plainText } from '../rich';

function chord(source: string): Chord {
  const parsed = parseChord(source);
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.chord;
}

describe('parseChord', () => {
  it('reads compact frets, low E first', () => {
    const c = chord('x32010');
    expect(c.strings.map((s) => s.fret)).toEqual([null, 3, 2, 0, 1, 0]);
    expect(c.base).toBe(1);
    expect(c.rows).toBe(4);
    expect(c.name).toBeNull();
  });

  it('reads keyed lines with fingers and a name', () => {
    const c = chord('name: C\nfrets: x 3 2 0 1 0\nfingers: - 3 2 - 1 -');
    expect(c.name).toBe('C');
    expect(c.strings.map((s) => s.finger)).toEqual([null, '3', '2', null, '1', null]);
    expect(c.barres).toEqual([]);
  });

  it('takes a bare first line as the name', () => {
    expect(chord('G\n320003').name).toBe('G');
  });

  it('finds a full barre from one finger on one fret', () => {
    const c = chord('name: F\nfrets: 1 3 3 2 1 1\nfingers: 1 3 4 2 1 1');
    expect(c.barres).toEqual([{ fret: 1, finger: '1', from: 0, to: 5 }]);
  });

  it('starts the box at the lowest note above the 4th fret', () => {
    const c = chord('frets: x 5 7 7 7 5\nfingers: - 1 3 3 3 1');
    expect(c.base).toBe(5);
    expect(c.rows).toBe(4);
    expect(c.barres).toEqual([
      { fret: 5, finger: '1', from: 1, to: 5 },
      { fret: 7, finger: '3', from: 2, to: 4 },
    ]);
  });

  it('reads two-digit frets separated by spaces', () => {
    const c = chord('frets: 8 10 10 9 8 8');
    expect(c.strings.map((s) => s.fret)).toEqual([8, 10, 10, 9, 8, 8]);
    expect(c.base).toBe(8);
  });

  it('honours an explicit base', () => {
    expect(chord('frets: x x 0 2 3 2\nbase: 1').base).toBe(1);
  });

  it.each([
    ['', 'a chord needs frets'],
    ['x3201', 'isn’t a fret|6 entries|7'],
    ['frets: x 3 2 0 1 0 0', 'needs 6 entries'],
    ['frets: x 3 2 0 1 q', '"q" isn\'t a fret'],
    ['frets: x x x x x x', 'every string is muted'],
    ['frets: 1 8 0 0 0 0', 'wider than 5 frets'],
    ['frets: x 3 2 0 1 0\nfingers: - 3 2 1 1 -', 'has a finger but no fretted note'],
    ['frets: x 5 7 7 7 5\nbase: 6', 'above a fretted note'],
    ['C\nG\nx32010', 'don\'t know what "G" means'],
  ])('rejects %j', (source, error) => {
    const parsed = parseChord(source);
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toMatch(new RegExp(error));
  });
});

describe('parseChords', () => {
  it('splits a progression on blank lines', () => {
    const parsed = parseChords('C\nx32010\n\nG\n320003\n\nAm\nx02210');
    expect(parsed.ok && parsed.chords.map((c) => c.name)).toEqual(['C', 'G', 'Am']);
  });

  it('says which chord is wrong', () => {
    const parsed = parseChords('C\nx32010\n\nG\n3200');
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toMatch(/^chord 2:/);
  });
});

describe('chordText', () => {
  it('shows frets in one line, with names when given', () => {
    expect(chordText('frets: 1 3 3 2 1 1\nfingers: 1 3 4 2 1 1')).toBe('(133211)');
    expect(chordText('C\nx32010\n\nG\n320003')).toBe('C (x32010), G (320003)');
    expect(chordText('frets: 8 10 10 9 8 8')).toBe('(8 10 10 9 8 8)');
  });
  it('falls back to the raw text when a chord does not parse', () => {
    expect(chordText('frets: 1 2\nfingers: 1')).toBe('frets: 1 2 fingers: 1');
  });
  it('is what plain text shows for a chord block', () => {
    expect(plainText('Name this chord:\n\n```chord\nx32010\n```')).toBe('Name this chord:\n\n(x32010)');
  });
});

describe('describeChord', () => {
  it('reads every string for screen readers', () => {
    expect(describeChord(chord('name: Am\nfrets: x 0 2 2 1 0\nfingers: - - 2 3 1 -'))).toBe(
      'Am chord diagram: 6th (low E) string muted; 5th (A) string open; 4th (D) string fret 2, finger 2; ' +
        '3rd (G) string fret 2, finger 3; 2nd (B) string fret 1, finger 1; 1st (high E) string open.',
    );
  });
});
