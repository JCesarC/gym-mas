import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { repositories } from '../db';

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

async function savedExercise(name: string) {
  const exercises = await repositories.exercises.list();
  return exercises.find((exercise) => exercise.name === name);
}

describe('ExerciseForms', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens the new exercise screen from the list', async () => {
    const user = userEvent.setup();
    renderApp('/exercises');
    await screen.findAllByRole('listitem');

    await user.click(screen.getByRole('link', { name: 'Agregar ejercicio' }));

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Agregar ejercicio',
      }),
    ).toBeInTheDocument();
  });

  it('creates an exercise with the trimmed name', async () => {
    const user = userEvent.setup();
    renderApp('/exercises/new');
    await screen.findByRole('heading', {
      level: 1,
      name: 'Agregar ejercicio',
    });

    await user.type(
      screen.getByRole('textbox', { name: 'Nombre' }),
      '  Remo de prueba  ',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Músculo' }),
      'Espalda',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Equipo' }),
      'Máquina',
    );
    await user.click(
      within(
        screen.getByRole('group', { name: 'Cómo se cuenta el peso' }),
      ).getByRole('button', { name: 'Por lado' }),
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Unidad' }),
      'lb',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar ejercicio' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ejercicios' }),
    ).toBeInTheDocument();
    const saved = await savedExercise('Remo de prueba');
    expect(saved).toMatchObject({
      name: 'Remo de prueba',
      kind: 'strength',
      muscleGroup: 'back',
      equipment: 'machine',
      loadMode: 'per_side',
      unit: 'lb',
    });
    if (saved !== undefined) {
      await repositories.exercises.remove(saved.id);
    }
  });

  it('does not save a name of only spaces', async () => {
    const user = userEvent.setup();
    renderApp('/exercises/new');
    await screen.findByRole('heading', {
      level: 1,
      name: 'Agregar ejercicio',
    });

    await user.type(screen.getByRole('textbox', { name: 'Nombre' }), '   ');
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Músculo' }),
      'Espalda',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Equipo' }),
      'Máquina',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar ejercicio' }));

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Agregar ejercicio',
      }),
    ).toBeInTheDocument();
    expect(await repositories.exercises.list()).toHaveLength(42);
  });

  it('hides the strength fields for cardio and saves its defaults', async () => {
    const user = userEvent.setup();
    renderApp('/exercises/new');
    await screen.findByRole('heading', {
      level: 1,
      name: 'Agregar ejercicio',
    });

    await user.click(
      within(screen.getByRole('group', { name: 'Tipo' })).getByRole('button', {
        name: 'Cardio',
      }),
    );
    expect(
      screen.queryByRole('combobox', { name: 'Músculo' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('group', { name: 'Cómo se cuenta el peso' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('combobox', { name: 'Unidad' }),
    ).not.toBeInTheDocument();

    await user.type(
      screen.getByRole('textbox', { name: 'Nombre' }),
      'Caminata de prueba',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Equipo' }),
      'Barra',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar ejercicio' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ejercicios' }),
    ).toBeInTheDocument();
    const saved = await savedExercise('Caminata de prueba');
    expect(saved).toMatchObject({
      name: 'Caminata de prueba',
      kind: 'cardio',
      muscleGroup: 'cardio',
      loadMode: 'total',
    });
    expect(saved?.unit).toBeUndefined();
    if (saved !== undefined) {
      await repositories.exercises.remove(saved.id);
    }
  });

  it('clears the unit when the exercise chooses the settings one', async () => {
    const user = userEvent.setup();
    const created = await repositories.exercises.create({
      name: 'Press de pie de prueba',
      kind: 'strength',
      muscleGroup: 'shoulders',
      equipment: 'barbell',
      loadMode: 'total',
      unit: 'lb',
    });
    renderApp(`/exercises/${created.id}`);
    await screen.findByRole('textbox', { name: 'Nombre' });

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Unidad' }),
      'La de Ajustes',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar ejercicio' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ejercicios' }),
    ).toBeInTheDocument();
    const saved = await repositories.exercises.get(created.id);
    expect(saved).toMatchObject({
      name: 'Press de pie de prueba',
      unit: undefined,
    });
    await repositories.exercises.remove(created.id);
  });

  it('shows an error and keeps the button enabled when saving fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(repositories.exercises, 'create').mockRejectedValueOnce(
      new Error('full'),
    );
    renderApp('/exercises/new');
    await screen.findByRole('heading', {
      level: 1,
      name: 'Agregar ejercicio',
    });

    await user.type(
      screen.getByRole('textbox', { name: 'Nombre' }),
      'Sentadilla de prueba',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Músculo' }),
      'Cuádriceps',
    );
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Equipo' }),
      'Barra',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar ejercicio' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo guardar. Inténtalo de nuevo.',
    );
    expect(
      screen.getByRole('button', { name: 'Guardar ejercicio' }),
    ).toBeEnabled();
  });

  it('deletes an exercise that is in a routine after confirming', async () => {
    const user = userEvent.setup();
    const created = await repositories.exercises.create({
      name: 'Press de pierna de prueba',
      kind: 'strength',
      muscleGroup: 'quads',
      equipment: 'barbell',
      loadMode: 'total',
    });
    const routine = await repositories.routines.create({
      name: 'Empuje',
      position: 0,
      status: 'draft',
      source: 'self',
      items: [{ exerciseId: created.id }],
    });
    renderApp(`/exercises/${created.id}`);
    await screen.findByRole('textbox', { name: 'Nombre' });

    await user.click(screen.getByRole('button', { name: 'Borrar ejercicio' }));
    let dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Empuje')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Cancelar' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(await savedExercise('Press de pierna de prueba')).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Borrar ejercicio' }));
    dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: 'Borrar' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ejercicios' }),
    ).toBeInTheDocument();
    await expect(repositories.exercises.get(created.id)).resolves.toBe(
      undefined,
    );
    const kept = await repositories.routines.get(routine.id);
    expect(kept?.items[0]?.exerciseId).toBe(created.id);
    await repositories.routines.remove(routine.id);
  });

  it('sends a missing exercise id back to the list', async () => {
    renderApp(`/exercises/${crypto.randomUUID()}`);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ejercicios' }),
    ).toBeInTheDocument();
  });
});
