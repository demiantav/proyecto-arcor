import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { EvidenceForm } from './EvidenceForm';

vi.mock('../imageResize', () => ({
  compressImageFile: vi.fn().mockResolvedValue('data:image/jpeg;base64,AAAA'),
}));

describe('EvidenceForm', () => {
  it('valida detalle y foto antes de enviar', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockReturnValue({ ok: true, message: null });

    render(
      <MemoryRouter>
        <EvidenceForm cancelTo="/objetivos" onSubmit={onSubmit} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Enviar evidencia' }));

    expect(screen.getByText(/Contá en pocas palabras/)).toBeInTheDocument();
    expect(screen.getByText(/Agregá una foto para enviar/)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('envía detalle, observación y foto comprimida', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockReturnValue({ ok: true, message: null });
    const { container } = render(
      <MemoryRouter>
        <EvidenceForm cancelTo="/objetivos" onSubmit={onSubmit} />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/Detalle/), 'Exhibición completa');
    await user.type(screen.getByLabelText(/Observación/), 'Precios visibles');

    const fileInputs = container.querySelectorAll('input[type="file"]');
    expect(fileInputs.length).toBe(2);
    await user.upload(
      fileInputs[1] as HTMLInputElement,
      new File(['foto'], 'gondola.jpg', { type: 'image/jpeg' }),
    );

    expect(await screen.findByAltText(/Vista previa de la evidencia/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Enviar evidencia' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        detail: 'Exhibición completa',
        note: 'Precios visibles',
        photoDataUrl: 'data:image/jpeg;base64,AAAA',
      });
    });
  });
});
