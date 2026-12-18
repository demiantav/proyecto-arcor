import { useAuth } from '@/features/auth/AuthContext';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import { ButtonLink } from '@/shared/ui/Button/Button';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const { user } = useAuth();

  return (
    <div className={`${styles.page} page-enter`}>
      <section className={styles.card} aria-labelledby="not-found-title">
        <AppLogo className={styles.logo} />
        <p className={styles.code}>Error 404</p>
        <h1 id="not-found-title" className={styles.title}>
          No encontramos esta página
        </h1>
        <p className={styles.text}>
          El enlace puede estar incompleto o la sección puede haberse movido.
        </p>
        <ButtonLink to={user ? '/inicio' : '/ingresar'} fullWidth>
          {user ? 'Volver al inicio' : 'Ir al ingreso'}
        </ButtonLink>
      </section>
    </div>
  );
}
