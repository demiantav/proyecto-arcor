import { ClipboardList } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useDemoData } from '@/app/DemoDataContext';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import { ObjectiveListContent } from '../components/ObjectiveListContent';
import { getObjectivesForPdv } from '../objectiveSelectors';

export function ObjectiveListPage() {
  const { pdvId } = useParams();
  const { pdvs, objectives } = useDemoData();
  const pdv = pdvs.find((item) => item.id === pdvId);

  if (!pdv) {
    return (
      <Screen fallbackTo="/objetivos">
        <PageIntro title="Comercio no encontrado" />
        <EmptyState
          icon={<ClipboardList size={24} />}
          title="No pudimos encontrar este comercio"
          message="Puede que el enlace esté incompleto o que el comercio ya no esté en tu ruta."
          action={
            <ButtonLink to="/objetivos" variant="secondary">
              Ver mis comercios
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  return (
    <ObjectiveListContent
      pdv={pdv}
      objectives={getObjectivesForPdv(objectives, pdv.id, null)}
      campaignName={null}
      backTo="/objetivos"
      basePath="/objetivos"
    />
  );
}
