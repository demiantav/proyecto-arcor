import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../AuthContext';
import { LoginPage } from './LoginPage';

function renderLogin() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/ingresar']}>
        <Routes>
          <Route path="/ingresar" element={<LoginPage />} />
          <Route path="/inicio" element={<h1>Inicio listo</h1>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('muestra errores al enviar vacío y permite ingresar con el acceso demo', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(screen.getByText('Ingresá tu usuario.')).toBeInTheDocument();
    expect(screen.getByText('Ingresá tu contraseña.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Completar datos demo' }));
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(await screen.findByRole('heading', { name: 'Inicio listo' })).toBeInTheDocument();
  });

  it('muestra el error de credenciales incorrectas', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/Usuario/), 'persona.demo');
    await user.type(screen.getByLabelText(/Contraseña/), 'incorrecta');
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(
      await screen.findByText(/no coinciden con el acceso de demostración/i),
    ).toBeInTheDocument();
  });
});
