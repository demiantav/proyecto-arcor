import { Megaphone } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDemoData } from '@/app/DemoDataContext';
import { EvidenceScreen } from '@/features/visits/components/EvidenceScreen';
import type { ValidatedEvidence } from '@/features/visits/evidence.types';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';

export function CampaignEvidencePage() {
  const { pdvId, objectiveId } = useParams();
  const { pdvs, objectives, activeCampaign, submitEvidence } = useDemoData();

  const pdv = pdvs.find((item) => item.id === pdvId);
  const objective = objectives.find(
    (item) =>
      item.id === objectiveId &&
      item.pdvId === pdvId &&
      activeCampaign !== null &&
      item.campaignId === activeCampaign.id,
  );

  if (!activeCampaign || !pdv || !objective) {
    return (
      <Screen fallbackTo={pdv ? `/campanas/${pdv.id}` : '/campanas'}>
        <PageIntro title="Objetivo de campaña no encontrado" />
        <EmptyState
          icon={<Megaphone size={24} />}
          title="No pudimos encontrar este objetivo"
          message="Puede que la campaña ya no esté activa o que el enlace esté incompleto."
          action={
            <ButtonLink to={pdv ? `/campanas/${pdv.id}` : '/campanas'} variant="secondary">
              Volver a la campaña
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  const handleSubmit = (values: ValidatedEvidence) =>
    submitEvidence({
      scope: 'campaign',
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
      title={`Objetivo de campaña ${objective.order}`}
      subtitle={objective.title}
      description={objective.description}
      status={objective.status}
      rejectionReason={objective.rejectionReason}
      evidence={objective.evidence}
      scope="campaign"
      backTo={`/campanas/${pdv.id}`}
      cancelTo={`/campanas/${pdv.id}`}
      submitLabel={objective.status === 'rejected' ? 'Enviar nueva evidencia' : 'Enviar evidencia'}
      successMessage="Evidencia de campaña enviada. El objetivo quedó pendiente de validación."
      onSubmit={handleSubmit}
    />
  );
}
