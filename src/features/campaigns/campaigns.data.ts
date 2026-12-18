import type { Campaign } from './campaign.types';

export const demoCampaigns: Campaign[] = [
  {
    id: 'camp-001',
    name: 'Temporada Dulce 2026',
    description: 'Campaña de exhibición de golosinas y chocolates en el mostrador principal.',
    periodLabel: 'Noviembre 2026 — Enero 2027',
    active: true,
  },
  {
    id: 'camp-000',
    name: 'Invierno en el kiosco 2026',
    description: 'Campaña finalizada.',
    periodLabel: 'Junio 2026 — Agosto 2026',
    active: false,
  },
];
