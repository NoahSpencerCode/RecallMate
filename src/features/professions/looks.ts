import type { IconName } from '@/components/Icon';
import { personalLook, type CategoryLook } from '@/features/packs/categories';

import type { CardKind } from './api';

/** A profession's colours and icon come from the database, so a new profession needs no code. */
export function professionLook(profession?: { icon: string; accent: string; gradient: string[] } | null): CategoryLook {
  if (!profession) return personalLook;
  const [from = profession.accent, to = profession.accent] = profession.gradient;
  return { color: profession.accent, gradient: [from, to], icon: profession.icon as IconName };
}

/** The small tag on a profession card's face. */
export const KIND_LABELS: Record<CardKind, string> = {
  definition: 'Definition',
  concept: 'Concept',
  theorem: 'Theorem',
  'proof-idea': 'Proof idea',
  example: 'Example',
  counterexample: 'Counterexample',
  problem: 'Worked problem',
  formula: 'Formula',
  code: 'Code',
  numbers: 'Numbers to know',
  'trade-off': 'Trade-off',
  landmark: 'Landmark',
  misconception: 'Common trap',
  technique: 'Technique',
};

export function kindLabel(kind: string): string {
  return KIND_LABELS[kind as CardKind] ?? 'Card';
}

type GoalFields = { goal?: string | null; goal_note?: string | null } | null | undefined;

/** A profession's finish line, printed at the end of its bar: "PhD", or "Pro" for a craft like guitar. */
export function professionGoal(profession: GoalFields): string {
  return profession?.goal?.trim() || 'PhD';
}

const PHD_NOTE =
  'By the last card you’ll know what a PhD candidate who has passed the field’s qualifying exams knows, and ' +
  'you’ll be able to read current research. A PhD also requires original research, which no set of cards can give you.';

/** The honest note under About on what reaching the goal means, or null when a profession has none. */
export function goalNote(profession: GoalFields): { title: string; text: string } | null {
  const goal = professionGoal(profession);
  const own = profession?.goal_note?.trim();
  if (own) return { title: `What “${goal}” means here.`, text: own };
  return goal === 'PhD' ? { title: 'What “PhD level” means here.', text: PHD_NOTE } : null;
}
