import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { strings } from './strings.es';

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

function getBar() {
  return screen.getByRole('navigation', { name: strings.nav.label });
}

describe('App', () => {
  it('shows the Today heading and sets the document title', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.today }),
    ).toBeInTheDocument();
    expect(document.title).toBe(strings.appName);
  });

  it('lists the bar links in order', () => {
    renderApp();
    const bar = within(getBar()).getAllByRole('link');
    expect(bar.map((link) => link.textContent)).toEqual([
      strings.nav.today,
      strings.nav.routines,
      strings.nav.exercises,
      strings.nav.history,
    ]);
  });

  it('shows the heading of the clicked section', async () => {
    const user = userEvent.setup();
    renderApp();
    const bar = getBar();

    await user.click(
      within(bar).getByRole('link', { name: strings.nav.today }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.today }),
    ).toBeInTheDocument();

    await user.click(
      within(bar).getByRole('link', { name: strings.nav.routines }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.routines }),
    ).toBeInTheDocument();

    await user.click(
      within(bar).getByRole('link', { name: strings.nav.exercises }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.exercises }),
    ).toBeInTheDocument();

    await user.click(
      within(bar).getByRole('link', { name: strings.nav.history }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.history }),
    ).toBeInTheDocument();
  });

  it('shows the Ajustes link on Today but not on History', () => {
    const { unmount } = renderApp();
    expect(
      screen.getByRole('link', { name: strings.nav.settings }),
    ).toBeInTheDocument();
    unmount();

    renderApp('/history');
    expect(
      screen.queryByRole('link', { name: strings.nav.settings }),
    ).not.toBeInTheDocument();
  });

  it('shows the Ajustes heading when clicking the link from Today', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('link', { name: strings.nav.settings }));

    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.settings }),
    ).toBeInTheDocument();
  });

  it('marks only the active link with aria-current', async () => {
    const user = userEvent.setup();
    renderApp();
    const bar = getBar();
    const routines = within(bar).getByRole('link', {
      name: strings.nav.routines,
    });

    await user.click(routines);

    expect(routines).toHaveAttribute('aria-current', 'page');
    expect(
      within(bar).getByRole('link', { name: strings.nav.today }),
    ).not.toHaveAttribute('aria-current');
  });

  it('redirects an unknown path to Today', () => {
    renderApp('/nope');
    expect(
      screen.getByRole('heading', { level: 1, name: strings.nav.today }),
    ).toBeInTheDocument();
  });
});
