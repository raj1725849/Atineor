import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ServicesSection from './ServicesSection';

test('renders services grotesque titles list', () => {
  render(<ServicesSection />);
  expect(screen.getAllByText('AI Automation Systems')[0]).toBeInTheDocument();
  expect(screen.getAllByText('WhatsApp Automation')[0]).toBeInTheDocument();
});
