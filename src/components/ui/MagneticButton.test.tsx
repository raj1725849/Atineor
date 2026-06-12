import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import MagneticButton from './MagneticButton';

test('renders child elements inside magnetic button wrapper', () => {
  render(<MagneticButton><button>CLICK ME</button></MagneticButton>);
  expect(screen.getByText('CLICK ME')).toBeInTheDocument();
});
