import { Megaphone } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDemoData } from '@/app/DemoDataContext';
import { ObjectiveListContent } from '@/features/objectives/components/ObjectiveListContent';
import { getObjectivesForPdv } from '@/features/objectives/objectiveSelectors';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';

export function CampaignObjectiveListPage() {
  const { pdvId } = useParams();
  const { pdvs, objectives, activeCampaign } = useDemoData();

  if (!activeCampaign) {
    return (
      <Screen fallbackTo="/campanas">
        <PageIntro title="Campañas" />
        <EmptyState
          icon={<Megaphone size={24} />}
          title="No hay una campaña activa"
          message="Cuando se active una campaña, vas a poder consultar sus objetivos por comercio."
          action={
            <ButtonLink to="/inicio" variant="secondary">
              Volver al inicio
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  const pdv = pdvs.find((item) => item.id === pdvId);

  if (!pdv) {
    return (
      <Screen fallbackTo="/campanas">
        <PageIntro title="Comercio no encontrado" />
        <EmptyState
          icon={<Megaphone size={24} />}
          title="No pudimos encontrar este comercio"
          message="Puede que el enlace esté incompleto o que el comercio no participe de la campaña activa."
          action={
            <ButtonLink to="/campanas" variant="secondary">
              Ver comercios de la campaña
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  return (
    <ObjectiveListContent
      pdv={pdv}
      objectives={getObjectivesForPdv(objectives, pdv.id, activeCampaign.id)}
      campaignName={activeCampaign.name}
      backTo="/campanas"
      basePath="/campanas"
    />
  );
}
