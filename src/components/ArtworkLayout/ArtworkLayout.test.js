import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';
import { albums } from '../../config/albums';
import { onsitePhotos } from '../../utils/onsiteUtils';
import ArtworkLayout from '.';

jest.mock('../../utils/onsiteUtils', () => ({ onsitePhotos: jest.fn() }));
jest.mock('cloudinary-react', () => ({
  Image: ({ alt }) => <img alt={alt} />,
  Transformation: () => null
}));

const root = document.createElement('div');
const find = selector => root.querySelector(selector);
const click = button => act(() => { button.click(); });
const images = [
  { public_id: 'artwork/ell_pond', context: { custom: { caption: 'Ell Pond', key: 'ell_pond' } } },
  { public_id: 'artwork/pride-24_IN' }
];
const selectThumbnail = jest.fn();
const onNext = jest.fn();
const onPrevious = jest.fn();

async function show(imageIndex) {
  await act(async () => {
    render(<ArtworkLayout selection={{ album: albums[0] }} galleryImages={images}
      imageIndex={imageIndex} selectThumbnail={selectThumbnail} onSelect={jest.fn()}
      onNext={onNext} onPrevious={onPrevious} />, root);
  });
}

beforeEach(() => {
  document.body.append(root);
  onsitePhotos.mockResolvedValue([{ public_id: 'photos/onsite-ell_pond-0' }, { public_id: 'photos/onsite-ell_pond-1' }]);
});

afterEach(() => {
  act(() => { unmountComponentAtNode(root); });
  root.remove();
  jest.clearAllMocks();
});

test('independent sidebar toggles preserve expanded panels and process selection', async () => {
  await show(0);
  const gallery = find('button[aria-controls="artwork-gallery"]');
  const info = find('button[aria-controls="artwork-info"]');
  click(find('summary'));
  click(Array.from(root.querySelectorAll('[role="tab"]')).find(tab => tab.textContent === 'Process'));
  click(find('[aria-label="Next process photo"]'));
  click(gallery);
  expect(find('#artwork-gallery').hidden).toBe(true);
  expect(find('#artwork-info').hidden).toBe(false);
  click(info);
  expect(find('#artwork-info').hidden).toBe(true);
  expect(find('.artwork-viewer img').alt).toBe('Ell Pond');
  click(gallery);
  expect(find('details').open).toBe(true);
  expect(info.getAttribute('aria-expanded')).toBe('false');
  click(info);
  expect(find('.process-controls span').textContent).toBe('2 of 2');
  expect(onsitePhotos).toHaveBeenCalledTimes(1);
});

test('passes actions to the parent and synchronizes all columns with its selection', async () => {
  await show(0);
  click(find('.gallery button:last-child'));
  click(find('.artwork-viewer button:last-child'));
  click(find('.artwork-viewer button:first-child'));
  expect(selectThumbnail).toHaveBeenCalledWith(1);
  expect(onNext).toHaveBeenCalledTimes(1);
  expect(onPrevious).toHaveBeenCalledTimes(1);
  await show(1);
  expect(find('.gallery button:last-child').getAttribute('aria-current')).toBe('true');
  expect(find('.artwork-viewer img').alt).toContain('white calligraphic letters');
  expect(find('.artwork-information h2').textContent).toContain('Pride 2024');
});

test('reveals a changed selection on reopening without losing a manually scrolled position', async () => {
  await show(0);
  const gallery = find('button[aria-controls="artwork-gallery"]');
  const second = find('.gallery button:last-child');
  second.scrollIntoView = jest.fn();
  click(gallery);
  await show(1);
  expect(second.scrollIntoView).not.toHaveBeenCalled();
  click(gallery);
  expect(second.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
  click(gallery);
  click(gallery);
  expect(second.scrollIntoView).toHaveBeenCalledTimes(1);
});
