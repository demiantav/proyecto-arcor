export interface ComplianceSummary {
  totalPdvs: number;
  startedPdvs: number;
  completedPdvs: number;
  totalObjectives: number;
  approved: number;
  pending: number;
  rejected: number;
  notDone: number;
  complianceRate: number;
}
