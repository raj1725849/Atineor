import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import PageTransition from './PageTransition';

test('renders page transition wrapper container', () => {
  const { container } = render(<PageTransition><div>TEST PAGE</div></PageTransition>);
  expect(container.querySelector('.page-transition-wrapper')).toBeInTheDocument();
});
