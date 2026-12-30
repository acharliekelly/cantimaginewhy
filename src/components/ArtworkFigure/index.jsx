import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Image, Transformation } from 'cloudinary-react';
import { Link } from 'react-router-dom';
import { canonicalImageId } from '../../catalog';
import { albums } from '../../config/albums';
import { cloudName, fetchGallery, needsWatermark, watermarkTransformation } from '../../utils/cloudinaryApi';
import './style.css';

const ArtworkFigure = ({ publicId, album, width, height, title, caption, align = 'center' }) => {
  const [result, setResult] = useState(null);
  const [failedImage, setFailedImage] = useState(null);
  const valid = Boolean(publicId && title && width > 0 && height > 0 && albums.some(item => item.tag === album));

  useEffect(() => {
    if (!valid) return undefined;
    let active = true;
    fetchGallery(album).then(images => {
      const image = images.find(item => canonicalImageId(item.public_id) === canonicalImageId(publicId));
      if (active) setResult({ album, publicId, image });
    }).catch(() => {
      if (active) setResult({ album, publicId, image: null });
    });
    return () => { active = false; };
  }, [album, publicId, valid]);

  const image = result?.album === album && result?.publicId === publicId && result.image;
  if (!valid || !image || (failedImage?.album === album && failedImage?.publicId === publicId)) return null;

  const imageId = image.public_id;
  const placement = ['left', 'right', 'center'].includes(align) ? align : 'center';
  return (
    <figure className={`artwork-figure artwork-figure--${placement}`}>
      <Link to={{ pathname: `/artwork/album/${album}`, search: `?work=${encodeURIComponent(imageId)}` }}>
        <span className="artwork-figure__image" style={{ aspectRatio: `${width} / ${height}` }}>
          <Image cloudName={cloudName} publicId={imageId} alt={title}
            onError={() => setFailedImage({ album, publicId })}>
            <Transformation width={800} crop="limit" />
            {needsWatermark(imageId) && <Transformation rawTransformation={watermarkTransformation} />}
          </Image>
        </span>
      </Link>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

ArtworkFigure.propTypes = {
  publicId: PropTypes.string.isRequired,
  album: PropTypes.string.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  caption: PropTypes.string,
  align: PropTypes.oneOf(['left', 'right', 'center'])
};

export default ArtworkFigure;
