import { Link } from 'react-router-dom';
import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock3,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { ComplianceStatusPill } from '@/features/pdvs/components/ComplianceStatusPill';
import type { ComplianceStatus } from '@/features/pdvs/pdv.types';
import {
  getObjectivesForPdv,
  getPdvProgress,
  getPdvStatus,
} from '@/features/objectives/objectiveSelectors';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import { buildComplianceSummary } from '../compliance.selectors';
import styles from './CompliancePage.module.css';

interface StatusChartItem {
  key: ComplianceStatus;
  label: string;
  count: number;
  icon: LucideIcon;
  toneClass: string;
}

export function CompliancePage() {
  const { pdvs, objectives, activeCampaign } = useDemoData();
  const summary = buildComplianceSummary(pdvs, objectives, activeCampaign?.id ?? null);

  const chartItems: StatusChartItem[] = [
    {
      key: 'approved',
      label: 'Aprobados',
      count: summary.approved,
      icon: CircleCheck,
      toneClass: styles.approvedTone,
    },
    {
      key: 'pending',
      label: 'Pendientes',
      count: summary.pending,
      icon: Clock3,
      toneClass: styles.pendingTone,
    },
    {
      key: 'rejected',
      label: 'Rechazados',
      count: summary.rejected,
      icon: CircleX,
      toneClass: styles.rejectedTone,
    },
    {
      key: 'not-done',
      label: 'No realizados',
      count: summary.notDone,
      icon: CircleDashed,
      toneClass: styles.notDoneTone,
    },
  ];

  const barLabel = chartItems
    .map((item) => `${item.label}: ${item.count}`)
    .join(', ');

  return (
    <Screen fallbackTo="/inicio" wide>
      <PageIntro
        title="Cumplimiento"
        subtitle="Resumen de avance de tu ruta. Los objetivos incluyen la campaña activa."
      />

      <div className={styles.layout}>
        <section className={styles.summaryCard} aria-labelledby="summary-title">
          <div className={styles.summaryHeader}>
            <div>
              <h2 id="summary-title" className={styles.sectionTitle}>
                Estado de los objetivos
              </h2>
              <p className={styles.summaryText}>
                {summary.approved} de {summary.totalObjectives} objetivos aprobados.
              </p>
            </div>
            <p className={styles.rate}>
              <strong>{summary.complianceRate}%</strong>
              <span>aprobado</span>
            </p>
          </div>

          {summary.totalObjectives > 0 ? (
            <div
              className={styles.bar}
              role="img"
              aria-label={`Distribución de objetivos. ${barLabel}.`}
            >
              {chartItems.map((item) =>
                item.count > 0 ? (
                  <span
                    key={item.key}
                    className={`${styles.barSegment} ${item.toneClass}`}
                    style={{ width: `${(item.count / summary.totalObjectives) * 100}%` }}
                  />
                ) : null,
              )}
            </div>
          ) : (
            <p className={styles.emptyChart}>Todavía no hay objetivos para calcular.</p>
          )}

          <dl className={styles.legend}>
            {chartItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.key} className={styles.legendItem}>
                  <dt>
                    <Icon className={item.toneClass} size={17} aria-hidden="true" />
                    <span>{item.label}</span>
                  </dt>
                  <dd>{item.count}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section className={styles.pdvCard} aria-labelledby="pdv-summary-title">
          <div className={styles.pdvTitleRow}>
            <span className={styles.pdvIcon} aria-hidden="true">
              <Store size={20} />
            </span>
            <h2 id="pdv-summary-title" className={styles.sectionTitle}>
              Comercios de la ruta
            </h2>
          </div>

          <dl className={styles.pdvStats}>
            <div>
              <dt>Iniciados</dt>
              <dd>
                {summary.startedPdvs}
                <span>/{summary.totalPdvs}</span>
              </dd>
            </div>
            <div>
              <dt>Completos</dt>
              <dd>
                {summary.completedPdvs}
                <span>/{summary.totalPdvs}</span>
              </dd>
            </div>
          </dl>

          <p className={styles.pdvHelp}>
            Un comercio queda completo cuando todos sus objetivos habituales están aprobados.
          </p>
        </section>

        <section className={styles.breakdown} aria-labelledby="breakdown-title">
          <h2 id="breakdown-title" className={styles.sectionTitle}>
            Avance por comercio
          </h2>

          <div className={styles.pdvList}>
            {pdvs.map((pdv) => {
              const pdvObjectives = getObjectivesForPdv(objectives, pdv.id, null);
              const progress = getPdvProgress(pdvObjectives);
              const status = getPdvStatus(pdvObjectives);

              return (
                <Link key={pdv.id} to={`/objetivos/${pdv.id}`} className={styles.pdvRow}>
                  <div className={styles.pdvRowMain}>
                    <span className={styles.pdvRowName}>{pdv.name}</span>
                    <span className={styles.pdvRowMeta}>
                      {pdv.city} · {progress.completed}/{progress.total} realizados
                    </span>
                  </div>
                  <ComplianceStatusPill status={status} subject="pdv" onColor />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </Screen>
  );
}
