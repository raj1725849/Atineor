import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ResultsSection from './ResultsSection';

test('renders outcome cards and details', () => {
  render(<ResultsSection />);
  expect(screen.getByText('Systems that perform.')).toBeInTheDocument();
  expect(screen.getByText('Lead response time cut from 4 hours to 47 seconds.')).toBeInTheDocument();
});
