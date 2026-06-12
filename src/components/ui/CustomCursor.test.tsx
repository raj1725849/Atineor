import { render } from '@testing-library/react';
import { expect, test, beforeAll } from 'vitest';
import CustomCursor from './CustomCursor';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
});

test('renders custom cursor element', () => {
  const { container } = render(<CustomCursor />);
  expect(container.querySelector('.custom-cursor-dot')).toBeInTheDocument();
});
