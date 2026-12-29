import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { repositories } from '../db';
import { ExercisesScreen } from './ExercisesScreen';

function renderExercises() {
  return render(
    <MemoryRouter>
      <ExercisesScreen />
    </MemoryRouter>,
  );
}

describe('ExercisesScreen', () => {
  it('opens with all the preloaded exercises', async () => {
    renderExercises();

    const items = await screen.findAllByRole('listitem');
    expect(items).toHaveLength(42);
  });

  it('filters by a name without the accent', async () => {
    const user = userEvent.setup();
    renderExercises();
    await screen.findAllByRole('listitem');

    await user.type(
      screen.getByRole('searchbox', { name: 'Buscar ejercicio' }),
      'jalon',
    );

    const items = await screen.findAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent('Jalón al pecho');
    expect(items[0]).toHaveTextContent('Espalda · Polea');
  });

  it('filters by muscle group', async () => {
    const user = userEvent.setup();
    renderExercises();
    await screen.findAllByRole('listitem');

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Músculo' }),
      'Espalda',
    );
    expect(await screen.findAllByRole('listitem')).toHaveLength(7);
  });

  it('filters by muscle group and equipment', async () => {
    const user = userEvent.setup();
    renderExercises();
    await screen.findAllByRole('listitem');

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Músculo' }),
      'Espalda',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Equipo' }),
      'Barra',
    );
    const items = await screen.findAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items.map((item) => item.textContent)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('Peso muerto'),
        expect.stringContaining('Remo con barra'),
      ]),
    );
  });

  it('clears search and filters', async () => {
    const user = userEvent.setup();
    renderExercises();
    await screen.findAllByRole('listitem');

    await user.type(
      screen.getByRole('searchbox', { name: 'Buscar ejercicio' }),
      'zzz',
    );
    expect(screen.getByText('Sin resultados')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Quitar filtros' }));

    await waitFor(() =>
      expect(screen.getAllByRole('listitem')).toHaveLength(42),
    );
    expect(
      screen.getByRole('searchbox', { name: 'Buscar ejercicio' }),
    ).toHaveValue('');
  });

  it('shows the last weight of a finished workout', async () => {
    const exercises = await repositories.exercises.list();
    const row = exercises.find(
      (exercise) => exercise.name === 'Remo con barra',
    );
    if (row === undefined) {
      throw new Error('Remo con barra is not preloaded');
    }
    const workout = await repositories.workouts.create({
      startedAt: '2026-01-01T09:00:00.000Z',
      finishedAt: '2026-01-01T09:30:00.000Z',
    });
    await repositories.workoutSets.create({
      workoutId: workout.id,
      exerciseId: row.id,
      position: 0,
      type: 'work',
      weight: 50,
      unit: 'kg',
      reps: 10,
      completedAt: '2026-01-01T09:05:00.000Z',
    });

    renderExercises();

    const items = await screen.findAllByRole('listitem');
    const withWeight = items.filter((item) =>
      item.textContent?.includes('50 kg'),
    );
    expect(withWeight).toHaveLength(1);
    expect(withWeight[0]).toHaveTextContent('Remo con barra');

    await repositories.workouts.remove(workout.id);
  });
});
