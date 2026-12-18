import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearStoredSession,
  DEMO_CREDENTIALS,
  DEMO_USER,
  getStoredSession,
  loginWithDemo,
  saveSession,
} from './auth.service';

describe('auth.service', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('inicia sesión con las credenciales de demostración', () => {
    const session = loginWithDemo(DEMO_CREDENTIALS);
    expect(session.user).toEqual(DEMO_USER);
  });

  it('rechaza credenciales incorrectas y campos vacíos', () => {
    expect(() => loginWithDemo({ username: 'otra', password: 'clave' })).toThrow(
      /no coinciden/i,
    );
    expect(() => loginWithDemo({ username: '', password: '' })).toThrow(/Ingresá/);
  });

  it('guarda, recupera y limpia la sesión', () => {
    const session = loginWithDemo(DEMO_CREDENTIALS);
    saveSession(session);
    expect(getStoredSession()).toEqual(session);

    clearStoredSession();
    expect(getStoredSession()).toBeNull();
  });

  it('ignora datos corruptos en el almacenamiento', () => {
    window.localStorage.setItem('ruta-arcor:session:v1', '{datos-invalidos');
    expect(getStoredSession()).toBeNull();
  });
});
