import React, { useRef } from 'react';
import GalleryAbout from '../GalleryBrowser/GalleryAbout';
import ThumbGallery from '../ThumbGallery';

const MobileGallery = ({ selection, galleryImages, imageIndex, selectThumbnail }) => {
  const summary = useRef(null);

  const revealSelection = event => {
    const panel = event.currentTarget;
    if (panel.open) {
      panel.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: 'nearest' });
    }
  };

  const choose = index => {
    summary.current.closest('details').open = false;
    summary.current.focus({ preventScroll: true });
    selectThumbnail(index);
  };

  return (
    <div className="mobile-gallery">
      <details onToggle={revealSelection}>
        <summary ref={summary}>Gallery ({galleryImages.length})</summary>
        <ThumbGallery asButtons galleryImages={galleryImages} imageIndex={imageIndex}
          selectThumbnail={choose} thumbSize={300} />
      </details>
      <GalleryAbout album={selection.album} option={selection.option} />
    </div>
  );
};

export default MobileGallery;
