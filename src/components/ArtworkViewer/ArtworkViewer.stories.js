import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ArtworkViewer from '.';

const works = [
  { public_id: 'artwork/ell_pond', width: 4032, height: 3024, title: 'Ell Pond' },
  { public_id: 'artwork/peters-brook', width: 1621, height: 2048, title: 'Peters Brook' },
  { public_id: 'art/tea_crabapple_tree', width: 2545, height: 2545, title: 'Tea Crabapple Tree' }
].map(({ title, ...image }) => ({
  ...image, metadata: [{ external_id: 'metaTitle', value: title }]
}));

const GalleryPreview = () => {
  const [index, setIndex] = useState(0);
  return (
    <ArtworkViewer
      image={works[index]}
      index={index}
      total={works.length}
      onPrevious={() => setIndex((index + works.length - 1) % works.length)}
      onNext={() => setIndex((index + 1) % works.length)}
    />
  );
};

export default {
  title: 'Artwork Viewer',
  component: ArtworkViewer,
  parameters: { layout: 'fullscreen' },
  decorators: [Story => (
    <main style={{ height: '100dvh', padding: '1rem', background: '#faf9f6' }}>
      <Story />
    </main>
  )]
};

export const Gallery = { render: () => <GalleryPreview /> };
export const SingleWork = { args: { image: works[1], index: 0, total: 1 } };
export const Loading = { args: { loadingLabel: 'Loading Landscapes…' } };
