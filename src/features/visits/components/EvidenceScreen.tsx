import { useState } from 'react';
import type { ComplianceStatus, Pdv } from '@/features/pdvs/pdv.types';
import { ComplianceStatusPill } from '@/features/pdvs/components/ComplianceStatusPill';
import { Alert } from '@/shared/ui/Alert/Alert';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import { SurfaceCard } from '@/shared/ui/SurfaceCard/SurfaceCard';
import { EvidenceForm } from './EvidenceForm';
import { EvidenceReadOnly } from './EvidenceReadOnly';
import type {
  Evidence,
  EvidenceScope,
  SaveEvidenceResult,
  ValidatedEvidence,
} from '../evidence.types';
import styles from './EvidenceScreen.module.css';

export interface EvidenceScreenProps {
  pdv: Pdv;
  title: string;
  subtitle: string;
  description: string;
  status: ComplianceStatus;
  rejectionReason: string | null;
  evidence: Evidence | null;
  scope: EvidenceScope;
  backTo: string;
  cancelTo: string;
  submitLabel: string;
  successMessage: string;
  onSubmit: (values: ValidatedEvidence) => SaveEvidenceResult;
}

export function EvidenceScreen({
  pdv,
  title,
  subtitle,
  description,
  status,
  rejectionReason,
  evidence,
  scope,
  backTo,
  cancelTo,
  submitLabel,
  successMessage,
  onSubmit,
}: EvidenceScreenProps) {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const isReadOnly = status === 'pending' || status === 'approved';
  const showEvidence = evidence !== null;
  const showRetakeForm = status === 'rejected' || status === 'not-done';
  const subject = scope === 'star-photo' ? 'star' : 'objective';

  function handleSubmit(values: ValidatedEvidence): SaveEvidenceResult {
    const result = onSubmit(values);
    if (result.ok) {
      setSavedMessage(successMessage);
    }
    return result;
  }

  return (
    <Screen fallbackTo={backTo}>
      <PageIntro title={title} subtitle={`${pdv.name} · ${pdv.address}`} />

      {savedMessage ? (
        <div className={styles.notice}>
          <Alert tone="success">{savedMessage}</Alert>
        </div>
      ) : null}

      <section className={styles.challenge} aria-labelledby="challenge-title">
        <div className={styles.challengeTop}>
          <h2 id="challenge-title" className={styles.challengeTitle}>
            {subtitle}
          </h2>
          <ComplianceStatusPill status={status} subject={subject} />
        </div>
        <p className={styles.challengeDescription}>{description}</p>
      </section>

      {showEvidence && evidence ? (
        <SurfaceCard tone="light">
          <EvidenceReadOnly
            evidence={evidence}
            status={status}
            rejectionReason={rejectionReason}
          />
        </SurfaceCard>
      ) : null}

      {showRetakeForm ? (
        <>
          <div className={styles.formHeading}>
            <h2 className={styles.formTitle}>
              {status === 'rejected' ? 'Cargar nueva evidencia' : 'Nueva evidencia'}
            </h2>
            <p className={styles.formHelp}>
              {status === 'rejected'
                ? 'Cuando envíes la nueva foto, el objetivo vuelve a quedar pendiente de validación.'
                : 'Completá el detalle y agregá una foto para enviar la evidencia.'}
            </p>
          </div>
          <SurfaceCard tone="light">
            <EvidenceForm cancelTo={cancelTo} submitLabel={submitLabel} onSubmit={handleSubmit} />
          </SurfaceCard>
        </>
      ) : null}

      {isReadOnly && !showEvidence ? (
        <SurfaceCard tone="light">
          <p className={styles.fallbackText}>
            No encontramos la evidencia asociada a este estado. Restablecé los datos de la demo
            desde Ayuda o volvé a intentarlo.
          </p>
        </SurfaceCard>
      ) : null}
    </Screen>
  );
}
