import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import MarqueeBar from './MarqueeBar';

test('renders marquee scrolling items', () => {
  render(<MarqueeBar />);
  expect(screen.getAllByText('WhatsApp Bots')[0]).toBeInTheDocument();
});
