import React, { useState } from 'react';
import { albums } from '../../../config/albums';
import { filters } from '../../../config/filters';
import MobileGalleryNav from '.';

const MobileGalleryPreview = () => {
  const [selection, setSelection] = useState({ album: albums[0] });

  return (
    <main style={{ maxWidth: 390, margin: '1rem auto', padding: '0 0.5rem' }}>
      <MobileGalleryNav albums={albums} filters={filters} selection={selection} onSelect={setSelection} />
      <div style={{
        display: 'grid',
        placeItems: 'center',
        minHeight: 280,
        marginTop: '0.5rem',
        background: '#efeeeb',
        border: '1px solid #ccc',
      }}>
        {selection.option?.name ?? selection.album.name} artwork preview
      </div>
    </main>
  );
};

export default { title: 'Mobile Gallery Navigation', component: MobileGalleryNav };

export const AlbumsAndFilters = {
  render: () => <MobileGalleryPreview />,
};
