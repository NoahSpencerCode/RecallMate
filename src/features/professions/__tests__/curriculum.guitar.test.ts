/// <reference types="node" />
/**
 * Validates the guitar profession in content/professions/guitar.
 *
 *   npx jest curriculum.guitar
 *   MODULE=<module-slug> npx jest curriculum.guitar     # just one module
 */
import { describe, expect, it } from '@jest/globals';

import { crossProblems, listProfessions, loadProfession, moduleProblems, structureProblems } from './curriculumChecks';

// Skipped until the profession's folder exists; from then on it must be valid.
const present = listProfessions().includes('guitar');
const loaded = loadProfession('guitar');
const only = (process.env.MODULE ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const modules = [...loaded.files.keys()].filter((m) => !only.length || only.includes(m)).sort();

(present ? describe : describe.skip)('guitar', () => {
  it('has a valid profession and curriculum', () => {
    expect(structureProblems(loaded)).toEqual([]);
  });

  if (modules.length) {
    it.each(modules)('module %s', (module) => {
      expect(moduleProblems(loaded, module)).toEqual([]);
    });
  }

  if (!only.length) {
    it('has no clashes across modules', () => {
      expect(crossProblems(loaded)).toEqual([]);
    });
  }
});
