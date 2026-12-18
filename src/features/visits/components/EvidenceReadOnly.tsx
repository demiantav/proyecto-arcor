import { LockKeyhole } from 'lucide-react';
import { Alert } from '@/shared/ui/Alert/Alert';
import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import { formatSubmittedAt } from '../formatDate';
import type { Evidence } from '../evidence.types';
import styles from './EvidenceReadOnly.module.css';

export interface EvidenceReadOnlyProps {
  evidence: Evidence;
  status: ComplianceStatus;
  rejectionReason: string | null;
}

function readOnlyMessage(status: ComplianceStatus): string | null {
  if (status === 'pending') {
    return 'La evidencia está pendiente de validación. No se puede modificar.';
  }
  if (status === 'approved') {
    return 'La evidencia fue aprobada y no se puede modificar.';
  }
  return null;
}

export function EvidenceReadOnly({ evidence, status, rejectionReason }: EvidenceReadOnlyProps) {
  const message = readOnlyMessage(status);

  return (
    <div className={styles.evidence}>
      <img
        src={evidence.photoDataUrl}
        alt={`Evidencia cargada: ${evidence.detail}`}
        className={styles.photo}
        loading="lazy"
      />

      <dl className={styles.metaList}>
        <div className={styles.metaRow}>
          <dt>Detalle</dt>
          <dd>{evidence.detail}</dd>
        </div>
        <div className={styles.metaRow}>
          <dt>Observación</dt>
          <dd>{evidence.note || 'Sin observaciones.'}</dd>
        </div>
        <div className={styles.metaRow}>
          <dt>Enviada</dt>
          <dd>{formatSubmittedAt(evidence.submittedAt)}</dd>
        </div>
      </dl>

      {status === 'rejected' && rejectionReason ? (
        <Alert tone="error">
          <strong>Motivo de rechazo:</strong> {rejectionReason}
        </Alert>
      ) : null}

      {message ? (
        <p className={styles.readOnlyNote}>
          <LockKeyhole size={15} aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : null}
    </div>
  );
}
