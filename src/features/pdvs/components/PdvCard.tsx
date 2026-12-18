import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cx } from '@/shared/lib/cx';
import type { ComplianceStatus, Pdv, PdvProgress } from '../pdv.types';
import { ComplianceStatusPill, type StatusSubject } from './ComplianceStatusPill';
import styles from './PdvCard.module.css';

export interface PdvCardProps {
  pdv: Pdv;
  to: string;
  status: ComplianceStatus;
  progress?: PdvProgress | null;
  statusSubject?: StatusSubject;
  starMode?: boolean;
}

export function PdvCard({
  pdv,
  to,
  status,
  progress = null,
  statusSubject = 'pdv',
  starMode = false,
}: PdvCardProps) {
  return (
    <Link to={to} className={cx(styles.card, styles[status])}>
      <div className={styles.header}>
        <span className={styles.number} aria-hidden="true">
          {pdv.number}
        </span>

        <div className={styles.info}>
          <h2 className={styles.name}>{pdv.name}</h2>
          <p className={styles.meta}>{pdv.address}</p>
          <p className={styles.meta}>{pdv.city}</p>
        </div>

        {starMode ? (
          <Star
            className={cx(styles.star, status === 'approved' && styles.starFilled)}
            size={24}
            aria-hidden="true"
          />
        ) : (
          <ChevronRight className={styles.chevron} size={22} aria-hidden="true" />
        )}
      </div>

      {progress ? (
        <div className={styles.progress}>
          <span>Realizados</span>
          <strong>
            {progress.completed}/{progress.total}
          </strong>
        </div>
      ) : null}

      <div className={styles.footer}>
        <ComplianceStatusPill status={status} subject={statusSubject} onColor />
      </div>
    </Link>
  );
}
