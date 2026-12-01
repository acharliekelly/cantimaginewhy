import archiveAliases from './archive-image-aliases.json';
import throughAWillow from './through-a-willow.json';
import pride2024 from './pride-2024.json';
import fathers2024 from './fathers-2024.json';
import cardMigrationBatch from './card-migration-batch.json';
import cardMigrationBatch2 from './card-migration-batch-2.json';

const artworks = [throughAWillow, pride2024, fathers2024, ...cardMigrationBatch, ...cardMigrationBatch2];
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

const archiveIdMap = new Map(Object.entries(archiveAliases));

export const canonicalImageId = publicId =>
  findCatalogImage(publicId)?.image.publicId ?? archiveIdMap.get(publicId) ?? publicId;
