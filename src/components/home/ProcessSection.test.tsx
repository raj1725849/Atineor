import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ProcessSection from './ProcessSection';

test('renders process steps titles', () => {
  render(<ProcessSection />);
  expect(screen.getByText('Discovery')).toBeInTheDocument();
  expect(screen.getByText('Architecture')).toBeInTheDocument();
});
