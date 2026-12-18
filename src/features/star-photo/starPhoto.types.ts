import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import type { Evidence } from '@/features/visits/evidence.types';

export interface StarPhoto {
  pdvId: string;
  status: ComplianceStatus;
  rejectionReason: string | null;
  evidence: Evidence | null;
}
