import { ClipboardList, Megaphone } from 'lucide-react';
import type { Pdv } from '@/features/pdvs/pdv.types';
import { ComplianceStatusPill } from '@/features/pdvs/components/ComplianceStatusPill';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import type { Objective } from '../objective.types';
import { getPdvProgress, getPdvStatus } from '../objectiveSelectors';
import { ObjectiveCard } from './ObjectiveCard';
import styles from './ObjectiveListContent.module.css';

export interface ObjectiveListContentProps {
  pdv: Pdv;
  objectives: Objective[];
  campaignName: string | null;
  backTo: string;
  basePath: string;
}

export function ObjectiveListContent({
  pdv,
  objectives,
  campaignName,
  backTo,
  basePath,
}: ObjectiveListContentProps) {
  const progress = getPdvProgress(objectives);
  const status = getPdvStatus(objectives);

  return (
    <Screen fallbackTo={backTo}>
      <PageIntro title={pdv.name} subtitle={`${pdv.address} · ${pdv.city}`} />

      {campaignName ? (
        <p className={styles.campaign}>
          <Megaphone size={16} aria-hidden="true" />
          <span>{campaignName}</span>
        </p>
      ) : null}

      {objectives.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size={24} />}
          title="No hay objetivos en esta sección"
          message="Este comercio no tiene objetivos asignados para la sección que estás visitando."
          action={
            <ButtonLink to={backTo} variant="secondary">
              Volver a la lista
            </ButtonLink>
          }
        />
      ) : (
        <>
          <div className={styles.summary}>
            <div className={styles.progress}>
              <span>Realizados</span>
              <strong>
                {progress.completed}/{progress.total}
              </strong>
            </div>
            <ComplianceStatusPill status={status} subject="pdv" />
          </div>

          <div className={styles.list}>
            {objectives.map((objective) => (
              <ObjectiveCard
                key={objective.id}
                objective={objective}
                to={`${basePath}/${pdv.id}/${objective.id}`}
              />
            ))}
          </div>
        </>
      )}
    </Screen>
  );
}
