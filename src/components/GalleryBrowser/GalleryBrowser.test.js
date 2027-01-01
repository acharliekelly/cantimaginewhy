import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';
import { albums } from '../../config/albums';
import { filters } from '../../config/filters';
import { albumExplanations } from '../../config/text';
import GalleryBrowser from '.';

jest.mock('cloudinary-react', () => ({
  Image: ({ publicId, alt }) => <img data-id={publicId} alt={alt} />,
  Transformation: () => null
}));

const root = document.createElement('div');
const album = albums[0];
const category = filters[0];
const option = category.options[1];
const images = [{ public_id: 'artwork/ell_pond' }, { public_id: 'artwork/pride-24' }];
const onSelect = jest.fn();
const selectThumbnail = jest.fn();
const find = selector => root.querySelector(selector);
const click = element => act(() => { element.click(); });
const choose = value => act(() => {
  find('select').value = value;
  find('select').dispatchEvent(new Event('change', { bubbles: true }));
});

function show(selection, imageIndex = 0) {
  act(() => {
    render(<GalleryBrowser selection={selection} onSelect={onSelect}
      galleryImages={images} imageIndex={imageIndex} selectThumbnail={selectThumbnail} />, root);
  });
}

beforeEach(() => {
  document.body.append(root);
  show({ album });
});

afterEach(() => {
  unmountComponentAtNode(root);
  root.remove();
  jest.clearAllMocks();
});

test('shows the configured albums, description and longer explanation', () => {
  expect(find('select').options).toHaveLength(albums.length + 1);
  expect(find('details').textContent).toContain(album.description);
  expect(find('details').textContent).toContain(albumExplanations[album.tag]);
  choose(albums[1].tag);
  expect(onSelect).toHaveBeenCalledWith({ album: albums[1] });
});

test('explores categories without selecting a new gallery until a value is chosen', () => {
  click(find('button:nth-child(2)'));
  expect(find('select').options).toHaveLength(filters.length + 1);
  choose(category.slug);
  expect(onSelect).not.toHaveBeenCalled();
  expect(find('.gallery img').dataset.id).toBe(images[0].public_id);
  expect(find('details').open).toBe(true);
  const animal = root.querySelectorAll('details button')[1];
  expect(animal.querySelector('img').dataset.id).toBe(option.thumbnail);
  click(animal);
  expect(onSelect).toHaveBeenCalledWith({ category, option });
  show({ category, option });
  expect(find('details').open).toBe(false);
  expect(find('summary').textContent).toBe(option.name);
  expect(root.textContent).toContain(option.description);
  show({ album });
  expect(find('select').value).toBe(album.tag);
});

test('thumbnail buttons report the index and follow the parent selection', () => {
  const buttons = root.querySelectorAll('.gallery button');
  expect(buttons[0].getAttribute('aria-current')).toBe('true');
  click(buttons[1]);
  expect(selectThumbnail).toHaveBeenCalledWith(1);
  show({ album }, 1);
  expect(find('.gallery [aria-current="true"]')).toBe(buttons[1]);
});

test('switches between inline text and About filter as the available width changes', () => {
  let resize;
  const original = window.ResizeObserver;
  window.ResizeObserver = class {
    constructor(callback) { resize = callback; }
    observe() {}
    disconnect() {}
  };
  try {
    show({ category, option });
    const line = find('.gallery-description');
    expect(line.textContent).toBe(`${option.name}: ${option.description}`);
    let width = 200;
    line.getBoundingClientRect = () => ({ width });
    line.firstChild.getBoundingClientRect = () => ({ width: 200 });
    act(() => { resize(); });
    expect(line.hasAttribute('aria-hidden')).toBe(false);
    expect(root.textContent).not.toContain('About filter');
    width = 199;
    act(() => { resize(); });
    expect(line.getAttribute('aria-hidden')).toBe('true');
    expect(find('details:not(.filter-options) p').textContent).toBe(option.description);
  } finally {
    window.ResizeObserver = original;
  }
});
