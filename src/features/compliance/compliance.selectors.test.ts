import { describe, expect, it } from 'vitest';
import { demoCampaigns } from '@/features/campaigns/campaigns.data';
import { demoObjectives } from '@/features/objectives/objectives.data';
import { demoPdvs } from '@/features/pdvs/pdvs.data';
import { buildComplianceSummary } from './compliance.selectors';

describe('buildComplianceSummary', () => {
  it('calcula los totales de la demo incluyendo la campaña activa', () => {
    const activeCampaign = demoCampaigns.find((campaign) => campaign.active) ?? null;
    const summary = buildComplianceSummary(
      demoPdvs,
      demoObjectives,
      activeCampaign?.id ?? null,
    );

    expect(summary).toEqual({
      totalPdvs: 5,
      startedPdvs: 4,
      completedPdvs: 1,
      totalObjectives: 24,
      approved: 11,
      pending: 3,
      rejected: 3,
      notDone: 7,
      complianceRate: 46,
    });
  });

  it('no cuenta objetivos de una campaña inactiva', () => {
    const summary = buildComplianceSummary(demoPdvs, demoObjectives, null);

    expect(summary.totalObjectives).toBe(18);
    expect(summary.approved).toBe(8);
  });
});
