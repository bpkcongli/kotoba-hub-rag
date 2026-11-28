export interface RubricEvidenceRef {
  readonly guidanceId: string;
  readonly guidanceRevision: number;
  readonly guidanceContentSha256: string;
  readonly policyId: string;
  readonly policyRevision: number;
  readonly policyContentSha256: string;
}

export interface Evidence {
  readonly rubric?: RubricEvidenceRef;

  readonly chunkId: string;

  readonly sourceId: string;

  readonly text: string;

  readonly score: number;

  readonly scoreType: string;
}

export interface RetrievalFilter {
  readonly language?: 'EN' | 'ID';

  readonly contentType?: 'RUBRIC' | 'EVALUATION_CONTEXT';

  readonly policyRef?: {
    readonly id: string;
    readonly revision: number;
    readonly contentSha256: string;
  };

  readonly published: true;

  readonly corpusVersion: string;

  readonly targetLevel: 'JLPT_N5' | 'JLPT_N4';

  readonly skillCodes: readonly string[];
}
