import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { MemoryRouter, useHistory } from 'react-router-dom';
import ArtworkPage from './index';
import { albums } from '../../config/albums';
import cardMigrationBatch from '../../catalog/card-migration-batch.json';
import cardMigrationBatch2 from '../../catalog/card-migration-batch-2.json';
import archiveAliases from '../../catalog/archive-image-aliases.json';
import { fetchGallery } from '../../utils/cloudinaryApi';
import { initializeLibrary } from '../../utils/faLibrary';

jest.mock('../../utils/cloudinaryApi', () => ({
  ...jest.requireActual('../../utils/cloudinaryApi'),
  fetchGallery: jest.fn()
}));
jest.mock('react-socks', () => ({ Breakpoint: () => null }));
jest.mock('cloudinary-react', () => ({
  Image: ({ publicId, ...props }) => {
    const { alt, className, onClick, title } = props;
    return <img alt={alt || ""} className={className} onClick={onClick} title={title} data-public-id={publicId} />;
  },
  Transformation: () => null
}));

let container;
let history;

function TestPage() {
  history = useHistory();
  return <ArtworkPage />;
}

function renderAt(pathname) {
  act(() => {
    ReactDOM.unmountComponentAtNode(container);
    ReactDOM.render(
      <MemoryRouter initialEntries={[pathname]}><TestPage /></MemoryRouter>,
      container
    );
  });
}

beforeAll(initializeLibrary);

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  renderAt('/artwork');
});

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container); });
  container.remove();
  fetchGallery.mockReset();
});

const link = name => Array.from(container.querySelectorAll('a'))
  .find(element => element.textContent.includes(name));

const button = name => Array.from(container.querySelectorAll('button'))
  .find(element => element.textContent.includes(name));

it('shows album covers before fetching and returns to them from a gallery', async () => {
  expect(fetchGallery).not.toHaveBeenCalled();
  expect(link('Plein Air').getAttribute('href')).toBe('/artwork/album/plein-air-acrylic');
  fetchGallery.mockResolvedValue([]);

  await act(async () => { link('Plein Air').click(); });
  expect(fetchGallery).toHaveBeenCalledWith('plein-air-acrylic');
  expect(container.querySelector('.album-overview')).toBeNull();

  const overviewLink = link('All albums');
  const picker = container.querySelector('.album-bar.albums');
  expect(picker.lastElementChild).toBe(overviewLink);
  expect(overviewLink.previousElementSibling.classList.contains('album-btn')).toBe(true);

  act(() => { overviewLink.click(); });
  expect(container.querySelector('.album-overview')).not.toBeNull();
});

it('loads a direct album link and follows Back and Forward', async () => {
  fetchGallery.mockResolvedValue([]);

  renderAt('/artwork/album/plein-air-acrylic');
  await act(async () => {});
  expect(link('Plein Air').getAttribute('aria-current')).toBe('page');

  await act(async () => { link('Scenery').click(); });
  expect(fetchGallery).toHaveBeenLastCalledWith('scenery-loc');

  await act(async () => { history.goBack(); });
  expect(fetchGallery).toHaveBeenLastCalledWith('plein-air-acrylic');

  await act(async () => { history.goForward(); });
  expect(fetchGallery).toHaveBeenLastCalledWith('scenery-loc');
});

it('retries a failed album without leaving its URL', async () => {
  fetchGallery.mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce([]);

  await act(async () => { link('Plein Air').click(); });
  expect(container.querySelector('[role="alert"]').textContent).toContain('Plein Air');
  expect(container.querySelector('.image-detail')).toBeNull();

  await act(async () => { button('Retry').click(); });
  expect(history.location.pathname).toBe('/artwork/album/plein-air-acrylic');
  expect(fetchGallery).toHaveBeenCalledTimes(2);
  expect(container.querySelector('[role="alert"]')).toBeNull();
});

it('provides a way back from an unknown album without fetching it', () => {
  renderAt('/artwork/album/unknown');
  expect(container.textContent).toContain('Album not found');
  expect(link('Browse by album').getAttribute('href')).toBe('/artwork');
  expect(fetchGallery).not.toHaveBeenCalled();
});

it('ignores an earlier album response after a newer selection', async () => {
  let finishFirstRequest;
  fetchGallery
    .mockImplementationOnce(() => new Promise(resolve => { finishFirstRequest = resolve; }))
    .mockResolvedValueOnce([]);

  act(() => { link('Plein Air').click(); });
  expect(container.querySelector('.image-detail [role="status"]').textContent).toContain('Loading Plein Air');
  expect(container.querySelector('.image-detail .placeholder')).not.toBeNull();

  await act(async () => { link('Scenery').click(); });
  await act(async () => { finishFirstRequest([]); });
  expect(container.querySelector('[role="status"]').textContent).toContain('Scenery');
  expect(container.querySelector('.image-detail')).toBeNull();
});

it('links to a category and opens a filtered gallery from the overview', async () => {
  act(() => { link('Browse by filter').click(); });
  const overview = container.querySelector('.filter-overview');
  expect(overview.querySelectorAll('.row a')).toHaveLength(7);
  expect(overview.querySelector('[href="/artwork/filter/subject"]').textContent)
    .toContain('For example: Places, Animals, Plants');
  const seasonCard = overview.querySelector('[href="/artwork/filter/season"]');
  expect(seasonCard.textContent).toContain('Summer, Fall, Winter, Spring');
  expect(seasonCard.textContent).not.toContain('For example');
  expect(fetchGallery).not.toHaveBeenCalled();

  act(() => { link('Location').click(); });
  expect(history.location.pathname).toBe('/artwork/filter/location');
  expect(fetchGallery).not.toHaveBeenCalled();

  fetchGallery.mockResolvedValue([]);
  await act(async () => { link('Boston').click(); });
  expect(history.location.pathname).toBe('/artwork/filter/location/downtown-boston');
  expect(fetchGallery).toHaveBeenCalledWith('downtown-boston');

  const selector = container.querySelector('.filter-selector');
  expect(selector.querySelector('h1').textContent).toBe('Location:');
  expect(selector.querySelector('h1 svg').getAttribute('data-icon')).toBe('map-marker-alt');
  const allFilters = link('All Filters');
  expect(selector.lastElementChild.contains(allFilters)).toBe(true);
  act(() => { allFilters.click(); });
  expect(history.location.pathname).toBe('/artwork/filter');
  expect(container.querySelector('.filter-overview')).not.toBeNull();
  expect(fetchGallery).toHaveBeenCalledTimes(1);
});

it('restores a directly linked filter and follows Back and Forward', async () => {
  fetchGallery.mockResolvedValue([]);
  renderAt('/artwork/filter/subject/subj-politic');
  await act(async () => {});

  expect(fetchGallery).toHaveBeenCalledWith('subj-politic');
  expect(link('Subject').classList.contains('active')).toBe(true);
  expect(link('Political').getAttribute('aria-current')).toBe('page');

  act(() => { link('Medium').click(); });
  expect(link('Medium').classList.contains('active')).toBe(true);
  expect(fetchGallery).toHaveBeenCalledTimes(1);

  await act(async () => { history.goBack(); });
  expect(link('Political').getAttribute('aria-current')).toBe('page');
  expect(fetchGallery).toHaveBeenCalledTimes(2);

  act(() => { history.goForward(); });
  expect(link('Medium').classList.contains('active')).toBe(true);
});

it.each(['/artwork/filter/unknown', '/artwork/filter/medium/subj-politic'])(
  'provides a way back from an invalid filter at %s',
  pathname => {
    renderAt(pathname);
    expect(container.textContent).toContain('Filter not found');
    expect(link('Browse by filter').getAttribute('href')).toBe('/artwork/filter');
    expect(fetchGallery).not.toHaveBeenCalled();
  }
);

const works = [
  { public_id: 'art/first', context: { custom: { completed: '2025', caption: 'First' } } },
  { public_id: 'art/second + study', context: { custom: { completed: '2024', caption: 'Second' } } }
];
const visibleWork = () => container.querySelector('.image-detail [data-public-id]')?.dataset.publicId;
const thumbnail = id => Array.from(container.querySelectorAll('.gallery .thumbnail'))
  .find(element => element.dataset.publicId === id);

it('uses mobile gallery choices to navigate and restores the linked work on Back', async () => {
  const albumUrl = '/artwork/album/plein-air-acrylic?work=art%2Fsecond+%2B+study';
  fetchGallery.mockResolvedValue(works);
  renderAt(albumUrl);
  await act(async () => {});

  const mobileButton = label => Array.from(container.querySelectorAll('.mobile-gallery-nav button'))
    .find(element => element.textContent === label);
  const tap = label => act(() => { mobileButton(label).click(); });

  tap('Filters');
  tap('Subject');
  tap('Done');
  expect(history.length).toBe(1);
  expect(visibleWork()).toBe(works[1].public_id);

  tap('Albums');
  tap('Plein Air');
  expect(history.length).toBe(1);
  expect(visibleWork()).toBe(works[1].public_id);

  tap('Filters');
  tap('Subject');
  tap('Plants');
  await act(async () => {});
  expect(history.location.pathname).toBe('/artwork/filter/subject/subj-flowers');
  expect(history.location.search).toBe('');
  expect(fetchGallery).toHaveBeenLastCalledWith('subj-flowers');
  expect(mobileButton('Filters').getAttribute('aria-expanded')).toBe('false');

  tap('Filters');
  expect(mobileButton('Plants').getAttribute('aria-pressed')).toBe('true');

  tap('Albums');
  tap('Scenery');
  await act(async () => {});
  expect(history.location.pathname).toBe('/artwork/album/scenery-loc');

  await act(async () => { history.goBack(); });
  expect(history.location.pathname).toBe('/artwork/filter/subject/subj-flowers');
  await act(async () => { history.goBack(); });
  expect(visibleWork()).toBe(works[1].public_id);
});

it.each(['/artwork/album/plein-air-acrylic', '/artwork/filter/subject/subj-politic'])(
  'restores a direct work link on %s',
  async path => {
    fetchGallery.mockResolvedValue(works);
    renderAt(`${path}?work=art%2Fsecond+%2B+study`);
    await act(async () => {});

    expect(visibleWork()).toBe(works[1].public_id);
    expect(thumbnail(works[1].public_id).classList.contains('selected')).toBe(true);
  }
);

it('tracks thumbnail and arrow selections in history without reloading the gallery', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/plein-air-acrylic');
  await act(async () => {});
  expect(visibleWork()).toBe(works[0].public_id);

  act(() => { thumbnail(works[1].public_id).click(); });
  expect(new URLSearchParams(history.location.search).get('work')).toBe(works[1].public_id);
  act(() => { container.querySelector('button[title="Next Image"]').click(); });
  expect(new URLSearchParams(history.location.search).get('work')).toBe(works[0].public_id);

  act(() => { history.goBack(); });
  expect(visibleWork()).toBe(works[1].public_id);
  act(() => { history.goForward(); });
  expect(visibleWork()).toBe(works[0].public_id);
  expect(fetchGallery).toHaveBeenCalledTimes(1);
});

it('offers the gallery URL when the linked work is missing', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/plein-air-acrylic?work=art%2Fremoved');
  await act(async () => {});

  expect(container.textContent).toContain('Artwork not found in this gallery');
  act(() => { link('Open gallery').click(); });
  expect(history.location.search).toBe('');
  expect(visibleWork()).toBe(works[0].public_id);
});

const pressArrow = (target, key, modifiers = {}) => {
  act(() => {
    target.dispatchEvent(new KeyboardEvent('keydown', {
      key, bubbles: true, cancelable: true, ...modifiers
    }));
  });
};

it('navigates with arrow keys before the toolbar receives focus and only advances once on the toolbar', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/plein-air-acrylic');
  await act(async () => {});

  pressArrow(document.body, 'ArrowRight');
  expect(visibleWork()).toBe(works[1].public_id);
  expect(history.length).toBe(2);

  const previous = container.querySelector('.image-detail button[title="Previous Image"]');
  previous.focus();
  pressArrow(previous, 'ArrowLeft');
  expect(visibleWork()).toBe(works[0].public_id);
  expect(history.length).toBe(3);
});

it('leaves modified shortcuts, editable fields and dialogs alone', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/plein-air-acrylic');
  await act(async () => {});

  pressArrow(document.body, 'ArrowRight', { altKey: true });
  const input = document.createElement('input');
  document.body.appendChild(input);
  const dialog = document.createElement('div');
  dialog.setAttribute('role', 'dialog');

  try {
    input.focus();
    pressArrow(input, 'ArrowRight');
    expect(history.length).toBe(1);

    document.body.appendChild(dialog);
    pressArrow(document.body, 'ArrowRight');
    expect(history.length).toBe(1);
  } finally {
    dialog.remove();
    input.remove();
  }
});

it.each(['art/through_a_willow', 'artwork/through_a_willow'])(
  'opens Through a Willow with catalog purchase details from %s',
  async publicId => {
    fetchGallery.mockResolvedValue([{
      public_id: 'artwork/through_a_willow',
      context: { custom: { caption: 'Through a Willow', original: 'sold', price: '999' } }
    }]);
    renderAt(`/artwork/album/plein-air-acrylic?work=${encodeURIComponent(publicId)}`);
    await act(async () => {});

    expect(visibleWork()).toBe('artwork/through_a_willow');
    expect(container.querySelector('.image-info').textContent).toContain('$300');
    expect(container.querySelector('.image-info').textContent).not.toContain('$999');
  }
);

it.each([
  ['artwork/pride-24', 'Front', 'outlines a heart'],
  ['artwork/pride-24_IN', 'Inside', 'white calligraphic letters'],
  ['artwork/pride-24_BK', 'Back', 'rainbow-colored diamond']
])('shows the shared Pride 2024 description and the alt text for %s', async (publicId, label, alt) => {
  fetchGallery.mockResolvedValue([{ public_id: publicId }]);
  renderAt(`/artwork/album/cards?work=${encodeURIComponent(publicId)}`);
  await act(async () => {});

  expect(visibleWork()).toBe(publicId);
  expect(container.querySelector('.image-detail [data-public-id]').alt).toContain(alt);
  const details = container.querySelector('.image-info');
  expect(details.textContent).toContain(label);
  expect(details.textContent).toContain('The card uses the same six rainbow colors across three faces.');
  expect(details.textContent).toContain('Visual style');
});

it.each(Object.entries(archiveAliases))(
  'resolves Archive links for %s and %s before and after the rename',
  async (oldId, newId) => {
    for (const deliveredId of [oldId, newId]) {
      fetchGallery.mockResolvedValue([{ public_id: deliveredId }]);

      for (const requestedId of [oldId, newId]) {
        renderAt(`/artwork/album/archive?work=${encodeURIComponent(requestedId)}`);
        await act(async () => {});
        expect(visibleWork()).toBe(deliveredId);
      }
    }
  }
);

it.each([
  ['art/fathers-24_v1', 'silhouetted in grass'],
  ['art/fathers-24_IN', 'blackletter-style lettering']
])('shows the Father’s Day card description and face alt text for %s', async (publicId, alt) => {
  const movedId = publicId.replace('art/', 'artwork/');
  fetchGallery.mockResolvedValue([{ public_id: movedId }]);
  renderAt(`/artwork/album/stencil?work=${encodeURIComponent(publicId)}`);
  await act(async () => {});

  expect(visibleWork()).toBe(movedId);
  expect(container.querySelector('.image-detail img').alt).toContain(alt);
  const details = container.querySelector('.image-info');
  expect(details.textContent).toContain('Father’s Day 2024');
  expect(details.textContent).toContain('an adult and child stand side by side');
});

it.each([...cardMigrationBatch, ...cardMigrationBatch2])('resolves both IDs for each face of $title before and after moving', async card => {
  const album = ['mothers-day-2024', 'eclipse-2024', 'resist-2025'].includes(card.id) ? 'stencil' : 'cards';
  for (const face of card.images) {
    const ids = [...face.legacyPublicIds, face.publicId];
    for (const deliveredId of ids) {
      fetchGallery.mockResolvedValue([{ public_id: deliveredId }]);
      for (const requestedId of ids) {
        renderAt(`/artwork/album/${album}?work=${encodeURIComponent(requestedId)}`);
        await act(async () => {});
        expect(visibleWork()).toBe(deliveredId);
        const details = container.querySelector('.image-info');
        expect(details.textContent).toContain(face.label);
        if (face.variantLabel) expect(details.textContent).toContain(face.variantLabel);
        expect(Boolean(details.querySelector('a'))).toBe(Boolean(face.purchase?.printReference));
      }
    }
  }
});

it('uses the configured artwork IDs for the overview and album picker covers', async () => {
  const expected = albums.map(album => album.thumbnail);
  expect(expected.every(id => id.startsWith('artwork/'))).toBe(true);

  const covers = selector => Array.from(container.querySelectorAll(selector), image => image.dataset.publicId);
  expect(covers('.album-overview .album-cover img')).toEqual(expected);

  fetchGallery.mockResolvedValue([]);
  renderAt('/artwork/album/plein-air-acrylic');
  await act(async () => {});
  expect(covers('.album-bar .album-btn img')).toEqual(expected);
});

it('shows structured metadata for a newly ingested work in the gallery and detail', async () => {
  const work = {
    public_id: 'artwork/coaster-silver-k-2026',
    width: 2319, height: 2389,
    metadata: [
      { external_id: 'metaTitle', value: 'Silver K' },
      { external_id: 'metaCaption', value: 'Silver-colored blackletter K' },
      { external_id: 'metaMedium', value: 'Metallic leaf on slate' },
      { external_id: 'metaDimensionNotes', value: '4" x 4"' },
      { external_id: 'metaCompletionYear', value: 2026 }
    ]
  };
  fetchGallery.mockResolvedValue([work]);
  renderAt('/artwork/filter/subject/subj-text');
  await act(async () => {});
  const detail = container.querySelector('.image-info');
  expect(detail.querySelector('.title').textContent).toBe('Silver K');
  expect(detail.textContent).toContain('Silver-colored blackletter K');
  expect(detail.querySelector('.material-field').textContent).toContain('Metallic leaf on slate, 4" x 4"');
  expect(detail.querySelector('.year-field').textContent).toContain('2026');
  expect(thumbnail(work.public_id).title).toBe('Silver K');
});
