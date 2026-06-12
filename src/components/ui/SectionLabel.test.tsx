import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import SectionLabel from './SectionLabel';

test('renders SectionLabel correctly with index and text', () => {
  render(<SectionLabel index="[01]" text="TEST SECTION" />);
  expect(screen.getByText('[01]')).toBeInTheDocument();
  expect(screen.getByText('TEST SECTION')).toBeInTheDocument();
});
