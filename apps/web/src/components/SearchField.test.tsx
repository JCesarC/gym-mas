import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchField } from './SearchField';

describe('SearchField', () => {
  it('calls onChange with the typed text', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <SearchField label="Buscar ejercicios" value="" onChange={onChange} />,
    );

    await user.type(
      screen.getByRole('searchbox', { name: 'Buscar ejercicios' }),
      'r',
    );

    expect(onChange).toHaveBeenCalledWith('r');
  });
});
