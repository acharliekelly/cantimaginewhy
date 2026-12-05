import { fetchGallery, getImageSrc, zoomImageSrc } from './cloudinaryApi';
import albumCoverWatermarks from '../catalog/album-cover-watermarks.json';
import { lookupGeo } from './geoUtils';
import { canonicalImageId } from '../catalog';

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
});

it('requests the Cloudinary tag list and returns its resources', async () => {
  const resources = [{ public_id: 'art/example' }];
  global.fetch.mockResolvedValue({ ok: true, json: async () => ({ resources }) });

  await expect(fetchGallery('favorite')).resolves.toBe(resources);
  expect(global.fetch).toHaveBeenCalledWith(
    'https://res.cloudinary.com/cantimaginewhy/image/list/favorite.json'
  );
});

it('rejects on an HTTP error without reading the response body', async () => {
  const json = jest.fn();
  global.fetch.mockResolvedValue({ ok: false, status: 404, json });

  await expect(fetchGallery('missing')).rejects.toThrow('404');
  expect(json).not.toHaveBeenCalled();
});

it('uses the catalog watermark policy for Through a Willow and keeps the legacy policy elsewhere', () => {
  const publicId = 'artwork/through_a_willow';
  expect(getImageSrc(publicId, 800)).toContain('/l_text:');
  expect(zoomImageSrc({ public_id: publicId, width: 1000, height: 800 })).toContain('/l_text:');
  expect(getImageSrc('art/unmigrated')).toContain('/l_text:');
  expect(getImageSrc('nfs/unmigrated')).not.toContain('/l_text:');
});

it.each(Object.entries(albumCoverWatermarks))('applies the explicit cover watermark policy for %s', (publicId, watermark) => {
  expect(zoomImageSrc({ public_id: publicId, width: 800, height: 600 }).includes('/l_text:')).toBe(watermark);
});

it.each(['a_friday_in_september', 'midwinter'])('keeps the location lookup working for both IDs of %s', name => {
  const oldLocation = lookupGeo(`art/${name}`);
  expect(oldLocation).toBeTruthy();
  expect(lookupGeo(`artwork/${name}`)).toBe(oldLocation);
});

it.each([
  ['art/salisbury-pond_2011', 'artwork/salisbury-pond_2011'],
  ['art/salisbury_pond_2011', 'artwork/salisbury-pond_2011'],
  ['nfs/salisbury_pond_2011', 'artwork/salisbury-pond_2011'],
  ['art/salisbury-pond-2015', 'artwork/salisbury-pond_2015'],
  ['artwork/salisbury-pond-2015', 'artwork/salisbury-pond_2015'],
])('resolves the historical Salisbury Pond ID %s', (oldId, newId) => {
  expect(canonicalImageId(oldId)).toBe(newId);
  expect(lookupGeo(newId)).toBe('42.277519,-71.808320');
  expect(lookupGeo(oldId)).toBe(lookupGeo(newId));
});

it.each([
  ['art/esplanade-sunset_2018', 'artwork/esplanade-sunset_2018', true],
  ['art/fun-with-dots_2017', 'artwork/fun-with-dots_2017', true],
  ['nfs/the_cliffs', 'artwork/the_cliffs', false],
  ['nfs/winthrop-square', 'artwork/winthrop-square', false],
  ['nfs/winter-yosemite', 'artwork/winter-yosemite', false],
  ['art/amo_odi', 'artwork/amo_odi_2010', true],
  ['nfs/amo_odi', 'artwork/amo_odi_2020', false],
  ['art/knotwork_square_2', 'artwork/knotwork_square_2', true],
  ['nfs/winter-house', 'artwork/winter-house', false],
  ['nfs/winter-village', 'artwork/winter-village', false],
])('preserves cover behavior and legacy links for %s', (oldId, newId, watermark) => {
  expect(canonicalImageId(oldId)).toBe(newId);
  expect(getImageSrc(oldId).includes('/l_text:')).toBe(watermark);
  expect(getImageSrc(newId).includes('/l_text:')).toBe(watermark);
  expect(lookupGeo(newId)).toEqual(lookupGeo(oldId));
});
