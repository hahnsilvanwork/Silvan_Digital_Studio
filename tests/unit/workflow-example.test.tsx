import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WorkflowExample } from '../../src/components/services/WorkflowExample';

describe('local workflow demonstration', () => {
  it('shows the report from the start and follows every change', () => {
    render(<WorkflowExample locale="de" />);
    expect(screen.getByText(/1 erledigt/)).toHaveTextContent('1 erledigt / 2 offen');
    fireEvent.change(screen.getAllByRole('combobox')[1], { target: { value: 'done' } });
    expect(screen.getByText(/2 erledigt/)).toHaveTextContent('2 erledigt / 1 offen');
  });
  it('requires approval again after a change and says that nothing is sent', () => {
    render(<WorkflowExample locale="de" />);
    fireEvent.click(screen.getByRole('button', { name: 'Freigeben' }));
    expect(screen.getByRole('status')).toHaveTextContent('wird nichts versendet');
    expect(screen.getByRole('button', { name: 'Freigeben' })).toBeDisabled();
    fireEvent.change(screen.getAllByRole('combobox')[0], { target: { value: 'open' } });
    expect(screen.getByRole('button', { name: 'Freigeben' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Beispiel zurücksetzen' }));
    expect(screen.getAllByRole('combobox')[0]).toHaveValue('done');
  });
});
