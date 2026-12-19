import React from 'react';
import PropTypes from 'prop-types';
import { Image, Transformation } from 'cloudinary-react';
import Container from 'react-bootstrap/Container';
import { defaultImg } from '../../utils/cloudinaryApi';
import { getArtworkProperty } from '../../utils/imageContext';
import classNames from 'classnames';
// import { withContentRect } from 'react-measure';


import './gallery.scss';

const ThumbGallery = props => {
  const { galleryImages, selectThumbnail, imageIndex, asButtons } = props;

  return (
    <Container className="gallery">
      {galleryImages.map((thumb, index) => {
        const title = getArtworkProperty(thumb, 'title');
        const image = (
          <Image key={thumb.public_id}
            className={classNames('responsive', 'thumbnail', { selected: index === imageIndex })}
            title={title}
            publicId={thumb.public_id}
            width={props.thumbSize}
            height={props.thumbSize}
            alt={asButtons ? '' : undefined}
            loading={asButtons ? 'lazy' : undefined}
            onClick={asButtons ? undefined : () => selectThumbnail(index)} >
            <Transformation height={props.thumbSize} width={props.thumbSize} crop="fill" />
            <Transformation defaultImage={defaultImg} />
          </Image>
        );
        if (!asButtons) return image;

        return (
          <button key={thumb.public_id} type="button" aria-label={`${index + 1}. ${title || 'Artwork'}`}
            aria-current={index === imageIndex ? 'true' : undefined}
            onClick={() => selectThumbnail(index)}>
            {image}
          </button>
        );
      })}
    </Container>
  )
}

ThumbGallery.propTypes = {
  asButtons: PropTypes.bool,
  /**
   * the image array (results of fetchGallery)
   */
  galleryImages: PropTypes.array.isRequired,
  /**
   * what to do when image is selected
   */
  selectThumbnail: PropTypes.func.isRequired,
  /**
   * thumbnail size
   */
  thumbSize: PropTypes.number,
  /**
   * index
   */
  imageIndex: PropTypes.number,
  /**
   * maximum height, in vh
   * (used to be in CSS)
   */
  maxHeight: PropTypes.number
}

ThumbGallery.defaultProps = {
  galleryImages: [],
  thumbSize: 100,
  imageIndex: 0
}

// export default withStacking(ThumbGallery);
export default ThumbGallery;
