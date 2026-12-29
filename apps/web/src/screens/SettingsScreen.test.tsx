import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { repositories } from '../db';
import { SettingsScreen } from './SettingsScreen';

function renderSettings() {
  return render(
    <MemoryRouter>
      <SettingsScreen />
    </MemoryRouter>,
  );
}

beforeEach(async () => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  await repositories.preferences.update({
    bodyWeightUnit: 'kg',
    exerciseUnit: 'kg',
  });
});

describe('SettingsScreen', () => {
  it('shows auto and kg selected initially', async () => {
    renderSettings();

    const appearance = await screen.findByRole('group', {
      name: 'Apariencia',
    });
    expect(
      within(appearance).getByRole('button', { name: 'Auto' }),
    ).toHaveAttribute('aria-pressed', 'true');

    const bodyWeight = await screen.findByRole('group', {
      name: 'Unidad de peso corporal',
    });
    expect(
      within(bodyWeight).getByRole('button', { name: 'kg' }),
    ).toHaveAttribute('aria-pressed', 'true');

    const exercises = await screen.findByRole('group', {
      name: 'Unidad de ejercicios',
    });
    expect(
      within(exercises).getByRole('button', { name: 'kg' }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('applies the chosen theme', async () => {
    const user = userEvent.setup();
    renderSettings();

    const appearance = await screen.findByRole('group', {
      name: 'Apariencia',
    });
    await user.click(
      within(appearance).getByRole('button', { name: 'Oscura' }),
    );

    expect(
      within(appearance).getByRole('button', { name: 'Oscura' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('changes only the exercise unit', async () => {
    const user = userEvent.setup();
    renderSettings();

    const bodyWeight = await screen.findByRole('group', {
      name: 'Unidad de peso corporal',
    });
    const exercises = await screen.findByRole('group', {
      name: 'Unidad de ejercicios',
    });
    await user.click(within(exercises).getByRole('button', { name: 'lb' }));

    await waitFor(() =>
      expect(
        within(exercises).getByRole('button', { name: 'lb' }),
      ).toHaveAttribute('aria-pressed', 'true'),
    );
    expect(
      within(bodyWeight).getByRole('button', { name: 'kg' }),
    ).toHaveAttribute('aria-pressed', 'true');

    const saved = await repositories.preferences.get();
    expect(saved.exerciseUnit).toBe('lb');
    expect(saved.bodyWeightUnit).toBe('kg');
  });

  it('links back to today', async () => {
    renderSettings();

    const back = await screen.findByRole('link', { name: 'Volver a Hoy' });
    expect(back).toHaveAttribute('href', '/');
  });
});
