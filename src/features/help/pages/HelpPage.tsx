import { useState } from 'react';
import {
  ChevronDown,
  MessageCircle,
  MonitorPlay,
  RefreshCw,
  RotateCcw,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { Alert } from '@/shared/ui/Alert/Alert';
import { Button } from '@/shared/ui/Button/Button';
import { PageIntro } from '@/shared/ui/PageIntro/PageIntro';
import { Screen } from '@/shared/ui/Screen/Screen';
import { SurfaceCard } from '@/shared/ui/SurfaceCard/SurfaceCard';
import { demoFaqItems, demoHelpResources } from '../help.data';
import { useOnlineStatus } from '../useOnlineStatus';
import styles from './HelpPage.module.css';

const timeFormatter = new Intl.DateTimeFormat('es-AR', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

export function HelpPage() {
  const { isOnline, lastCheckedAt, checkConnection } = useOnlineStatus();
  const { resetDemoData } = useDemoData();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  function handleReset() {
    resetDemoData();
    setConfirmingReset(false);
    setResetDone(true);
  }

  return (
    <Screen fallbackTo="/inicio">
      <PageIntro title="Ayuda" subtitle="¿Cómo podemos ayudarte?" />

      <div className={styles.sections}>
        <SurfaceCard tone="light" className={styles.connectionCard}>
          <div className={styles.connectionHeader}>
            <span className={isOnline ? styles.onlineIcon : styles.offlineIcon} aria-hidden="true">
              {isOnline ? <Wifi size={22} /> : <WifiOff size={22} />}
            </span>
            <div>
              <h2 className={styles.lightTitle}>Conexión</h2>
              <p className={styles.connectionStatus} role="status">
                {isOnline ? 'Estás conectado a internet.' : 'No hay conexión a internet.'}
              </p>
            </div>
          </div>

          <p className={styles.connectionDetail}>
            Última verificación: {timeFormatter.format(lastCheckedAt)}.{' '}
            {isOnline
              ? 'La demo funciona con datos locales, aunque la conexión se corte.'
              : 'La demo sigue funcionando con los datos guardados en este dispositivo.'}
          </p>

          <Button
            variant="secondary"
            onClick={checkConnection}
            icon={<RefreshCw size={17} />}
          >
            Verificar señal
          </Button>
        </SurfaceCard>

        <section className={styles.faqSection} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.heading}>
            Preguntas frecuentes
          </h2>
          <div className={styles.faqList}>
            {demoFaqItems.map((item) => (
              <details key={item.id} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  <span>{item.question}</span>
                  <ChevronDown className={styles.faqChevron} size={19} aria-hidden="true" />
                </summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="resources-title">
          <h2 id="resources-title" className={styles.heading}>
            Recursos de demostración
          </h2>
          <div className={styles.resourceList}>
            {demoHelpResources.map((resource) => (
              <SurfaceCard key={resource.id} className={styles.resourceCard}>
                <div className={styles.resourceTop}>
                  <span className={styles.resourceIcon} aria-hidden="true">
                    {resource.kind === 'tutorial' ? (
                      <MonitorPlay size={20} />
                    ) : (
                      <MessageCircle size={20} />
                    )}
                  </span>
                  <span className={styles.demoPill}>Demo</span>
                </div>
                <h3 className={styles.resourceTitle}>{resource.title}</h3>
                <p className={styles.resourceDescription}>{resource.description}</p>
              </SurfaceCard>
            ))}
          </div>
        </section>

        <SurfaceCard tone="light" className={styles.resetCard}>
          <h2 className={styles.lightTitle}>Datos de la demo</h2>
          <p className={styles.resetText}>
            Restablecer borra los cambios guardados en este navegador y vuelve a las evidencias de
            ejemplo. La sesión se mantiene.
          </p>

          {resetDone ? (
            <Alert tone="success">
              Listo. Los datos de la demo volvieron al estado inicial.
            </Alert>
          ) : null}

          {confirmingReset ? (
            <div className={styles.confirmBox} role="group" aria-label="Confirmar restablecimiento">
              <p className={styles.confirmText}>¿Confirmás que querés borrar tus cambios?</p>
              <div className={styles.confirmActions}>
                <Button variant="danger" onClick={handleReset} icon={<RotateCcw size={17} />}>
                  Sí, restablecer
                </Button>
                <Button variant="secondary" onClick={() => setConfirmingReset(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="secondary"
              onClick={() => {
                setConfirmingReset(true);
                setResetDone(false);
              }}
              icon={<RotateCcw size={17} />}
            >
              Restablecer datos de la demo
            </Button>
          )}
        </SurfaceCard>
      </div>
    </Screen>
  );
}
