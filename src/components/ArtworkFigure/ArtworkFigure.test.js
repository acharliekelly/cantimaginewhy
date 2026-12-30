import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';
import { fetchGallery } from '../../utils/cloudinaryApi';
import ArtworkFigure from '.';

jest.mock('../../utils/cloudinaryApi', () => ({
  ...jest.requireActual('../../utils/cloudinaryApi'),
  fetchGallery: jest.fn()
}));

const root = document.createElement('div');
const props = { publicId: 'artwork/through_a_willow', album: 'landscapes', width: 800, height: 600, title: 'A willow tree', caption: 'A caption', align: 'left' };
const show = async values => {
  await act(async () => {
    render(<MemoryRouter><ArtworkFigure {...props} {...values} /></MemoryRouter>, root);
    await Promise.resolve();
  });
};

beforeEach(() => { document.body.append(root); fetchGallery.mockReset(); });
afterEach(() => { unmountComponentAtNode(root); root.remove(); });

it('links the eligible image with alt text, caption, proportions and watermark', async () => {
  fetchGallery.mockResolvedValue([{ public_id: props.publicId }]);
  await show();
  const img = root.querySelector('img');
  expect(fetchGallery).toHaveBeenCalledWith('landscapes');
  expect(img.alt).toBe('A willow tree');
  expect(img.src).toContain('l_text:courier_80_bold:Cant%20Imagine%20Why,y_50,o_30');
  expect(root.querySelector('a').getAttribute('href')).toBe('/artwork/album/landscapes?work=artwork%2Fthrough_a_willow');
  expect(root.querySelector('figcaption').textContent).toBe('A caption');
  expect(root.querySelector('figure').className).toContain('artwork-figure--left');
  expect(root.querySelector('.artwork-figure__image').style.aspectRatio).toBe('800 / 600');
});

it('resolves aliases and omits an absent caption', async () => {
  fetchGallery.mockResolvedValue([{ public_id: 'artwork/through_a_willow' }]);
  await show({ publicId: 'art/through_a_willow', caption: undefined });
  expect(root.querySelector('img')).not.toBeNull();
  expect(root.querySelector('figcaption')).toBeNull();
});

it('omits missing, unavailable and invalid figures', async () => {
  fetchGallery.mockResolvedValue([]);
  await show();
  expect(root.querySelector('figure')).toBeNull();
  fetchGallery.mockRejectedValue(new Error('offline'));
  await show({ publicId: 'artwork/other' });
  expect(root.querySelector('figure')).toBeNull();
  fetchGallery.mockClear();
  await show({ album: 'not-an-album' });
  expect(root.querySelector('figure')).toBeNull();
  expect(fetchGallery).not.toHaveBeenCalled();
});

it('omits the figure when image delivery fails', async () => {
  fetchGallery.mockResolvedValue([{ public_id: props.publicId }]);
  await show();
  act(() => { root.querySelector('img').dispatchEvent(new Event('error')); });
  expect(root.querySelector('figure')).toBeNull();
});
