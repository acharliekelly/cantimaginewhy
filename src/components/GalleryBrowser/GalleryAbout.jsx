import React from 'react';
import { getExplanation } from '../../utils/tagUtils';

const GalleryAbout = ({ album, option }) => {
  const item = album || option;
  const explanation = album && getExplanation(album);
  if (!item?.description && !explanation) return null;

  return (
    <details key={item.tag}>
      <summary>{album ? 'About album' : 'About filter'}</summary>
      {item.description && <p>{item.description}</p>}
      {explanation && <p>{explanation}</p>}
    </details>
  );
};

export default GalleryAbout;
