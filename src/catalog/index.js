import throughAWillow from './through-a-willow.json';

const artworks = [throughAWillow];
const catalogByImage = new Map();

for (const artwork of artworks) {
  for (const image of artwork.images) {
    if (typeof image.watermark !== 'boolean') {
      throw new Error(`Missing watermark policy for ${image.publicId}`);
    }

    for (const id of [image.publicId, ...image.legacyPublicIds]) {
      if (catalogByImage.has(id)) throw new Error(`Duplicate catalog image ID: ${id}`);
      catalogByImage.set(id, { artwork, image });
    }
  }
}

export const findCatalogImage = publicId => catalogByImage.get(publicId);
