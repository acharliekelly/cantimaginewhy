import { fetchGallery, getImageSrc, zoomImageSrc } from './cloudinaryApi';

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
