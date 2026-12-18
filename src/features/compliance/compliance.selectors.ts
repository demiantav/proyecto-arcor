import type { Pdv } from '@/features/pdvs/pdv.types';
import type { Objective } from '@/features/objectives/objective.types';
import { getPdvStatus, getObjectivesForPdv } from '@/features/objectives/objectiveSelectors';
import type { ComplianceSummary } from './compliance.types';

export function buildComplianceSummary(
  pdvs: Pdv[],
  objectives: Objective[],
  activeCampaignId: string | null,
): ComplianceSummary {
  const relevantObjectives = objectives.filter(
    (objective) => objective.campaignId === null || objective.campaignId === activeCampaignId,
  );

  const approved = relevantObjectives.filter((objective) => objective.status === 'approved').length;
  const pending = relevantObjectives.filter((objective) => objective.status === 'pending').length;
  const rejected = relevantObjectives.filter((objective) => objective.status === 'rejected').length;
  const notDone = relevantObjectives.filter((objective) => objective.status === 'not-done').length;

  const startedPdvs = pdvs.filter((pdv) => {
    const pdvObjectives = getObjectivesForPdv(objectives, pdv.id, null);
    return getPdvStatus(pdvObjectives) !== 'not-done';
  }).length;

  const completedPdvs = pdvs.filter((pdv) => {
    const pdvObjectives = getObjectivesForPdv(objectives, pdv.id, null);
    return pdvObjectives.length > 0 && getPdvStatus(pdvObjectives) === 'approved';
  }).length;

  return {
    totalPdvs: pdvs.length,
    startedPdvs,
    completedPdvs,
    totalObjectives: relevantObjectives.length,
    approved,
    pending,
    rejected,
    notDone,
    complianceRate:
      relevantObjectives.length === 0
        ? 0
        : Math.round((approved / relevantObjectives.length) * 100),
  };
}
