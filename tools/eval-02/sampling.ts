import { createHash, createHmac } from 'node:crypto';
import { unique, type Mode, type Operation } from '@eval/metric';

export const modes = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const;
export const useCases = ['PRACTICE_GENERATION', 'ANSWER_EVALUATION', 'ONBOARDING'] as const;
export const complexities = ['SIMPLE', 'COMPLEX', 'AMBIGUOUS', 'EXTREME'] as const;

export interface ReviewCase {
  readonly caseId: string;
  readonly split: 'pilot' | 'main';
  readonly useCase: (typeof useCases)[number];
  readonly complexity: (typeof complexities)[number];
  readonly operations: readonly Operation[];
}

export interface SelectedUnit {
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly useCase: ReviewCase['useCase'];
  readonly complexity: ReviewCase['complexity'];
  readonly operations: readonly Operation[];
}

function rank(seed: string, key: string): string {
  return createHash('sha256')
    .update(JSON.stringify([seed, key]))
    .digest('hex');
}

export function selectReview(
  cases: readonly ReviewCase[],
  split: 'pilot' | 'main',
  seed: string,
): readonly SelectedUnit[] {
  const perCell = split === 'main' ? 10 : 2;
  unique(
    cases.map((row) => row.caseId),
    'Review case',
  );

  if (
    !seed.trim() ||
    cases.length !== 12 * perCell ||
    cases.some((row) => {
      const required =
        row.useCase === 'ONBOARDING'
          ? ['normalize', 'recommend']
          : row.useCase === 'PRACTICE_GENERATION'
            ? ['generate']
            : ['evaluate'];

      return (
        !row.caseId.trim() ||
        row.split !== split ||
        !useCases.includes(row.useCase) ||
        !complexities.includes(row.complexity) ||
        JSON.stringify(row.operations) !== JSON.stringify(required)
      );
    })
  ) {
    throw new Error('Review memerlukan split, kuota dan required children yang tepat');
  }

  const units: SelectedUnit[] = [];

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      const cell = cases.filter((row) => row.useCase === useCase && row.complexity === complexity);

      if (cell.length !== perCell) {
        throw new Error('Kuota review per use case/complexity tidak lengkap');
      }

      cell.sort((a, b) => {
        const left = rank(seed, a.caseId);
        const right = rank(seed, b.caseId);

        return left < right ? -1 : left > right ? 1 : a.caseId.localeCompare(b.caseId);
      });

      for (const [index, row] of cell.entries()) {
        for (const mode of modes) {
          units.push({
            caseId: row.caseId,
            useCase: row.useCase,
            complexity: row.complexity,
            operations: row.operations,
            mode,
            repetition: split === 'main' ? (index % 5) + 1 : 1,
          });
        }
      }
    }
  }

  return units;
}

// Keep this mapping private. Public seeds must not generate reversible reviewer identities.
export function blindReview(units: readonly SelectedUnit[], secret: string) {
  if (secret.length < 32) {
    throw new Error('Blinding memerlukan secret privat minimal 32 karakter');
  }

  const key = (unit: SelectedUnit): string =>
    JSON.stringify([unit.caseId, unit.mode, unit.repetition]);
  unique(units.map(key), 'Selected unit');

  const rows = units.map((unit) => ({
    reviewId: createHmac('sha256', secret).update(key(unit)).digest('hex'),
    ...unit,
  }));

  return rows.sort((a, b) => (a.reviewId < b.reviewId ? -1 : a.reviewId > b.reviewId ? 1 : 0));
}
