import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import CTASection from './CTASection';

test('renders CTA headlines and buttons', () => {
  render(<CTASection />);
  expect(screen.getByText('READY TO AUTOMATE?')).toBeInTheDocument();
  expect(screen.getByText(/Stop managing/i)).toBeInTheDocument();
});
