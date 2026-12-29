import { render, screen, within } from '@testing-library/react';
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

function createExercise(name: string) {
  return repositories.exercises.create({
    name,
    kind: 'strength',
    muscleGroup: 'back',
    equipment: 'machine',
    loadMode: 'total',
  });
}

const targets = { targetSets: 3, repMin: 8, repMax: 12, restSec: 90 };

describe('Routines', () => {
  afterEach(async () => {
    vi.restoreAllMocks();
    const routines = await repositories.routines.list();
    for (const routine of routines) {
      await repositories.routines.remove(routine.id);
    }
  });

  it('shows the empty state', async () => {
    renderApp('/routines');
    expect(
      await screen.findByText('Aún no tienes rutinas'),
    ).toBeInTheDocument();
  });

  it('sends a missing routine id back to the list', async () => {
    renderApp(`/routines/${crypto.randomUUID()}`);
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
  });

  it('keeps what was written when saving fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(repositories.routines, 'add').mockRejectedValueOnce(
      new Error('full'),
    );
    renderApp('/routines/new');
    await user.type(
      await screen.findByRole('textbox', { name: 'Nombre' }),
      'Empuje',
    );
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('No se pudo guardar. Inténtalo de nuevo.');
    expect(screen.getByRole('textbox', { name: 'Nombre' })).toHaveValue(
      'Empuje',
    );
    expect(
      screen.getByRole('button', { name: 'Guardar rutina' }),
    ).toBeEnabled();
  });

  it('creates a routine with the starting targets', async () => {
    const user = userEvent.setup();
    renderApp('/routines/new');
    await user.type(
      await screen.findByRole('textbox', { name: 'Nombre' }),
      'Empuje',
    );
    await user.click(
      screen.getByRole('button', { name: 'Agregar ejercicios' }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', {
        name: /^Press de hombros con mancuernas/,
      }),
    );
    await user.click(
      within(dialog).getByRole('button', { name: /^Caminadora/ }),
    );
    expect(
      within(dialog).queryByRole('button', { name: /^Caminadora/ }),
    ).not.toBeInTheDocument();
    expect(dialog).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Listo' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
    expect(await screen.findByText('2 ejercicios')).toBeInTheDocument();
    const [saved] = await repositories.routines.list();
    expect(saved).toMatchObject({
      name: 'Empuje',
      status: 'active',
      source: 'self',
      items: [
        { targetSets: 3, repMin: 8, repMax: 12, restSec: 90 },
        { targetMinutes: 20 },
      ],
    });
  });

  it('does not save with Enter in the search of the picker', async () => {
    const user = userEvent.setup();
    renderApp('/routines/new');
    await user.type(
      await screen.findByRole('textbox', { name: 'Nombre' }),
      'Empuje',
    );
    await user.click(
      screen.getByRole('button', { name: 'Agregar ejercicios' }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.type(
      within(dialog).getByRole('searchbox', { name: 'Buscar ejercicio' }),
      'remo{Enter}',
    );
    expect(dialog).toBeInTheDocument();
    expect(await repositories.routines.list()).toEqual([]);
    expect(
      screen.getByRole('textbox', { name: 'Nombre', hidden: true }),
    ).toBeInTheDocument();
  });

  it('edits the targets and removes an exercise', async () => {
    const user = userEvent.setup();
    const first = await createExercise('Remo inventado');
    const second = await createExercise('Jalón inventado');
    const routine = await repositories.routines.add({
      name: 'Tirón',
      items: [
        { exerciseId: first.id, ...targets },
        { exerciseId: second.id, ...targets },
      ],
    });
    renderApp(`/routines/${routine.id}`);
    const group = await screen.findByRole('group', { name: 'Remo inventado' });
    await user.click(
      within(group).getByRole('button', { name: /^Remo inventado/ }),
    );
    await user.clear(within(group).getByRole('spinbutton', { name: 'Series' }));
    await user.type(
      within(group).getByRole('spinbutton', { name: 'Series' }),
      '4',
    );
    await user.clear(
      within(group).getByRole('spinbutton', { name: 'Reps máximas' }),
    );
    const secondGroup = screen.getByRole('group', { name: 'Jalón inventado' });
    await user.click(
      within(secondGroup).getByRole('button', { name: /^Jalón inventado/ }),
    );
    await user.click(
      screen.getByRole('button', { name: 'Quitar Jalón inventado' }),
    );
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
    const saved = await repositories.routines.get(routine.id);
    expect(saved?.items).toEqual([
      {
        exerciseId: first.id,
        targetSets: 4,
        repMin: 8,
        repMax: 8,
        restSec: 90,
      },
    ]);
    await repositories.exercises.remove(first.id);
    await repositories.exercises.remove(second.id);
  });

  it('keeps a deleted exercise that is in the routine', async () => {
    const user = userEvent.setup();
    const exercise = await createExercise('Remo borrado');
    const routine = await repositories.routines.add({
      name: 'Tirón',
      items: [{ exerciseId: exercise.id, ...targets }],
    });
    await repositories.exercises.remove(exercise.id);
    renderApp(`/routines/${routine.id}`);
    await screen.findByRole('group', { name: 'Remo borrado' });
    await user.click(
      screen.getByRole('button', { name: 'Agregar ejercicios' }),
    );
    const dialog = await screen.findByRole('dialog');
    expect(
      within(dialog).queryByRole('button', { name: /^Remo borrado/ }),
    ).not.toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Listo' }));
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
    const saved = await repositories.routines.get(routine.id);
    expect(saved?.items).toEqual([{ exerciseId: exercise.id, ...targets }]);
  });

  it('does not close an exercise with a field that is not valid', async () => {
    const user = userEvent.setup();
    const exercise = await createExercise('Remo inventado');
    const routine = await repositories.routines.add({
      name: 'Tirón',
      items: [{ exerciseId: exercise.id, ...targets }],
    });
    renderApp(`/routines/${routine.id}`);
    const group = await screen.findByRole('group', { name: 'Remo inventado' });
    await user.click(
      within(group).getByRole('button', { name: /^Remo inventado/ }),
    );
    await user.clear(within(group).getByRole('spinbutton', { name: 'Series' }));
    await user.type(
      within(group).getByRole('spinbutton', { name: 'Series' }),
      '50',
    );
    await user.click(
      within(group).getByRole('button', { name: /^Remo inventado/ }),
    );
    expect(
      within(group).getByRole('button', { name: /^Remo inventado/ }),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(
      within(group).getByRole('spinbutton', { name: 'Series' }),
    ).toHaveValue(50);
    await repositories.exercises.remove(exercise.id);
  });

  it('duplicates a routine', async () => {
    const user = userEvent.setup();
    const exercise = await createExercise('Remo inventado');
    const routine = await repositories.routines.add({
      name: 'Empuje',
      items: [{ exerciseId: exercise.id, ...targets }],
    });
    renderApp(`/routines/${routine.id}`);
    await user.click(
      await screen.findByRole('button', { name: 'Duplicar rutina' }),
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Crear rutina' }),
    ).toBeTruthy();
    expect(await screen.findByRole('textbox', { name: 'Nombre' })).toHaveValue(
      'Empuje (copia)',
    );
    expect(await repositories.routines.list()).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
    const saved = await repositories.routines.list();
    expect(saved.map((routine) => routine.name)).toEqual([
      'Empuje',
      'Empuje (copia)',
    ]);
    expect(saved[1]?.items).toEqual(saved[0]?.items);
    await repositories.exercises.remove(exercise.id);
  });

  it('asks before removing a routine', async () => {
    const user = userEvent.setup();
    const routine = await repositories.routines.add({
      name: 'Empuje',
      items: [],
    });
    renderApp(`/routines/${routine.id}`);
    await user.click(
      await screen.findByRole('button', { name: 'Borrar rutina' }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(await repositories.routines.list()).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Borrar rutina' }));
    await user.click(
      within(await screen.findByRole('dialog')).getByRole('button', {
        name: 'Borrar',
      }),
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rutinas' }),
    ).toBeTruthy();
    expect(await repositories.routines.list()).toEqual([]);
  });
});
