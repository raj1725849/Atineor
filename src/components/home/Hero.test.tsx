import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Hero from './Hero';

test('renders hero display headlines and scroll label', () => {
  render(<Hero />);
  expect(screen.getByText('Automate.')).toBeInTheDocument();
  expect(screen.getByText('Accelerate.')).toBeInTheDocument();
  expect(screen.getByText('Dominate.')).toBeInTheDocument();
  expect(screen.getByText('SCROLL')).toBeInTheDocument();
});
