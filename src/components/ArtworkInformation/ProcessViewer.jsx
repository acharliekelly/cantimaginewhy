import React, { useState } from 'react';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';
import { zoomImageSrc } from '../../utils/cloudinaryApi';
import { getArtworkProperty } from '../../utils/imageContext';

const ProcessViewer = ({ photos, title, photoButton }) => {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const total = photos.length;
  const previous = (index + total - 1) % total;
  const next = (index + 1) % total;
  const src = zoomImageSrc(photos[index]);
  const label = `${title} · Process photo ${index + 1} of ${total}`;

  const handleKey = event => {
    if (zoomed || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    setIndex(event.key === 'ArrowLeft' ? previous : next);
  };

  return (
    <div className="process-viewer" onKeyDown={handleKey}>
      <button ref={photoButton} type="button" className="process-photo" aria-label={`Enlarge ${label}`}
        onClick={() => setZoomed(true)}>
        <img src={src} alt={label} />
      </button>
      <div className="process-controls">
        <button type="button" aria-label="Previous process photo" disabled={total === 1}
          onClick={() => setIndex(previous)}>←</button>
        <span aria-live="polite" aria-atomic="true">{index + 1} of {total}</span>
        <button type="button" aria-label="Next process photo" disabled={total === 1}
          onClick={() => setIndex(next)}>→</button>
      </div>
      {zoomed && (
        <Lightbox
          mainSrc={src}
          nextSrc={total > 1 ? zoomImageSrc(photos[next]) : undefined}
          prevSrc={total > 1 ? zoomImageSrc(photos[previous]) : undefined}
          onMoveNextRequest={() => setIndex(next)}
          onMovePrevRequest={() => setIndex(previous)}
          onCloseRequest={() => setZoomed(false)}
          imageTitle={label}
          imageCaption={getArtworkProperty(photos[index], 'caption')}
          imageCrossOrigin="anonymous"
          discourageDownloads
        />
      )}
    </div>
  );
};

export default ProcessViewer;
