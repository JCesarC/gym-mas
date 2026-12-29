import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmDialog } from './ConfirmDialog';

describe('ConfirmDialog', () => {
  it('shows its children inside the dialog', () => {
    render(
      <ConfirmDialog
        title="¿Borrar el ejercicio?"
        confirmLabel="Borrar"
        cancelLabel="Cancelar"
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      >
        <p>Detalle de prueba</p>
      </ConfirmDialog>,
    );

    expect(
      screen.getByRole('dialog', { name: '¿Borrar el ejercicio?' }),
    ).toContainElement(screen.getByText('Detalle de prueba'));
  });

  it('calls only onCancel once when cancel is clicked', async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();
    render(
      <ConfirmDialog
        title="¿Borrar el ejercicio?"
        confirmLabel="Borrar"
        cancelLabel="Cancelar"
        onConfirm={onConfirm}
        onCancel={onCancel}
      >
        <p>Detalle de prueba</p>
      </ConfirmDialog>,
    );

    await user.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('calls only onConfirm once when confirm is clicked', async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();
    render(
      <ConfirmDialog
        title="¿Borrar el ejercicio?"
        confirmLabel="Borrar"
        cancelLabel="Cancelar"
        onConfirm={onConfirm}
        onCancel={onCancel}
      >
        <p>Detalle de prueba</p>
      </ConfirmDialog>,
    );

    await user.click(screen.getByRole('button', { name: 'Borrar' }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).not.toHaveBeenCalled();
  });
});
