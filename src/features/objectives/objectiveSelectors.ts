import type { ComplianceStatus, PdvProgress } from '@/features/pdvs/pdv.types';
import type { Objective } from './objective.types';

export function getObjectivesForPdv(
  objectives: Objective[],
  pdvId: string,
  campaignId: string | null,
): Objective[] {
  return objectives
    .filter((objective) => objective.pdvId === pdvId && objective.campaignId === campaignId)
    .sort((first, second) => first.order - second.order);
}

export function getPdvProgress(objectives: Objective[]): PdvProgress {
  return {
    completed: objectives.filter((objective) => objective.status !== 'not-done').length,
    total: objectives.length,
  };
}

export function getPdvStatus(objectives: Objective[]): ComplianceStatus {
  if (objectives.length === 0) {
    return 'not-done';
  }

  if (objectives.some((objective) => objective.status === 'rejected')) {
    return 'rejected';
  }

  if (objectives.some((objective) => objective.status === 'pending')) {
    return 'pending';
  }

  if (objectives.every((objective) => objective.status === 'approved')) {
    return 'approved';
  }

  if (objectives.some((objective) => objective.status === 'approved')) {
    return 'pending';
  }

  return 'not-done';
}
