import { describe, expect, it } from 'vitest';
import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import type { Objective } from './objective.types';
import { getObjectivesForPdv, getPdvProgress, getPdvStatus } from './objectiveSelectors';

function objective(id: string, status: ComplianceStatus, campaignId: string | null = null): Objective {
  return {
    id,
    pdvId: 'pdv-001',
    campaignId,
    order: 1,
    title: `Objetivo ${id}`,
    description: 'Descripción de prueba',
    status,
    rejectionReason: null,
    evidence: null,
  };
}

describe('objectiveSelectors', () => {
  it('filtra por comercio y campaña, y ordena por order', () => {
    const objectives: Objective[] = [
      { ...objective('tres', 'not-done'), order: 3 },
      { ...objective('uno', 'approved'), order: 1 },
      { ...objective('campana', 'pending', 'camp-001'), order: 1 },
      { ...objective('otro-pdv', 'approved'), pdvId: 'pdv-002', order: 2 },
    ];

    const result = getObjectivesForPdv(objectives, 'pdv-001', null);
    expect(result.map((item) => item.id)).toEqual(['uno', 'tres']);
  });

  it('cuenta como realizados los objetivos con evidencia, incluso rechazados', () => {
    const progress = getPdvProgress([
      objective('a', 'not-done'),
      objective('b', 'pending'),
      objective('c', 'approved'),
      objective('d', 'rejected'),
    ]);

    expect(progress).toEqual({ completed: 3, total: 4 });
  });

  it('prioriza el rechazo sobre cualquier otro estado del comercio', () => {
    expect(getPdvStatus([objective('a', 'approved'), objective('b', 'rejected')])).toBe('rejected');
  });

  it('marca en curso si hay pendientes o una mezcla de aprobados y no realizados', () => {
    expect(getPdvStatus([objective('a', 'approved'), objective('b', 'pending')])).toBe('pending');
    expect(getPdvStatus([objective('a', 'approved'), objective('b', 'not-done')])).toBe('pending');
  });

  it('marca cumplido si todos están aprobados y sin iniciar si no hay evidencia', () => {
    expect(getPdvStatus([objective('a', 'approved'), objective('b', 'approved')])).toBe('approved');
    expect(getPdvStatus([objective('a', 'not-done')])).toBe('not-done');
    expect(getPdvStatus([])).toBe('not-done');
  });
});
