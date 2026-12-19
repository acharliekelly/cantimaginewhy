import React, { useEffect, useRef, useState } from 'react';
import GalleryBrowser from '../GalleryBrowser';
import ArtworkViewer from '../ArtworkViewer';
import ArtworkInformation from '../ArtworkInformation';
import './layout.css';

const ArtworkLayout = ({
  selection, onSelect, galleryImages, imageIndex, selectThumbnail,
  onPrevious, onNext, loadingLabel, feedback
}) => {
  const [galleryOpen, setGalleryOpen] = useState(true);
  const [infoOpen, setInfoOpen] = useState(true);
  const image = galleryImages[imageIndex];
  const { album, category, option } = selection;
  const gallery = useRef(null);
  const lastRevealed = useRef(null);

  // Preserve manual scrolling unless the selected artwork changed.
  useEffect(() => {
    if (!galleryOpen || lastRevealed.current === image) return;
    lastRevealed.current = image;
    gallery.current.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: 'nearest' });
  }, [galleryOpen, image]);

  return (
    <div className="artwork-layout">
      <div className="artwork-layout-toolbar">
        <button type="button" aria-controls="artwork-gallery" aria-expanded={galleryOpen}
          onClick={() => setGalleryOpen(!galleryOpen)}>
          {galleryOpen ? 'Hide gallery' : 'Show gallery'}
        </button>
        <span>{[album ? 'Album' : category?.name, album?.name || option?.name].filter(Boolean).join(' · ')}</span>
        <button type="button" aria-controls="artwork-info" aria-expanded={infoOpen}
          onClick={() => setInfoOpen(!infoOpen)}>
          {infoOpen ? 'Hide info' : 'Show info'}
        </button>
      </div>
      <div className="artwork-layout-columns">
        <div id="artwork-gallery" ref={gallery} hidden={!galleryOpen}>
          <GalleryBrowser selection={selection} onSelect={onSelect} galleryImages={galleryImages}
            imageIndex={imageIndex} selectThumbnail={selectThumbnail} />
        </div>
        <div className="artwork-layout-center">
          {feedback}
          <ArtworkViewer image={image} index={imageIndex} total={galleryImages.length}
            onPrevious={onPrevious} onNext={onNext} loadingLabel={loadingLabel} />
        </div>
        <div id="artwork-info" hidden={!infoOpen}>
          <ArtworkInformation image={image} />
        </div>
      </div>
    </div>
  );
};

export default ArtworkLayout;
