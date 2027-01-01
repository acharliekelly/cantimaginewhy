import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';
import { onsitePhotos } from '../../utils/onsiteUtils';
import { initializeLibrary } from '../../utils/faLibrary';
import ArtworkInformation from '.';

jest.mock('../../utils/onsiteUtils', () => ({ onsitePhotos: jest.fn() }));

const root = document.createElement('div');
const work = { public_id: 'artwork/ell_pond', context: { custom: {
  caption: 'Ell Pond', alt: 'Acrylic', location: 'Melrose', geotag: '42,-71',
  key: 'ell_pond', original: 'available', price: '100', faa: 'ell-pond'
} } };
const card = { public_id: 'artwork/pride-24_IN' };
const photos = [1, 2].map(n => ({ public_id: 'photos/onsite-ell_pond-' + n }));
const tab = name => Array.from(root.querySelectorAll('[role="tab"]')).find(t => t.textContent === name);
const active = () => root.querySelector('[aria-selected="true"]')?.textContent;
const show = image => act(async () => { render(<ArtworkInformation image={image} />, root); });
const click = node => act(() => { node.click(); });

beforeAll(initializeLibrary);
beforeEach(() => { document.body.append(root); });
afterEach(() => {
  act(() => { unmountComponentAtNode(root); });
  root.remove();
  onsitePhotos.mockReset();
});

test('keeps applicable tabs while hiding purchase details', async () => {
  onsitePhotos.mockResolvedValue([]);
  await show(work);
  expect(active()).toBe('Details');
  expect(tab('Process')).toBeUndefined();
  expect(tab('Purchase')).toBeUndefined();
  expect(root.textContent).not.toContain('$100');
  expect(root.textContent).not.toContain('Original available');
  expect(root.querySelector('.product-btn')).toBeNull();
  click(tab('Location'));
  expect(root.querySelector('.active[role="tabpanel"] a').href).toContain('query=42,-71');
  await show({ public_id: 'artwork/another', context: { custom: {
    location: 'New location', geotag: '43,-72'
  } } });
  expect(active()).toBe('Location');
  const panel = root.querySelector('.active[role="tabpanel"]');
  expect(panel.textContent).toContain('New location');
  expect(panel.querySelector('a').href).toContain('query=43,-72');
  expect(root.textContent).not.toContain('Melrose');
  await show(card);
  expect(active()).toBe('Details');
  expect(root.textContent).toContain('Inside');
  expect(root.textContent).toContain('Visual style');
  expect(tab('Purchase')).toBeUndefined();
  expect(tab('Location')).toBeUndefined();
});

test('keeps process navigation local and resets the photo for a new work sharing a series', async () => {
  onsitePhotos.mockResolvedValue(photos);
  await show(work);
  click(tab('Process'));
  const next = root.querySelector('[aria-label="Next process photo"]');
  click(next);
  expect(root.textContent).toContain('2 of 2');
  const arrow = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
  act(() => { next.dispatchEvent(arrow); });
  expect(arrow.defaultPrevented).toBe(true);
  expect(root.textContent).toContain('1 of 2');
  click(next);
  await show({ ...work, public_id: 'artwork/another' });
  expect(active()).toBe('Process');
  expect(root.textContent).toContain('1 of 2');
  expect(onsitePhotos).toHaveBeenCalledTimes(1);
});

test('ignores late results and does not request process photos without a key', async () => {
  let finish;
  onsitePhotos.mockImplementation(() => new Promise(resolve => { finish = resolve; }));
  await show(work);
  await show(card);
  await act(async () => { finish(photos); });
  expect(onsitePhotos).toHaveBeenCalledTimes(1);
  expect(tab('Process')).toBeUndefined();
  await show({ public_id: 'artwork/no-details' });
  expect(root.querySelector('[role="tablist"]')).toBeNull();
});

test('does not repeat a location already used as the caption', async () => {
  await show({ public_id: 'artwork/example', context: { custom: { alt: 'Melrose', location: 'Melrose' } } });
  expect(root.querySelector('[role="tabpanel"]').textContent).toBe('Melrose');
});

test('keeps Process across different series and falls back when retrieval fails', async () => {
  onsitePhotos.mockResolvedValueOnce(photos).mockResolvedValueOnce([photos[0]])
    .mockRejectedValueOnce(new Error('Offline'));
  await show(work);
  click(tab('Process'));
  await show({ public_id: 'artwork/another', context: { custom: { key: 'another', alt: 'Another work' } } });
  expect(active()).toBe('Process');
  expect(root.textContent).toContain('1 of 1');
  expect(root.querySelectorAll('.process-controls button:disabled')).toHaveLength(2);
  await show(work);
  expect(active()).toBe('Details');
  expect(tab('Process')).toBeUndefined();
});
