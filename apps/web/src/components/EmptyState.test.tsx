import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('shows the title, the detail and the action', () => {
    render(
      <EmptyState
        title="Sin rutinas"
        detail="Crea tu primera rutina para empezar a entrenar."
        action={<Button>Crear rutina</Button>}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Sin rutinas' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Crea tu primera rutina para empezar a entrenar.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Crear rutina' }),
    ).toBeInTheDocument();
  });
});
