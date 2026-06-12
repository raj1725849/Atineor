import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ServicesSection from './ServicesSection';

test('renders services grotesque titles list', () => {
  render(<ServicesSection />);
  expect(screen.getByText('AI Automation Systems')).toBeInTheDocument();
  expect(screen.getByText('WhatsApp Automation')).toBeInTheDocument();
});
