import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import Stacker, { StackBoundary } from './index';
import { initializeLibrary } from '../../utils/faLibrary';
import { getMapLink } from '../../utils/geoUtils';

jest.mock('react-socks', () => ({ Breakpoint: () => null }));
jest.mock('cloudinary-react', () => ({ Image: () => null }));

const container = document.createElement('div');

beforeAll(initializeLibrary);
afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container); });
  jest.restoreAllMocks();
});

it('updates the explanation and map on the first render after a selection change', () => {
  const landscape = { tag: 'landscapes', name: 'Landscapes' };
  const portrait = { tag: 'portrait', name: 'Portraits' };
  act(() => {
    ReactDOM.render(<Stacker selectThumbnail={jest.fn()} tagObject={landscape} geoTag="42,-71" />, container);
  });
  expect(container.textContent).toContain('Some landscapes');
  expect(container.querySelector('.map-btn').href).toBe(getMapLink(42, -71));

  // Capture the first commit, before effects could replace stale panel content.
  let text, links;
  act(() => {
    ReactDOM.render(<Stacker selectThumbnail={jest.fn()} tagObject={portrait} geoTag="43,-72" />, container, () => {
      text = container.textContent;
      links = Array.from(container.querySelectorAll('.geo-placeholder a'), link => link.href);
    });
  });
  expect(text).toContain('Sketches and paintings of people');
  expect(text).not.toContain('Some landscapes');
  expect(links).toEqual([getMapLink(43, -72), getMapLink(43, -72)]);

  act(() => {
    ReactDOM.render(<Stacker selectThumbnail={jest.fn()} tagObject={{ tag: 'no-explanation' }} />, container);
  });
  expect(container.textContent).not.toContain('About Album');
  expect(container.textContent).not.toContain('Location');
});

it('replaces a broken panel with the fallback while keeping the artwork visible', () => {
  const BrokenPanel = () => { throw new Error('Panel failed'); };
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(console, 'log').mockImplementation(() => {});
  act(() => {
    ReactDOM.render(
      <div>
        <span>Artwork</span>
        <StackBoundary><BrokenPanel /></StackBoundary>
      </div>,
      container
    );
  });
  expect(container.textContent).toContain('Artwork');
  expect(container.querySelector('.error').textContent).toBe('Something is broken!');
});
