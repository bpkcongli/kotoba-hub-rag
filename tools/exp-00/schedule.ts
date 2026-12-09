import { hash } from '@eval02/package';
import { modes, useCases, complexities, type ReviewCase } from '@eval02/sampling';

export interface ScheduledParent {
  readonly caseId: string;
  readonly mode: (typeof modes)[number];
  readonly repetition: number;
  readonly operations: ReviewCase['operations'];
}

// Pure schedule construction; main fixtures exercise 1,800 parents without authorizing a main run.
export function balanceSchedule(
  cases: readonly ReviewCase[],
  phase: 'pilot' | 'main',
  seed: string,
): readonly ScheduledParent[] {
  const perCell = phase === 'pilot' ? 2 : 10;
  const repetitions = phase === 'pilot' ? 1 : 5;

  if (
    !seed.trim() ||
    cases.length !== 12 * perCell ||
    new Set(cases.map((c) => c.caseId)).size !== cases.length
  ) {
    throw new Error('Kuota/identitas jadwal invalid');
  }

  for (const item of cases) {
    const required =
      item.useCase === 'ONBOARDING'
        ? ['normalize', 'recommend']
        : item.useCase === 'PRACTICE_GENERATION'
          ? ['generate']
          : ['evaluate'];

    if (
      !item.caseId.trim() ||
      item.split !== phase ||
      !useCases.includes(item.useCase) ||
      !complexities.includes(item.complexity) ||
      JSON.stringify(item.operations) !== JSON.stringify(required)
    ) {
      throw new Error('Scope/required operations jadwal invalid');
    }
  }

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      if (
        cases.filter((c) => c.useCase === useCase && c.complexity === complexity).length !== perCell
      ) {
        throw new Error('Kuota strata jadwal invalid');
      }
    }
  }

  const ordered = [...cases].sort((a, b) =>
    hash(JSON.stringify([seed, a.caseId])).localeCompare(hash(JSON.stringify([seed, b.caseId]))),
  );
  const permutations = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ];
  const result: ScheduledParent[] = [];

  for (let repetition = 1; repetition <= repetitions; repetition++) {
    for (const [index, item] of ordered.entries()) {
      for (const position of permutations[(index + repetition - 1) % 6] ?? []) {
        const mode = modes[position];

        if (!mode) {
          throw new Error('Mode jadwal hilang');
        }

        result.push({ caseId: item.caseId, mode, repetition, operations: item.operations });
      }
    }
  }

  return result;
}
