import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { Alert } from '@/shared/ui/Alert/Alert';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import { Button, ButtonLink } from '@/shared/ui/Button/Button';
import { TextField } from '@/shared/ui/TextField/TextField';
import styles from '../auth.module.css';

function isValidEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setEmailError('Ingresá tu correo electrónico.');
      return;
    }

    if (!isValidEmail(email)) {
      setEmailError('Ingresá un correo válido, por ejemplo nombre@ejemplo.com.');
      return;
    }

    setEmailError(null);
    setSubmitted(true);
  }

  return (
    <div className={`${styles.page} page-enter`}>
      <section className={styles.card} aria-labelledby="forgot-title">
        <div className={styles.brandBlock}>
          <AppLogo className={styles.logo} />
          <h1 id="forgot-title" className={styles.title}>
            Restablecer contraseña
          </h1>
          <p className={styles.subtitle}>
            Ingresá el correo asociado a tu cuenta y te enviaremos instrucciones.
          </p>
        </div>

        {submitted ? (
          <div className={styles.form}>
            <Alert tone="success">
              <strong>Listo.</strong> En una aplicación real recibirías un correo con los pasos
              para restablecer tu contraseña. Esta demo no envía mensajes.
            </Alert>
            <ButtonLink to="/ingresar" fullWidth icon={<ArrowLeft size={18} />}>
              Volver al ingreso
            </ButtonLink>
            <Button variant="ghost" fullWidth onClick={() => setSubmitted(false)}>
              Probar con otro correo
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <TextField
              id="email-restablecer"
              label="Correo electrónico"
              type="email"
              value={email}
              onChange={(value) => {
                setEmail(value);
                setEmailError(null);
              }}
              placeholder="nombre@ejemplo.com"
              autoComplete="email"
              helpText="En esta demo el correo no se envía ni se guarda."
              error={emailError}
              required
            />

            <Button type="submit" fullWidth icon={<Send size={18} />}>
              Enviar instrucciones
            </Button>

            <Link to="/ingresar" className={styles.textLink}>
              Volver al ingreso
            </Link>
          </form>
        )}
      </section>

      <p className={styles.footnote}>Demo con datos ficticios · Sin backend real</p>
    </div>
  );
}
