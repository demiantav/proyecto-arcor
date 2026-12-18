import { Star } from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { PdvCard } from '@/features/pdvs/components/PdvCard';
import { EmptyState } from '@/shared/ui/EmptyState/EmptyState';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import styles from './StarPhotoPdvListPage.module.css';

export function StarPhotoPdvListPage() {
  const { pdvs, starPhotos } = useDemoData();

  return (
    <Screen fallbackTo="/inicio">
      <PageIntro
        title="Foto Estrella"
        subtitle="Elegí un comercio para postular su mejor exhibición o revisar la evidencia que ya enviaste."
      />

      <p className={styles.info}>
        <Star size={18} aria-hidden="true" />
        <span>La Foto Estrella destaca la exhibición mejor lograda de cada comercio.</span>
      </p>

      {pdvs.length === 0 ? (
        <EmptyState
          icon={<Star size={24} />}
          title="No tenés comercios para postular"
          message="Cuando tengas una ruta asignada, tus comercios van a aparecer acá."
        />
      ) : (
        <div className={styles.list}>
          {pdvs.map((pdv) => {
            const starPhoto = starPhotos.find((item) => item.pdvId === pdv.id);
            return (
              <PdvCard
                key={pdv.id}
                pdv={pdv}
                to={`/foto-estrella/${pdv.id}`}
                status={starPhoto?.status ?? 'not-done'}
                statusSubject="star"
                starMode
              />
            );
          })}
        </div>
      )}
    </Screen>
  );
}
