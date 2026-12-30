import React, { useEffect, useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { fetchGallery } from '../../utils/cloudinaryApi';
import ArtworkFigure from '.';

const Example = () => {
  const [image, setImage] = useState(null);
  useEffect(() => {
    let active = true;
    fetchGallery('coaster').then(images => {
      if (active) setImage(images.find(item => item.public_id === 'artwork/coaster-greg-2026'));
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  if (!image) return <p>The example image is unavailable.</p>;
  return (
    <MemoryRouter>
      <article style={{ maxWidth: '45rem', margin: '2rem auto', display: 'flow-root' }}>
        <h1>Illustrated prose example</h1>
        <p>This unpublished example shows how an artwork figure sits between paragraphs.</p>
        <ArtworkFigure publicId={image.public_id} album="coaster" width={image.width} height={image.height}
          title="Greg's G" caption="Greg's G." align="left" />
        <p>On a wide screen the writing can flow beside the figure. On a phone, the figure stays in the reading order.</p>
      </article>
    </MemoryRouter>
  );
};

export default { title: 'Editorial/Artwork figure', component: ArtworkFigure };
export const Preview = () => <Example />;
