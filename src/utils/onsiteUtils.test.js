import { onsitePhotos, isSeriesExist, getSeriesCount } from './onsiteUtils';
import { fetchGallery } from './cloudinaryApi';

jest.mock('./cloudinaryApi', () => ({ fetchGallery: jest.fn() }));

it('uses the structured process reference before context and filename, with legacy fallback', async () => {
  const structured = {
    public_id: 'photos/onsite-renamed-1',
    metadata: [{ external_id: 'metaProcessReference', value: 'midwinter' }],
    context: { custom: { ref: 'other' } }
  };
  const legacy = { public_id: 'photos/onsite-midwinter-2', context: { custom: { ref: 'midwinter' } } };
  const filenameOnly = { public_id: 'photos/onsite-midwinter-3' };
  const conflicting = {
    public_id: 'photos/onsite-midwinter-4',
    metadata: [{ external_id: 'metaProcessReference', value: 'other' }]
  };
  fetchGallery.mockResolvedValue([structured, legacy, filenameOnly, conflicting]);
  expect(await onsitePhotos('midwinter')).toEqual(expect.arrayContaining([structured, legacy, filenameOnly]));
  expect(await onsitePhotos('midwinter')).toHaveLength(3);
  expect(await onsitePhotos('midwinter', true)).toHaveLength(2);
  expect(await getSeriesCount('midwinter')).toBe(2);
  expect(await isSeriesExist('other')).toBe(true);
});
