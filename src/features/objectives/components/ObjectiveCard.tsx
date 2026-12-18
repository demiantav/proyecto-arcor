import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cx } from '@/shared/lib/cx';
import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import { ComplianceStatusPill } from '@/features/pdvs/components/ComplianceStatusPill';
import type { Objective } from '../objective.types';
import styles from './ObjectiveCard.module.css';

export interface ObjectiveCardProps {
  objective: Objective;
  to: string;
}

function actionLabel(status: ComplianceStatus): string {
  if (status === 'not-done') {
    return 'Cargar evidencia';
  }
  if (status === 'rejected') {
    return 'Reintentar carga';
  }
  return 'Ver evidencia';
}

export function ObjectiveCard({ objective, to }: ObjectiveCardProps) {
  return (
    <Link to={to} className={cx(styles.card, styles[objective.status])}>
      <div className={styles.top}>
        <span className={styles.order}>Objetivo {objective.order}</span>
        <ComplianceStatusPill status={objective.status} subject="objective" onColor />
      </div>

      <h2 className={styles.title}>{objective.title}</h2>
      <p className={styles.description}>{objective.description}</p>

      {objective.status === 'rejected' && objective.rejectionReason ? (
        <p className={styles.reason}>
          <strong>Motivo de rechazo:</strong> {objective.rejectionReason}
        </p>
      ) : null}

      <div className={styles.footer}>
        <span>{actionLabel(objective.status)}</span>
        <ChevronRight size={20} aria-hidden="true" />
      </div>
    </Link>
  );
}
