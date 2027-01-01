import React, { useLayoutEffect, useRef, useState } from 'react';
import { getExplanation } from '../../utils/tagUtils';

const GalleryAbout = ({ album, option }) => {
  const item = album || option;
  const explanation = album && getExplanation(album);
  const line = useRef(null);
  const [fits, setFits] = useState(false);
  const canInline = item?.description && !explanation;

  useLayoutEffect(() => {
    const container = line.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const text = container.firstElementChild;
    const measure = () => {
      const width = container.getBoundingClientRect().width;
      setFits(width > 0 && text.getBoundingClientRect().width <= width);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(text);
    return () => observer.disconnect();
  }, [canInline, item?.name, item?.description]);

  if (!item?.description && !explanation) return null;

  return (
    <div className="gallery-about">
      {canInline && (
        <div className="gallery-description" ref={line} aria-hidden={fits ? undefined : true}>
          <span><strong>{item.name}:</strong> {item.description}</span>
        </div>
      )}
      {!(canInline && fits) && (
        <details key={item.tag}>
          <summary>{album ? 'About album' : 'About filter'}</summary>
          {item.description && <p>{item.description}</p>}
          {explanation && <p>{explanation}</p>}
        </details>
      )}
    </div>
  );
};

export default GalleryAbout;
