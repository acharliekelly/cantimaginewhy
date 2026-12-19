import React, { useEffect, useState } from 'react';
import { CloudinaryContext } from 'cloudinary-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { albums } from '../../config/albums';
import { cloudName, fetchGallery } from '../../utils/cloudinaryApi';
import { sortGallery } from '../../utils/imageApi';
import { getArtworkProperty } from '../../utils/imageContext';
import GalleryBrowser from '.';

const BrowserPreview = () => {
  const [selection, setSelection] = useState({ album: albums[0] });
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const gallery = selection.album || selection.option;

  useEffect(() => {
    let active = true;
    fetchGallery(gallery.tag)
      .then(resources => {
        if (active) setResult({ images: sortGallery(gallery, resources) });
      })
      .catch(() => {
        if (active) setResult({ images: [], failed: true });
      });
    return () => { active = false; };
  }, [gallery]);

  const select = next => {
    if ((next.album || next.option) === gallery) return;
    setResult(null);
    setIndex(0);
    setSelection(next);
  };

  const images = result?.images || [];
  let status = 'Loading…';
  if (result?.failed) status = 'Could not load gallery';
  else if (images.length) status = getArtworkProperty(images[index], 'title', 'Artwork') +
    ` · ${index + 1} of ${images.length}`;
  else if (result) status = 'No artwork found';

  return (
    <CloudinaryContext cloudName={cloudName} secure>
      <main style={{
        display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto',
        width: 'min(100%, 320px)', height: '100dvh', margin: 'auto'
      }}>
        <GalleryBrowser selection={selection} onSelect={select} galleryImages={images}
          imageIndex={index} selectThumbnail={setIndex} />
        <div role="status" className="border-top p-2 small">{gallery.name} · {status}</div>
      </main>
    </CloudinaryContext>
  );
};

export default {
  title: 'Gallery Browser',
  component: GalleryBrowser,
  parameters: { layout: 'fullscreen' }
};

export const AlbumsAndFilters = { render: () => <BrowserPreview /> };
