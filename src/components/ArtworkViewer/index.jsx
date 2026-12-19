import React from 'react';
import PropTypes from 'prop-types';
import Button from 'react-bootstrap/Button';
import { findCatalogImage } from '../../catalog';
import { zoomImageSrc } from '../../utils/cloudinaryApi';
import { getArtworkProperty } from '../../utils/imageContext';
import './viewer.css';

const ArtworkViewer = ({ image, index, total, onPrevious, onNext, loadingLabel }) => {
  if (!image && !loadingLabel) return null;

  const alt = findCatalogImage(image?.public_id)?.image.altText ||
    getArtworkProperty(image, 'title', 'Artwork');

  return (
    <div className="artwork-viewer">
      {loadingLabel ? (
        <div role="status">{loadingLabel}</div>
      ) : (
        <>
          <img src={zoomImageSrc(image)} alt={alt} />
          <nav aria-label="Artwork navigation">
            <Button variant="light" disabled={total < 2} onClick={onPrevious}>
              <span aria-hidden="true">←</span> Previous
            </Button>
            <span aria-live="polite" aria-atomic="true">{index + 1} of {total}</span>
            <Button variant="light" disabled={total < 2} onClick={onNext}>
              Next <span aria-hidden="true">→</span>
            </Button>
          </nav>
        </>
      )}
    </div>
  );
};

ArtworkViewer.propTypes = {
  image: PropTypes.shape({ public_id: PropTypes.string.isRequired }),
  index: PropTypes.number,
  total: PropTypes.number,
  onPrevious: PropTypes.func,
  onNext: PropTypes.func,
  loadingLabel: PropTypes.string
};

export default ArtworkViewer;
