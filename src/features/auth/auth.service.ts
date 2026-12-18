import type { AuthSession, LoginCredentials, User } from './auth.types';

const SESSION_KEY = 'ruta-arcor:session:v1';

export const DEMO_CREDENTIALS: LoginCredentials = {
  username: 'lucia.fernandez',
  password: 'ruta2026',
};

export const DEMO_USER: User = {
  id: 'user-001',
  name: 'Lucía Fernández',
  role: 'Merchandiser',
  routeName: 'Ruta Norte',
  initials: 'LF',
};

function isStoredSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null || !('user' in value)) {
    return false;
  }

  const user = (value as { user: unknown }).user;
  if (typeof user !== 'object' || user === null) {
    return false;
  }

  const candidate = user as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.role === 'string' &&
    typeof candidate.routeName === 'string' &&
    typeof candidate.initials === 'string'
  );
}

export function getStoredSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    return isStoredSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession): void {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // La sesión sigue activa en memoria aunque el navegador no permita persistirla.
  }
}

export function clearStoredSession(): void {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // No hay nada más que limpiar si el almacenamiento no está disponible.
  }
}

export function loginWithDemo(credentials: LoginCredentials): AuthSession {
  const username = credentials.username.trim();
  const password = credentials.password;

  if (!username || !password) {
    throw new Error('Ingresá tu usuario y contraseña.');
  }

  if (username !== DEMO_CREDENTIALS.username || password !== DEMO_CREDENTIALS.password) {
    throw new Error('El usuario o la contraseña no coinciden con el acceso de demostración.');
  }

  return { user: DEMO_USER };
}
