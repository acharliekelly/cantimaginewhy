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
  zoomImageSrc: image => image.public_id,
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
const originalMatchMedia = window.matchMedia;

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
  window.matchMedia = originalMatchMedia;
});

const link = name => Array.from(container.querySelectorAll('a'))
  .find(element => element.textContent.includes(name));

const button = name => Array.from(container.querySelectorAll('button'))
  .find(element => element.textContent.includes(name));

const selectValue = value => {
  const select = container.querySelector('.gallery-browser select');
  select.value = value;
  select.dispatchEvent(new Event('change', { bubbles: true }));
};
const filterButton = label => Array.from(container.querySelectorAll('.filter-options button'))
  .find(element => element.textContent === label);
const tab = label => Array.from(container.querySelectorAll('[role="tab"]'))
  .find(element => element.textContent === label);

it('shows album covers before fetching and returns to them from a gallery', async () => {
  expect(fetchGallery).not.toHaveBeenCalled();
  expect(link('Landscapes').getAttribute('href')).toBe('/artwork/album/landscapes');
  fetchGallery.mockResolvedValue([]);

  await act(async () => { link('Landscapes').click(); });
  expect(fetchGallery).toHaveBeenCalledWith('landscapes');
  expect(container.querySelector('.album-overview')).toBeNull();

  const overviewLink = link('All albums');
  expect(overviewLink.getAttribute('href')).toBe('/artwork');
  expect(link('All filters').getAttribute('href')).toBe('/artwork/filter');

  act(() => { overviewLink.click(); });
  expect(container.querySelector('.album-overview')).not.toBeNull();
});

it('loads a direct album link and follows Back and Forward', async () => {
  fetchGallery.mockResolvedValue([]);

  renderAt('/artwork/album/landscapes');
  await act(async () => {});
  expect(container.querySelector('.gallery-browser select').value).toBe('landscapes');

  await act(async () => { selectValue('name-art'); });
  expect(fetchGallery).toHaveBeenLastCalledWith('name-art');

  await act(async () => { history.goBack(); });
  expect(fetchGallery).toHaveBeenLastCalledWith('landscapes');

  await act(async () => { history.goForward(); });
  expect(fetchGallery).toHaveBeenLastCalledWith('name-art');
});

it('retries a failed album without leaving its URL', async () => {
  fetchGallery.mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce([]);

  await act(async () => { link('Landscapes').click(); });
  expect(container.querySelector('[role="alert"]').textContent).toContain('Landscapes');
  expect(container.querySelector('.artwork-viewer')).toBeNull();

  await act(async () => { button('Retry').click(); });
  expect(history.location.pathname).toBe('/artwork/album/landscapes');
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

  act(() => { link('Landscapes').click(); });
  expect(container.querySelector('.artwork-viewer [role="status"]').textContent).toContain('Loading Landscapes');
  expect(container.querySelector('.artwork-viewer img')).toBeNull();

  await act(async () => { selectValue('name-art'); });
  await act(async () => { finishFirstRequest([]); });
  expect(container.querySelector('[role="status"]').textContent).toContain('Name Art');
  expect(container.querySelector('.artwork-viewer')).toBeNull();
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

  expect(overview.querySelector('[href="/artwork/filter/location"] svg').getAttribute('data-icon'))
    .toBe('map-marker-alt');
  act(() => { link('Location').click(); });
  expect(container.querySelector('.filter-options').open).toBe(true);
  expect(history.location.pathname).toBe('/artwork/filter/location');
  expect(fetchGallery).not.toHaveBeenCalled();

  fetchGallery.mockResolvedValue([]);
  await act(async () => { filterButton('Boston').click(); });
  expect(history.location.pathname).toBe('/artwork/filter/location/downtown-boston');
  expect(fetchGallery).toHaveBeenCalledWith('downtown-boston');

  expect(container.querySelector('.gallery-browser select').value).toBe('location');
  expect(filterButton('Boston').getAttribute('aria-pressed')).toBe('true');
  const allFilters = link('All filters');
  expect(allFilters.getAttribute('href')).toBe('/artwork/filter');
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
  const category = () => container.querySelector('.gallery-browser select').value;
  expect(category()).toBe('subject');
  expect(filterButton('Political').getAttribute('aria-pressed')).toBe('true');

  act(() => { selectValue('medium'); });
  expect(category()).toBe('medium');
  expect(history.location.pathname).toBe('/artwork/filter/subject/subj-politic');
  expect(fetchGallery).toHaveBeenCalledTimes(1);
  await act(async () => { filterButton('Graphite').click(); });
  expect(history.location.pathname).toBe('/artwork/filter/medium/graphite');
  expect(fetchGallery).toHaveBeenLastCalledWith('graphite');

  await act(async () => { history.goBack(); });
  expect(filterButton('Political').getAttribute('aria-pressed')).toBe('true');
  expect(fetchGallery).toHaveBeenLastCalledWith('subj-politic');

  await act(async () => { history.goForward(); });
  expect(category()).toBe('medium');
  expect(filterButton('Graphite').getAttribute('aria-pressed')).toBe('true');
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
  { public_id: 'art/first', context: { custom: { completed: '2025', year: '2025', caption: 'First' } } },
  { public_id: 'art/second + study', context: { custom: { completed: '2024', year: '2024', caption: 'Second' } } }
];
const visibleWork = () => container.querySelector('.artwork-viewer img')?.getAttribute('src');
const thumbnail = id => Array.from(container.querySelectorAll('.gallery .thumbnail'))
  .find(element => element.dataset.publicId === id);

it('uses mobile gallery choices to navigate and restores the linked work on Back', async () => {
  window.matchMedia = () => ({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() });
  const albumUrl = '/artwork/album/landscapes?work=art%2Fsecond+%2B+study';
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
  tap('Landscapes');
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
  tap('Name Art');
  await act(async () => {});
  expect(history.location.pathname).toBe('/artwork/album/name-art');

  await act(async () => { history.goBack(); });
  expect(history.location.pathname).toBe('/artwork/filter/subject/subj-flowers');
  await act(async () => { history.goBack(); });
  expect(visibleWork()).toBe(works[1].public_id);
});

it.each(['/artwork/album/landscapes', '/artwork/filter/subject/subj-politic'])(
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
  renderAt('/artwork/album/landscapes');
  await act(async () => {});
  expect(visibleWork()).toBe(works[0].public_id);

  act(() => { thumbnail(works[1].public_id).click(); });
  expect(new URLSearchParams(history.location.search).get('work')).toBe(works[1].public_id);
  act(() => { container.querySelector('.artwork-viewer button:last-child').click(); });
  expect(new URLSearchParams(history.location.search).get('work')).toBe(works[0].public_id);

  act(() => { history.goBack(); });
  expect(visibleWork()).toBe(works[1].public_id);
  act(() => { history.goForward(); });
  expect(visibleWork()).toBe(works[0].public_id);
  expect(fetchGallery).toHaveBeenCalledTimes(1);
});

it('offers the gallery URL when the linked work is missing', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/landscapes?work=art%2Fremoved');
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
  renderAt('/artwork/album/landscapes');
  await act(async () => {});

  pressArrow(document.body, 'ArrowRight');
  expect(visibleWork()).toBe(works[1].public_id);
  expect(history.length).toBe(2);

  const previous = container.querySelector('.artwork-viewer button:first-child');
  previous.focus();
  pressArrow(previous, 'ArrowLeft');
  expect(visibleWork()).toBe(works[0].public_id);
  expect(history.length).toBe(3);
});

it('leaves tab navigation and filter choices independent of artwork navigation', async () => {
  fetchGallery.mockResolvedValue([{ ...works[0], context: { custom: { year: '2025', alt: 'Caption', geotag: '42,-71' } } }, works[1]]);
  renderAt('/artwork/album/landscapes');
  await act(async () => {});
  pressArrow(container.querySelector('select'), 'ArrowRight');
  pressArrow(tab('Details'), 'ArrowRight');
  expect(history.length).toBe(1);
  expect(visibleWork()).toBe(works[0].public_id);
});

it('leaves modified shortcuts, editable fields and dialogs alone', async () => {
  fetchGallery.mockResolvedValue(works);
  renderAt('/artwork/album/landscapes');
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
    renderAt(`/artwork/album/landscapes?work=${encodeURIComponent(publicId)}`);
    await act(async () => {});

    expect(visibleWork()).toBe('artwork/through_a_willow');
    expect(container.querySelector('.artwork-information').textContent).toContain('$300');
    expect(container.querySelector('.artwork-information').textContent).not.toContain('$999');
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
  expect(container.querySelector('.artwork-viewer img').alt).toContain(alt);
  const details = container.querySelector('.artwork-information');
  expect(details.textContent).toContain(label);
  expect(details.textContent).toContain('The card uses the same six rainbow colors across three faces.');
  expect(details.textContent).toContain('Visual style');
});

it.each(Object.entries(archiveAliases))(
  'resolves artwork aliases %s and %s before and after the rename',
  async (oldId, newId) => {
    // The mocked gallery can return either ID regardless of Archive visibility.
    const galleryPath = `/artwork/album/${albums[0].tag}`;
    for (const deliveredId of [oldId, newId]) {
      fetchGallery.mockResolvedValue([{ public_id: deliveredId }]);

      for (const requestedId of [oldId, newId]) {
        renderAt(`${galleryPath}?work=${encodeURIComponent(requestedId)}`);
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
  expect(container.querySelector('.artwork-viewer img').alt).toContain(alt);
  const details = container.querySelector('.artwork-information');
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
        const details = container.querySelector('.artwork-information');
        expect(details.textContent).toContain(face.label);
        if (face.variantLabel) expect(details.textContent).toContain(face.variantLabel);
        expect(Boolean(details.querySelector('.product-btn'))).toBe(Boolean(face.purchase?.printReference));
      }
    }
  }
});

it('uses the configured artwork IDs for the overview and configured tags for the album picker', async () => {
  const expected = albums.map(album => album.thumbnail);
  expect(expected.every(id => id.startsWith('artwork/'))).toBe(true);

  const covers = selector => Array.from(container.querySelectorAll(selector), image => image.dataset.publicId);
  expect(covers('.album-overview .album-cover img')).toEqual(expected);

  fetchGallery.mockResolvedValue([]);
  renderAt('/artwork/album/landscapes');
  await act(async () => {});
  const choices = container.querySelectorAll('.gallery-browser select option:not(:disabled)');
  expect(Array.from(choices, choice => choice.value)).toEqual(albums.map(album => album.tag));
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
  const detail = container.querySelector('.artwork-information');
  expect(detail.querySelector('h2').textContent).toBe('Silver K');
  expect(detail.textContent).toContain('Silver-colored blackletter K');
  expect(detail.querySelector('.artwork-materials').textContent).toContain('Metallic leaf on slate · 4" x 4"');
  expect(detail.querySelector('.artwork-materials').textContent).toContain('2026');
  expect(thumbnail(work.public_id).title).toBe('Silver K');
});

describe('Artistic Process', () => {
  const works = ['first', 'second', 'third'].map(key => ({
    public_id: 'artwork/' + key, context: { custom: { key } }
  }));
  const photos = [
    { public_id: 'photos/onsite-first-1' },
    { public_id: 'photos/onsite-first-2' },
    { public_id: 'photos/onsite-second-1' }
  ];
  const currentPhoto = () => container.querySelector('.process-photo img')?.getAttribute('src');
  const openFirst = async () => {
    renderAt('/artwork/album/landscapes?work=artwork%2Ffirst');
    await act(async () => {});
  };

  it('requests the series once and hides the panel when there are no matches', async () => {
    fetchGallery.mockResolvedValueOnce(works).mockResolvedValue([]);
    await openFirst();
    expect(tab('Process')).toBeUndefined();
    expect(fetchGallery.mock.calls).toEqual([['landscapes'], ['onsite']]);
  });

  it('keeps the main artwork available when the series request fails', async () => {
    fetchGallery.mockResolvedValueOnce(works).mockRejectedValue(new Error('Offline'));
    await openFirst();
    expect(visibleWork()).toBe('artwork/first');
    expect(tab('Process')).toBeUndefined();
    await act(async () => { thumbnail('artwork/second').click(); });
    expect(visibleWork()).toBe('artwork/second');
  });

  it('starts at the first photo when another work shares the same series', async () => {
    const other = { ...works[0], public_id: 'artwork/other' };
    fetchGallery.mockResolvedValueOnce([works[0], other]).mockResolvedValue(photos);
    await openFirst();
    act(() => { tab('Process').click(); });
    act(() => { container.querySelector('[aria-label="Next process photo"]').click(); });
    expect(currentPhoto()).toBe('photos/onsite-first-2');
    await act(async () => { thumbnail(other.public_id).click(); });
    expect(currentPhoto()).toBe('photos/onsite-first-1');
    expect(fetchGallery.mock.calls).toEqual([['landscapes'], ['onsite']]);
  });

  it('resets photo selection when switching works and ignores late results', async () => {
    let finishThird;
    fetchGallery.mockResolvedValueOnce(works).mockResolvedValue(photos);
    await openFirst();
    act(() => { tab('Process').click(); });
    expect(currentPhoto()).toBe('photos/onsite-first-1');
    pressArrow(container.querySelector('.process-photo'), 'ArrowRight');
    expect(visibleWork()).toBe('artwork/first');
    expect(history.length).toBe(1);
    expect(currentPhoto()).toBe('photos/onsite-first-2');
    await act(async () => { thumbnail('artwork/second').click(); });
    expect(currentPhoto()).toBe('photos/onsite-second-1');

    fetchGallery.mockImplementationOnce(() => new Promise(resolve => { finishThird = resolve; }));
    await act(async () => { thumbnail('artwork/third').click(); });
    expect(tab('Process')).toBeUndefined();
    await act(async () => { thumbnail('artwork/first').click(); });
    await act(async () => { finishThird([]); });
    expect(currentPhoto()).toBe('photos/onsite-first-1');
  });
});

it('links to exactly the configured albums in display order', () => {
  const destinations = Array.from(container.querySelectorAll('.album-cover'), cover => cover.getAttribute('href'));
  expect(destinations).toEqual(albums.map(album => `/artwork/album/${album.tag}`));
});

it('honors Archive visibility for direct artwork bookmarks', async () => {
  const [oldId, publicId] = Object.entries(archiveAliases)[0];
  fetchGallery.mockResolvedValue([{ public_id: publicId }]);
  renderAt(`/artwork/album/archive?work=${encodeURIComponent(oldId)}`);
  await act(async () => {});

  if (albums.some(album => album.tag === 'archive')) {
    expect(fetchGallery).toHaveBeenCalledWith('archive');
    expect(visibleWork()).toBe(publicId);
  } else {
    expect(container.textContent).toContain('Album not found');
    expect(fetchGallery).not.toHaveBeenCalled();
  }
});

it.each([
  ['plein-air-acrylic', 'landscapes'],
  ['scenery-loc', 'landscapes'],
  ['nametag', 'name-art'],
  ['illumination', 'name-art'],
  ['gild', 'lettering-decorative'],
  ['stencil', 'cards']
])('redirects the old %s album to %s without fetching the old tag', async (oldTag, newTag) => {
  fetchGallery.mockResolvedValue([]);
  renderAt('/artwork/album/' + oldTag);
  await act(async () => {});
  expect(history.location.pathname).toBe('/artwork/album/' + newTag);
  expect(fetchGallery).toHaveBeenCalledTimes(1);
  expect(fetchGallery).toHaveBeenCalledWith(newTag);
  expect(history.length).toBe(1);
});

it.each([
  ['scenery-loc', 'artwork/ampersand-front', 'artwork/ampersand-front', 'cards'],
  ['gild', 'artwork/pyramid-quest', 'artwork/pyramid-quest', 'cards'],
  ['gild', 'artwork/edith', 'artwork/edith', 'name-art'],
  ['illumination', 'nfs/celia-castle', 'artwork/celia-castle', 'cards']
])('redirects an old %s link for %s to its assigned album', async (oldTag, requestedId, publicId, newTag) => {
  fetchGallery.mockResolvedValue([{ public_id: publicId }]);
  renderAt('/artwork/album/' + oldTag + '?work=' + encodeURIComponent(requestedId));
  await act(async () => {});
  expect(history.location.pathname).toBe('/artwork/album/' + newTag);
  expect(new URLSearchParams(history.location.search).get('work')).toBe(requestedId);
  expect(visibleWork()).toBe(publicId);
  expect(fetchGallery).toHaveBeenCalledWith(newTag);
});

it.each([['gild', 'gilt'], ['stencil', 'stencil']])(
  'preserves a bookmark to the old Medium filter %s',
  async (oldTag, newTag) => {
    fetchGallery.mockResolvedValue([{ public_id: 'artwork/example' }]);
    renderAt('/artwork/filter/medium/' + oldTag + '?work=artwork%2Fexample');
    await act(async () => {});
    expect(history.location.pathname).toBe('/artwork/filter/style/' + newTag);
    expect(new URLSearchParams(history.location.search).get('work')).toBe('artwork/example');
    expect(fetchGallery).toHaveBeenCalledWith(newTag);
    expect(visibleWork()).toBe('artwork/example');
  }
);

it.each(['gilt','stencil','plein-air','photo-reference','form-coaster','form-name-tag','form-name-plate'])(
  'loads the new style or form filter %s',
  async tag => {
    fetchGallery.mockResolvedValue([]);
    renderAt('/artwork/filter/style/' + tag);
    await act(async () => {});
    expect(fetchGallery).toHaveBeenCalledWith(tag);
    expect(container.textContent).not.toContain('Filter not found');
  }
);
