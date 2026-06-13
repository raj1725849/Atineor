import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Footer from './Footer';

test('renders footer brand details', () => {
  render(<Footer />);
  expect(screen.getByText('© 2026 ATINEOR. ALL RIGHTS RESERVED.')).toBeInTheDocument();
});
