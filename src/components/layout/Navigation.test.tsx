import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Navigation from './Navigation';

test('renders navigation logotype and CTA button', () => {
  render(<Navigation />);
  expect(screen.getByText('ATINEOR')).toBeInTheDocument();
  expect(screen.getByText('BOOK A CALL →')).toBeInTheDocument();
});
