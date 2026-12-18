import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Alert } from '@/shared/ui/Alert/Alert';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import { Button } from '@/shared/ui/Button/Button';
import { TextField } from '@/shared/ui/TextField/TextField';
import { useAuth } from '../AuthContext';
import { DEMO_CREDENTIALS } from '../auth.service';
import styles from '../auth.module.css';

interface LoginLocationState {
  from?: string;
}

function getRedirectTarget(state: unknown): string {
  const from = (state as LoginLocationState | null)?.from;
  if (from && from.startsWith('/') && !from.startsWith('/ingresar')) {
    return from;
  }
  return '/inicio';
}

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/inicio" replace />;
  }

  function fillDemoCredentials() {
    setUsername(DEMO_CREDENTIALS.username);
    setPassword(DEMO_CREDENTIALS.password);
    setUsernameError(null);
    setPasswordError(null);
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextUsernameError = username.trim() ? null : 'Ingresá tu usuario.';
    const nextPasswordError = password ? null : 'Ingresá tu contraseña.';

    setUsernameError(nextUsernameError);
    setPasswordError(nextPasswordError);

    if (nextUsernameError || nextPasswordError) {
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ username, password });
      navigate(getRedirectTarget(location.state), { replace: true });
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'No pudimos iniciar la sesión. Intentá nuevamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={`${styles.page} page-enter`}>
      <section className={styles.card} aria-labelledby="login-title">
        <div className={styles.brandBlock}>
          <AppLogo className={styles.logo} />
          <h1 id="login-title" className={styles.title}>
            Bienvenido
          </h1>
          <p className={styles.subtitle}>Ingresá para recorrer tu ruta de hoy.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <TextField
            id="usuario"
            label="Usuario"
            value={username}
            onChange={(value) => {
              setUsername(value);
              setUsernameError(null);
              setFormError(null);
            }}
            placeholder="lucia.fernandez"
            autoComplete="username"
            error={usernameError}
            required
          />

          <TextField
            id="password"
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(value) => {
              setPassword(value);
              setPasswordError(null);
              setFormError(null);
            }}
            placeholder="Tu contraseña"
            autoComplete="current-password"
            error={passwordError}
            required
            trailingAction={{
              label: showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña',
              icon: showPassword ? <EyeOff size={18} /> : <Eye size={18} />,
              onClick: () => setShowPassword((current) => !current),
            }}
          />

          {formError ? <Alert tone="error">{formError}</Alert> : null}

          <Button type="submit" fullWidth loading={isSubmitting} icon={<LogIn size={18} />}>
            {isSubmitting ? 'Ingresando…' : 'Ingresar'}
          </Button>

          <Link to="/recuperar-contrasena" className={styles.textLink}>
            ¿Olvidaste tu contraseña?
          </Link>
        </form>

        <div className={styles.demoBox}>
          <p className={styles.demoTitle}>Acceso de demostración</p>
          <p className={styles.demoText}>
            Usuario: <strong>{DEMO_CREDENTIALS.username}</strong> · Contraseña:{' '}
            <strong>{DEMO_CREDENTIALS.password}</strong>
          </p>
          <button type="button" className={styles.demoFill} onClick={fillDemoCredentials}>
            Completar datos demo
          </button>
        </div>
      </section>

      <p className={styles.footnote}>Demo con datos ficticios · Sin backend real</p>
    </div>
  );
}
