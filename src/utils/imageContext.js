import { findCatalogImage } from '../catalog';

// Each entry pairs a stable Cloudinary metadata field ID with its old context key.
const artworkFields = {
  title: ['metaTitle', 'caption'],
  caption: ['metaCaption', 'alt'],
  location: ['metaLocation', 'location'],
  medium: ['metaMedium', 'medium'],
  size: ['metaDimensionNotes', 'size'],
  year: ['metaCompletionYear', 'year'],
  completed: ['metaDateCompleted', 'completed'],
  price: ['metaOrigPrice', 'price'],
  printReference: ['metaPrintReference', 'faa'],
  processKey: ['metaKey', 'key'],
  geotag: ['metaGeotag', 'geotag'],
  galleryOrder: ['metaGalleryOrder', 'alb-order'],
  processReference: ['metaProcessReference', 'ref']
};

const hasValue = value => value !== undefined && value !== null
  && (typeof value !== 'string' || value.trim() !== '');

const structuredValue = (image, fieldId) =>
  Array.isArray(image?.metadata)
    ? image.metadata.find(field => field.external_id === fieldId)?.value
    : undefined;

export const getArtworkProperty = (image, property, defaultValue = '') => {
  const catalog = findCatalogImage(image?.public_id);
  const purchase = catalog?.image.purchase ?? catalog?.artwork.purchase;

  // The catalog owns titles and purchase details for cataloged works.
  if (property === 'title') {
    const title = catalog?.image.title ?? catalog?.artwork.title;
    if (hasValue(title)) return title;
  }
  if (catalog) {
    if (property === 'originalAvailable') return purchase?.originalAvailable === true;
    if (property === 'printReference') return purchase?.printReference ?? defaultValue;
    if (property === 'price') return purchase?.originalPrice ?? defaultValue;
  }

  if (property === 'originalAvailable') {
    const availability = structuredValue(image, 'metaAvailability');
    // An explicit set without the original option is authoritative, even if empty.
    if (Array.isArray(availability)) {
      return availability.some(option => option?.external_id === '0001');
    }
    return image?.context?.custom?.original === 'available';
  }

  const [fieldId, contextKey] = artworkFields[property] || [];
  if (!fieldId) return defaultValue;
  const value = structuredValue(image, fieldId);
  if (hasValue(value)) return value;

  const legacy = image?.context?.custom?.[contextKey];
  return hasValue(legacy) ? legacy : defaultValue;
};

/** Prepare the existing ImageInfo display model from the resolved artwork fields. */
export const loadImageProps = imageObj => {
  const imgId = imageObj.public_id;
  const catalogEntry = findCatalogImage(imgId);
  const artwork = catalogEntry?.artwork;
  const image = catalogEntry?.image;
  const get = (property, fallback) => getArtworkProperty(imageObj, property, fallback);

  const info = {
    id: imgId,
    title: get('title', 'Untitled'),
    description: get('caption'),
    visualDescription: artwork?.description,
    viewLabel: [image?.label, image?.variantLabel].filter(Boolean).join(' · '),
    location: get('location'),
    medium: get('medium'),
    size: get('size'),
    year: get('year'),
    completed: get('completed'),
    forSale: get('originalAvailable'),
    productKey: get('printReference'),
    productLookup: get('processKey', '-'),
    price: get('price', 'NFS')
  };

  info.forPrint = Boolean(info.productKey);
  info.materialInfo = Boolean(info.medium && info.size);
  info.hasContext = Boolean(artwork || imageObj.context?.custom ||
    info.title !== 'Untitled' || info.description || info.location ||
    info.medium || info.size || info.year || info.completed || info.forSale || info.forPrint);
  info.moreInfo = Boolean(info.hasContext &&
    (info.title !== 'Untitled' || info.forSale || info.forPrint) &&
    (info.year || info.description || info.location));
  if (info.completed) info.dateCompleted = new Date(info.completed);

  return info;
};
