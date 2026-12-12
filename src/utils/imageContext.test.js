import { getArtworkProperty, loadImageProps } from './imageContext';
import { sortGallery } from './imageApi';

const metadata = fields => Object.entries(fields).map(([external_id, value]) => ({ external_id, value }));
const image = (fields = {}, legacy = {}, publicId = 'artwork/example') => ({
  public_id: publicId,
  metadata: metadata(fields),
  context: { custom: legacy }
});

it('displays a newly ingested artwork with no contextual metadata', () => {
  const coaster = image({
    metaTitle: 'Silver K', metaCaption: 'Silver leaf on slate',
    metaMedium: 'Metallic leaf on slate', metaDimensionNotes: '4" x 4"',
    metaCompletionYear: 2026, metaDateCompleted: '2026-12-09'
  });
  delete coaster.context;
  expect(loadImageProps(coaster)).toMatchObject({
    hasContext: true, title: 'Silver K', description: 'Silver leaf on slate',
    medium: 'Metallic leaf on slate', size: '4" x 4"', materialInfo: true,
    year: 2026, completed: '2026-12-09', forSale: false, forPrint: false
  });
});

it('prefers populated structured fields but falls back when they are missing or blank', () => {
  const work = image({ metaTitle: 'New title', metaLocation: '', metaOrigPrice: 0 },
    { caption: 'Old title', location: 'Boston', price: '99', year: '2016' });
  expect(getArtworkProperty(work, 'title')).toBe('New title');
  expect(getArtworkProperty(work, 'location')).toBe('Boston');
  expect(getArtworkProperty(work, 'price')).toBe(0);
  expect(getArtworkProperty(work, 'year')).toBe('2016');
  expect(getArtworkProperty(work, 'medium', 'Unknown')).toBe('Unknown');
});

it('does not resurrect an original explicitly unavailable in structured metadata', () => {
  const work = image({
    metaAvailability: [{ external_id: 'zop4nbylga0wotbvbq3d', value: 'products' }],
    metaPrintReference: 'autumn-woods'
  }, { original: 'available', price: '200' });
  expect(loadImageProps(work)).toMatchObject({ forSale: false, forPrint: true, productKey: 'autumn-woods' });
});

it('uses typed availability and purchase values, and falls back on legacy-only works', () => {
  const work = image({
    metaAvailability: [{ external_id: '0001', value: 'original' }],
    metaOrigPrice: 200, metaGeotag: '42.3,-71.2', metaKey: 'midwinter'
  });
  expect(loadImageProps(work)).toMatchObject({ forSale: true, price: 200, productLookup: 'midwinter' });
  expect(getArtworkProperty(work, 'geotag')).toBe('42.3,-71.2');
  expect(loadImageProps(image({}, { original: 'available', faa: 'old', price: '25' })))
    .toMatchObject({ forSale: true, forPrint: true, productKey: 'old', price: '25' });
});

it('keeps local catalog title and purchase information authoritative everywhere', () => {
  const work = image({ metaTitle: 'Other title', metaOrigPrice: 99, metaPrintReference: 'wrong', metaAvailability: [] },
    { caption: 'Legacy title', original: 'unavailable' }, 'artwork/through_a_willow');
  expect(getArtworkProperty(work, 'title')).toBe('Through a Willow');
  expect(loadImageProps(work)).toMatchObject({
    title: 'Through a Willow', forSale: true, price: 300, productKey: 'through-a-willow'
  });
});

it('sorts mixed galleries by the same resolved title, date and year that are displayed', () => {
  const first = image({ metaTitle: 'Alpha', metaCompletionYear: 2019, metaDateCompleted: '2019-02-01' }, { caption: 'Zulu', year: '2026' }, 'artwork/alpha');
  const second = image({}, { caption: 'Beta', year: '2020', completed: '2020-01-01' }, 'artwork/beta');
  for (const sortField of ['.caption', '.year', '.completed']) {
    expect(sortGallery({ sortField }, [second, first])).toEqual([first, second]);
  }
});

it('respects explicit empty availability, but falls back when structured availability is absent', () => {
  expect(getArtworkProperty(image({ metaAvailability: [] }, { original: 'available' }), 'originalAvailable')).toBe(false);
  expect(getArtworkProperty(image({}, { original: 'available' }), 'originalAvailable')).toBe(true);
  expect(getArtworkProperty(null, 'title', 'Untitled')).toBe('Untitled');
});
