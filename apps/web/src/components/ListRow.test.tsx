import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { ListRow } from './ListRow';

function renderListRow(props: {
  to?: string;
  title: string;
  detail?: string;
  value?: ReactNode;
}) {
  return render(
    <MemoryRouter>
      <ul>
        <ListRow {...props} />
      </ul>
    </MemoryRouter>,
  );
}

describe('ListRow', () => {
  it('renders a link with the title that points to the given path', () => {
    renderListRow({ to: '/exercises', title: 'Remo' });

    expect(screen.getByRole('link', { name: 'Remo' })).toHaveAttribute(
      'href',
      '/exercises',
    );
  });

  it('shows the value when given', () => {
    renderListRow({ to: '/exercises', title: 'Remo', value: '50 kg' });

    expect(screen.getByText('50 kg')).toBeInTheDocument();
  });

  it('without a path, shows the title and renders no link', () => {
    renderListRow({ title: 'Remo' });

    expect(screen.getByText('Remo')).toBeInTheDocument();
    expect(screen.queryByRole('link')).toBeNull();
  });
});
