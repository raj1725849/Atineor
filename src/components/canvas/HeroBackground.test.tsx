import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import HeroBackground from './HeroBackground';

test('renders hero background canvas container', () => {
  const { container } = render(<HeroBackground />);
  expect(container.firstChild).toBeInTheDocument();
});
