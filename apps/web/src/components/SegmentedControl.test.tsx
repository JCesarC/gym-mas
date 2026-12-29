import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl';

const options = [
  { value: 'kg', label: 'kg' },
  { value: 'lb', label: 'lb' },
];

describe('SegmentedControl', () => {
  it('marks the selected option as pressed', () => {
    render(
      <SegmentedControl
        label="Unidad"
        options={options}
        value="kg"
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: 'kg' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'lb' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('calls onChange with the clicked option', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <SegmentedControl
        label="Unidad"
        options={options}
        value="kg"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'lb' }));

    expect(onChange).toHaveBeenCalledWith('lb');
  });

  it('renders every option as type="button"', () => {
    render(
      <SegmentedControl
        label="Unidad"
        options={options}
        value="kg"
        onChange={vi.fn()}
      />,
    );

    expect(
      screen
        .getAllByRole('button')
        .map((button) => button.getAttribute('type')),
    ).toEqual(['button', 'button']);
  });
});
