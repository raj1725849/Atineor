import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import ServicePreviewWindow from './ServicePreviewWindow';

test('renders preview window with custom coordinates', () => {
  const { container } = render(
    <ServicePreviewWindow activeId="ai-systems" x={100} y={150}>
      <div data-testid="preview-element">Visual Mockup</div>
    </ServicePreviewWindow>
  );
  expect(container.querySelector('.floating-preview-card')).toBeInTheDocument();
});
