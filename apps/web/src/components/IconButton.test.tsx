import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('is found by its role and label', () => {
    render(<IconButton icon="add" label="Crear rutina" />);

    expect(
      screen.getByRole('button', { name: 'Crear rutina' }),
    ).toBeInTheDocument();
  });

  it('renders type="button" when no type is given', () => {
    render(<IconButton icon="add" label="Crear rutina" />);

    expect(
      screen.getByRole('button', { name: 'Crear rutina' }),
    ).toHaveAttribute('type', 'button');
  });
});
