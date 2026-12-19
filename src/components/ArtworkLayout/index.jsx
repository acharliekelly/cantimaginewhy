import React, { useEffect, useRef, useState } from 'react';
import GalleryBrowser from '../GalleryBrowser';
import ArtworkViewer from '../ArtworkViewer';
import ArtworkInformation from '../ArtworkInformation';
import MobileGalleryNav from '../Navs/MobileGalleryNav';
import MobileGallery from './MobileGallery';
import { albums } from '../../config/albums';
import { filters } from '../../config/filters';
import './layout.css';

const mobileQuery = '(max-width: 991.98px)';

const ArtworkLayout = ({
  selection, onSelect, galleryImages, imageIndex, selectThumbnail,
  onPrevious, onNext, loadingLabel, feedback, overviewLinks
}) => {
  const [galleryOpen, setGalleryOpen] = useState(true);
  const [infoOpen, setInfoOpen] = useState(true);
  const [mobile, setMobile] = useState(() => window.matchMedia?.(mobileQuery).matches ?? false);
  const image = galleryImages[imageIndex];
  const { album, category, option } = selection;
  const gallery = useRef(null);
  const viewer = useRef(null);
  const lastRevealed = useRef(null);

  const selectMobileThumbnail = index => {
    selectThumbnail(index);
    viewer.current.scrollIntoView?.({ block: 'nearest' });
  };

  useEffect(() => {
    const query = window.matchMedia?.(mobileQuery);
    if (!query) return;
    const update = event => setMobile(event.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Preserve manual scrolling unless the selected artwork changed.
  useEffect(() => {
    if (mobile || !galleryOpen || lastRevealed.current === image) return;
    lastRevealed.current = image;
    gallery.current.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: 'nearest' });
  }, [mobile, galleryOpen, image]);

  return (
    <div className="artwork-layout">
      {mobile && (
        <MobileGalleryNav albums={albums} filters={filters} selection={selection} onSelect={onSelect}>
          {overviewLinks}
        </MobileGalleryNav>
      )}
      <div className="artwork-layout-toolbar" hidden={mobile}>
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
        <div id="artwork-gallery" ref={gallery} hidden={mobile || !galleryOpen}>
          <GalleryBrowser selection={selection} onSelect={onSelect} galleryImages={galleryImages}
            imageIndex={imageIndex} selectThumbnail={selectThumbnail}>
            {!mobile && overviewLinks}
          </GalleryBrowser>
        </div>
        <div className="artwork-layout-center" ref={viewer}>
          {feedback}
          <ArtworkViewer image={image} index={imageIndex} total={galleryImages.length}
            onPrevious={onPrevious} onNext={onNext} loadingLabel={loadingLabel} />
        </div>
        <div id="artwork-info" hidden={!mobile && !infoOpen}>
          <ArtworkInformation image={image}>
            {mobile && (
              <MobileGallery selection={selection} galleryImages={galleryImages}
                imageIndex={imageIndex} selectThumbnail={selectMobileThumbnail} />
            )}
          </ArtworkInformation>
        </div>
      </div>
    </div>
  );
};

export default ArtworkLayout;
