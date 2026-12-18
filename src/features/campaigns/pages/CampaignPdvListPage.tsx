import { Megaphone } from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { PdvCard } from '@/features/pdvs/components/PdvCard';
import {
  getObjectivesForPdv,
  getPdvProgress,
  getPdvStatus,
} from '@/features/objectives/objectiveSelectors';
import { ButtonLink } from '@/shared/ui/Button/Button';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import styles from './CampaignPdvListPage.module.css';

export function CampaignPdvListPage() {
  const { pdvs, objectives, activeCampaign } = useDemoData();

  if (!activeCampaign) {
    return (
      <Screen fallbackTo="/inicio">
        <PageIntro title="Campañas" />
        <EmptyState
          icon={<Megaphone size={24} />}
          title="No hay una campaña activa"
          message="Cuando se active una campaña, vas a ver acá los comercios y objetivos para relevar."
          action={
            <ButtonLink to="/inicio" variant="secondary">
              Volver al inicio
            </ButtonLink>
          }
        />
      </Screen>
    );
  }

  const campaignPdvs = pdvs.filter(
    (pdv) => getObjectivesForPdv(objectives, pdv.id, activeCampaign.id).length > 0,
  );

  return (
    <Screen fallbackTo="/inicio">
      <PageIntro
        title="Campañas"
        subtitle="Comercios incluidos en la campaña activa y el avance de sus objetivos."
      />

      <section className={styles.campaignCard} aria-labelledby="campaign-name">
        <div className={styles.campaignHeader}>
          <span className={styles.campaignIcon} aria-hidden="true">
            <Megaphone size={20} />
          </span>
          <div>
            <h2 id="campaign-name" className={styles.campaignName}>
              {activeCampaign.name}
            </h2>
            <p className={styles.campaignPeriod}>{activeCampaign.periodLabel}</p>
          </div>
        </div>
        <p className={styles.campaignDescription}>{activeCampaign.description}</p>
      </section>

      {campaignPdvs.length === 0 ? (
        <EmptyState
          icon={<Megaphone size={24} />}
          title="La campaña todavía no tiene comercios"
          message="Cuando se asignen comercios a esta campaña, van a aparecer en esta lista."
        />
      ) : (
        <div className={styles.list}>
          {campaignPdvs.map((pdv) => {
            const pdvObjectives = getObjectivesForPdv(objectives, pdv.id, activeCampaign.id);
            return (
              <PdvCard
                key={pdv.id}
                pdv={pdv}
                to={`/campanas/${pdv.id}`}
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
