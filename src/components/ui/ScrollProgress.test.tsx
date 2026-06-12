import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import ScrollProgress from './ScrollProgress';

test('renders ScrollProgress component container', () => {
  const { container } = render(<ScrollProgress />);
  expect(container.querySelector('.scroll-progress-timeline')).toBeInTheDocument();
});
