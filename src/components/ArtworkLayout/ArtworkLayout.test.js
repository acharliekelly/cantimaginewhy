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

describe('mobile layout', () => {
  const originalMatchMedia = window.matchMedia;
  let resize;

  beforeEach(() => {
    window.matchMedia = jest.fn(() => ({
      matches: false,
      addEventListener: (type, listener) => { resize = matches => act(() => { listener({ matches }); }); },
      removeEventListener: jest.fn()
    }));
  });

  afterEach(() => { window.matchMedia = originalMatchMedia; });

  test('shows independent disclosures and returns focus to Gallery after selection', async () => {
    await show(0);
    resize(true);
    const summary = find('.mobile-gallery summary');
    const viewer = find('.artwork-layout-center');
    viewer.scrollIntoView = jest.fn();
    expect(find('.mobile-gallery').compareDocumentPosition(viewer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(viewer.compareDocumentPosition(find('#artwork-info')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(summary.textContent).toContain('Gallery (2)');
    expect(summary.parentElement.open).toBe(false);
    click(find('.mobile-gallery details:last-child summary'));
    click(summary);
    expect(find('.mobile-gallery details:last-child').open).toBe(true);
    click(find('.mobile-gallery .gallery button:last-child'));
    expect(selectThumbnail).toHaveBeenCalledWith(1);
    expect(summary.parentElement.open).toBe(false);
    expect(document.activeElement).toBe(summary);
    expect(viewer.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
    expect(find('.mobile-gallery details:last-child').open).toBe(true);
  });

  test('keeps the viewer and Process mounted and restores desktop sidebar choices', async () => {
    await show(0);
    const viewer = find('.artwork-viewer');
    click(Array.from(root.querySelectorAll('[role="tab"]')).find(tab => tab.textContent === 'Process'));
    click(find('[aria-label="Next process photo"]'));
    click(find('button[aria-controls="artwork-info"]'));
    resize(true);
    expect(find('#artwork-info').hidden).toBe(false);
    expect(find('.mobile-gallery-nav')).not.toBeNull();
    expect(find('.process-controls span').textContent).toBe('2 of 2');
    resize(false);
    expect(find('#artwork-info').hidden).toBe(true);
    expect(find('.artwork-viewer')).toBe(viewer);
    expect(onsitePhotos).toHaveBeenCalledTimes(1);
  });
});
