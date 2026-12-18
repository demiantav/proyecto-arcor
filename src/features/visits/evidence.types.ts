export type EvidenceScope = 'objective' | 'campaign' | 'star-photo';

export interface EvidenceDraft {
  detail: string;
  note: string;
  photoDataUrl: string | null;
}

export interface ValidatedEvidence {
  detail: string;
  note: string;
  photoDataUrl: string;
}

export interface Evidence {
  detail: string;
  note: string;
  photoDataUrl: string;
  submittedAt: string;
}

export interface EvidenceSubmission extends Evidence {
  scope: EvidenceScope;
  pdvId: string;
  targetId: string | null;
}

export interface SaveEvidenceResult {
  ok: boolean;
  message: string | null;
}
