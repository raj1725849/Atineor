import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import SelectedWork from './SelectedWork';

test('renders selected work section brand headlines', () => {
  render(<SelectedWork />);
  expect(screen.getByText('(Selected)')).toBeInTheDocument();
  expect(screen.getByText('Work')).toBeInTheDocument();
  expect(screen.getByText('Reality Mantra')).toBeInTheDocument();
  expect(screen.getByText('Floema')).toBeInTheDocument();
});
