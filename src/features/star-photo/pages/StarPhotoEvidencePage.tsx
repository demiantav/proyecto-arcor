import { Star } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDemoData } from '@/app/DemoDataContext';
import { EvidenceScreen } from '@/features/visits/components/EvidenceScreen';
import type { ValidatedEvidence } from '@/features/visits/evidence.types';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';

const STAR_DESCRIPTION =
  'Registrá la mejor exhibición del comercio para postularla como Foto Estrella. La evidencia será revisada antes de obtener el reconocimiento.';

export function StarPhotoEvidencePage() {
  const { pdvId } = useParams();
  const { pdvs, starPhotos, submitEvidence } = useDemoData();

  const pdv = pdvs.find((item) => item.id === pdvId);
  const starPhoto = starPhotos.find((item) => item.pdvId === pdvId);

  if (!pdv || !starPhoto) {
    return (
      <Screen fallbackTo="/foto-estrella">
        <PageIntro title="Comercio no encontrado" />
        <EmptyState
          icon={<Star size={24} />}
          title="No pudimos encontrar este comercio"
          message="Puede que el enlace esté incompleto o que el comercio ya no esté en tu ruta."
          action={
            <ButtonLink to="/foto-estrella" variant="secondary">
              Ver comercios
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  const handleSubmit = (values: ValidatedEvidence) =>
    submitEvidence({
      scope: 'star-photo',
      pdvId: pdv.id,
      targetId: null,
      detail: values.detail,
      note: values.note,
      photoDataUrl: values.photoDataUrl,
      submittedAt: new Date().toISOString(),
    });

  return (
    <EvidenceScreen
      pdv={pdv}
      title="Foto Estrella"
      subtitle="Mejor exhibición"
      description={STAR_DESCRIPTION}
      status={starPhoto.status}
      rejectionReason={starPhoto.rejectionReason}
      evidence={starPhoto.evidence}
      scope="star-photo"
      backTo="/foto-estrella"
      cancelTo="/foto-estrella"
      submitLabel={starPhoto.status === 'rejected' ? 'Enviar nueva foto' : 'Enviar Foto Estrella'}
      successMessage="Foto Estrella enviada. La evidencia quedó pendiente de validación."
      onSubmit={handleSubmit}
    />
  );
}
