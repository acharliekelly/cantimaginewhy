import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import ArtworkViewer from '.';

const image = { public_id: 'artwork/pride-24', width: 800, height: 600 };
const root = document.createElement('div');

beforeEach(() => { document.body.append(root); });
afterEach(() => {
  unmountComponentAtNode(root);
  root.remove();
});

test('shows catalog alt text, position and only the two navigation actions', () => {
  const onPrevious = jest.fn();
  const onNext = jest.fn();
  render(<ArtworkViewer image={image} index={1} total={3} onPrevious={onPrevious} onNext={onNext} />, root);

  expect(root.querySelector('img').alt).toContain('outlines a heart');
  expect(root.textContent).toContain('2 of 3');
  const buttons = root.querySelectorAll('button');
  expect(buttons).toHaveLength(2);
  buttons[0].click();
  buttons[1].click();
  expect(onPrevious).toHaveBeenCalledTimes(1);
  expect(onNext).toHaveBeenCalledTimes(1);
});

test('uses the artwork title when alt text is unavailable and disables single-work navigation', () => {
  const work = { public_id: 'artwork/ell_pond', metadata: [{ external_id: 'metaTitle', value: 'Ell Pond' }] };
  render(<ArtworkViewer image={work} index={0} total={1} />, root);
  expect(root.querySelector('img').alt).toBe('Ell Pond');
  expect(root.querySelectorAll('button:disabled')).toHaveLength(2);
});

test('keeps the previous work out of loading and empty states', () => {
  render(<ArtworkViewer image={image} index={0} total={1} loadingLabel="Loading Cards…" />, root);
  expect(root.querySelector('[role="status"]').textContent).toBe('Loading Cards…');
  expect(root.querySelector('img, button')).toBeNull();
  render(<ArtworkViewer index={-1} total={0} />, root);
  expect(root.firstChild).toBeNull();
});
