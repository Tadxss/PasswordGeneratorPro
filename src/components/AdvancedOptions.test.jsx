import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AdvancedOptions from './AdvancedOptions';

const baseOptions = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

describe('AdvancedOptions', () => {
  it('starts collapsed and expands on click', async () => {
    render(
      <AdvancedOptions
        options={baseOptions}
        onToggleOption={() => {}}
        onToggleExcludeAmbiguous={() => {}}
        quantity={1}
        onQuantityChange={() => {}}
      />
    );
    expect(screen.queryByText('Character Types')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Advanced Options' }));
    expect(screen.getByText('Character Types')).toBeInTheDocument();
  });

  it('calls onToggleOption when a character type is clicked', async () => {
    const onToggleOption = vi.fn();
    render(
      <AdvancedOptions
        options={baseOptions}
        onToggleOption={onToggleOption}
        onToggleExcludeAmbiguous={() => {}}
        quantity={1}
        onQuantityChange={() => {}}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Advanced Options' }));
    await userEvent.click(screen.getByRole('button', { name: /Lowercase/ }));
    expect(onToggleOption).toHaveBeenCalledWith('lowercase');
  });

  it('calls onQuantityChange when a quantity preset is clicked', async () => {
    const onQuantityChange = vi.fn();
    render(
      <AdvancedOptions
        options={baseOptions}
        onToggleOption={() => {}}
        onToggleExcludeAmbiguous={() => {}}
        quantity={1}
        onQuantityChange={onQuantityChange}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Advanced Options' }));
    await userEvent.click(screen.getByRole('button', { name: '10' }));
    expect(onQuantityChange).toHaveBeenCalledWith(10);
  });
});
