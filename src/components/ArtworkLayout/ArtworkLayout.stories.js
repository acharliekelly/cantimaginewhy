import React, { useCallback, useEffect, useState } from 'react';
import { CloudinaryContext } from 'cloudinary-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { albums } from '../../config/albums';
import { cloudName, fetchGallery } from '../../utils/cloudinaryApi';
import { initializeLibrary } from '../../utils/faLibrary';
import { sortGallery } from '../../utils/imageApi';
import ArtworkLayout from '.';

initializeLibrary();

// Stand in for ArtworkPage's URL selection and gallery loading during design review.
const LayoutPreview = () => {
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
  }, [gallery, selection]);

  const select = next => {
    if ((next.album || next.option) === gallery && !result?.failed) return;
    setResult(null);
    setIndex(0);
    setSelection(next);
  };

  const images = result?.images || [];
  const total = images.length;
  const move = useCallback(delta => {
    if (total > 1) setIndex(current => (current + delta + total) % total);
  }, [total]);

  useEffect(() => {
    if (total < 2) return;

    const handleKey = event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.target.closest?.('select, input, textarea, [contenteditable], [role="tablist"]')) return;
      if (document.querySelector('[role="dialog"]')) return;

      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [move, total]);

  let feedback;
  if (result?.failed) {
    feedback = (
      <div role="alert">
        Could not load {gallery.name}.{' '}
        <button type="button" onClick={() => select({ ...selection })}>Retry</button>
      </div>
    );
  } else if (result && !total) {
    feedback = <p role="status">No artwork found in {gallery.name}.</p>;
  }

  return (
    <CloudinaryContext cloudName={cloudName} secure>
      <main style={{ height: '100dvh' }}>
        <ArtworkLayout selection={selection} onSelect={select}
          galleryImages={images} imageIndex={index} selectThumbnail={setIndex}
          onPrevious={() => move(-1)} onNext={() => move(1)}
          loadingLabel={result ? undefined : `Loading ${gallery.name}…`}
          feedback={feedback} />
      </main>
    </CloudinaryContext>
  );
};

export default {
  title: 'Artwork Layout',
  component: ArtworkLayout,
  parameters: { layout: 'fullscreen' }
};

export const Desktop = { name: 'Responsive layout', render: () => <LayoutPreview /> };
