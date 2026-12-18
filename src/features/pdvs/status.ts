import type { StatusTone } from '@/shared/ui/StatusPill/StatusPill';
import type { ComplianceStatus } from './pdv.types';

export interface StatusPresentation {
  label: string;
  tone: StatusTone;
}

export const OBJECTIVE_STATUS: Record<ComplianceStatus, StatusPresentation> = {
  'not-done': { label: 'No realizado', tone: 'neutral' },
  pending: { label: 'Pendiente', tone: 'warning' },
  approved: { label: 'Aprobado', tone: 'success' },
  rejected: { label: 'Rechazado', tone: 'danger' },
};

export const PDV_STATUS: Record<ComplianceStatus, StatusPresentation> = {
  'not-done': { label: 'Sin iniciar', tone: 'neutral' },
  pending: { label: 'En curso', tone: 'warning' },
  approved: { label: 'Cumplido', tone: 'success' },
  rejected: { label: 'Con rechazos', tone: 'danger' },
};

export const STAR_STATUS: Record<ComplianceStatus, StatusPresentation> = {
  'not-done': { label: 'Sin foto', tone: 'neutral' },
  pending: { label: 'En revisión', tone: 'warning' },
  approved: { label: 'Foto aprobada', tone: 'success' },
  rejected: { label: 'Foto rechazada', tone: 'danger' },
};
