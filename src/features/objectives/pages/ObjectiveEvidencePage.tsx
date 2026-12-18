import { ClipboardList } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDemoData } from '@/app/DemoDataContext';
import { EvidenceScreen } from '@/features/visits/components/EvidenceScreen';
import type { ValidatedEvidence } from '@/features/visits/evidence.types';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';

export function ObjectiveEvidencePage() {
  const { pdvId, objectiveId } = useParams();
  const { pdvs, objectives, submitEvidence } = useDemoData();

  const pdv = pdvs.find((item) => item.id === pdvId);
  const objective = objectives.find(
    (item) =>
      item.id === objectiveId &&
      item.pdvId === pdvId &&
      item.campaignId === null,
  );

  if (!pdv || !objective) {
    return (
      <Screen fallbackTo={pdv ? `/objetivos/${pdv.id}` : '/objetivos'}>
        <PageIntro title="Objetivo no encontrado" />
        <EmptyState
          icon={<ClipboardList size={24} />}
          title="No pudimos encontrar este objetivo"
          message="Puede que el enlace esté incompleto o que el objetivo ya no esté asignado a este comercio."
          action={
            <ButtonLink to={pdv ? `/objetivos/${pdv.id}` : '/objetivos'} variant="secondary">
              Volver a los objetivos
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  const handleSubmit = (values: ValidatedEvidence) =>
    submitEvidence({
      scope: 'objective',
      pdvId: pdv.id,
      targetId: objective.id,
      detail: values.detail,
      note: values.note,
      photoDataUrl: values.photoDataUrl,
      submittedAt: new Date().toISOString(),
    });

  return (
    <EvidenceScreen
      pdv={pdv}
      title={`Objetivo ${objective.order}`}
      subtitle={objective.title}
      description={objective.description}
      status={objective.status}
      rejectionReason={objective.rejectionReason}
      evidence={objective.evidence}
      scope="objective"
      backTo={`/objetivos/${pdv.id}`}
      cancelTo={`/objetivos/${pdv.id}`}
      submitLabel={objective.status === 'rejected' ? 'Enviar nueva evidencia' : 'Enviar evidencia'}
      successMessage="Evidencia enviada. El objetivo quedó pendiente de validación."
      onSubmit={handleSubmit}
    />
  );
}
