import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import AboutSection from './AboutSection';

test('renders about content and stat labels', () => {
  render(<AboutSection />);
  expect(screen.getByText(/Not just tools/i)).toBeInTheDocument();
  expect(screen.getByText('Average lead response time')).toBeInTheDocument();
});
