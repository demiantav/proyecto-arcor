import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import type { Evidence } from '@/features/visits/evidence.types';

export interface Objective {
  id: string;
  pdvId: string;
  campaignId: string | null;
  order: number;
  title: string;
  description: string;
  status: ComplianceStatus;
  rejectionReason: string | null;
  evidence: Evidence | null;
}
