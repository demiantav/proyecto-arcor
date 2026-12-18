import mostradorUrl from '@/assets/demo/evidencia-mostrador.svg';
import gondolaUrl from '@/assets/demo/evidencia-gondola.svg';
import type { StarPhoto } from './starPhoto.types';

export const demoStarPhotos: StarPhoto[] = [
  {
    pdvId: 'pdv-001',
    status: 'approved',
    rejectionReason: null,
    evidence: {
      photoDataUrl: gondolaUrl,
      detail: 'Góndola temática de temporada',
      note: 'Excelente visibilidad desde el ingreso.',
      submittedAt: '2026-12-15T11:30:00.000Z',
    },
  },
  {
    pdvId: 'pdv-002',
    status: 'pending',
    rejectionReason: null,
    evidence: {
      photoDataUrl: mostradorUrl,
      detail: 'Mostrador decorado con productos de temporada',
      note: 'Pendiente de validación.',
      submittedAt: '2026-12-14T10:20:00.000Z',
    },
  },
  {
    pdvId: 'pdv-003',
    status: 'rejected',
    rejectionReason: 'La foto estaba fuera de foco y no permitía ver la exhibición completa.',
    evidence: {
      photoDataUrl: mostradorUrl,
      detail: 'Exhibición junto al mostrador de heladería',
      note: 'La imagen se tomó desde el otro extremo del salón.',
      submittedAt: '2026-12-13T17:10:00.000Z',
    },
  },
  {
    pdvId: 'pdv-004',
    status: 'not-done',
    rejectionReason: null,
    evidence: null,
  },
  {
    pdvId: 'pdv-005',
    status: 'not-done',
    rejectionReason: null,
    evidence: null,
  },
];
