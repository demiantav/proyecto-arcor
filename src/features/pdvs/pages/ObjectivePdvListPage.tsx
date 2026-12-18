import { Store } from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { getObjectivesForPdv, getPdvProgress, getPdvStatus } from '@/features/objectives/objectiveSelectors';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import { PdvCard } from '../components/PdvCard';
import styles from './PdvListPage.module.css';

export function ObjectivePdvListPage() {
  const { pdvs, objectives } = useDemoData();

  return (
    <Screen fallbackTo="/inicio">
      <PageIntro
        title="Objetivos"
        subtitle="Elegí un comercio para revisar sus objetivos y cargar la evidencia de cada exhibición."
      />

      {pdvs.length === 0 ? (
        <EmptyState
          icon={<Store size={24} />}
          title="No tenés comercios asignados"
          message="Cuando tengas una ruta asignada, tus puntos de venta van a aparecer acá."
          action={
            <ButtonLink to="/inicio" variant="secondary">
              Volver al inicio
            </ButtonLink>
          }
        />
      ) : (
        <div className={styles.list}>
          {pdvs.map((pdv) => {
            const pdvObjectives = getObjectivesForPdv(objectives, pdv.id, null);
            return (
              <PdvCard
                key={pdv.id}
                pdv={pdv}
                to={`/objetivos/${pdv.id}`}
                status={getPdvStatus(pdvObjectives)}
                progress={getPdvProgress(pdvObjectives)}
              />
            );
          })}
        </div>
      )}
    </Screen>
  );
}
