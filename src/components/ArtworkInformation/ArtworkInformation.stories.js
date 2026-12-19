import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { fetchGallery } from '../../utils/cloudinaryApi';
import { initializeLibrary } from '../../utils/faLibrary';
import { getArtworkProperty } from '../../utils/imageContext';
import ArtworkInformation from '.';

initializeLibrary();

const InformationPreview = () => {
  const [works, setWorks] = useState([]);
  const [selected, setSelected] = useState('artwork/ell_pond');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchGallery('landscapes')
      .then(images => {
        if (!active) return;
        const examples = images.filter(image =>
          ['artwork/ell_pond', 'artwork/aberjona', 'artwork/peters-brook'].includes(image.public_id)
        );
        // The card's title, face label and visual description come from the catalog.
        examples.push({ public_id: 'artwork/pride-24_IN' });
        setWorks(examples);
      })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  if (failed) return <p role="alert">Could not load the landscape examples.</p>;
  if (!works.length) return <p role="status">Loading artworks…</p>;

  return (
    <main style={{ width: 'min(100%, 310px)', margin: 'auto' }}>
      <label className="d-block p-3 border-bottom">
        Preview artwork
        <select className="form-control mt-1" value={selected} onChange={event => setSelected(event.target.value)}>
          {works.map(work => (
            <option key={work.public_id} value={work.public_id}>{getArtworkProperty(work, 'title')}</option>
          ))}
        </select>
      </label>
      <ArtworkInformation image={works.find(work => work.public_id === selected)} />
    </main>
  );
};

export default {
  title: 'Artwork Information',
  component: ArtworkInformation,
  parameters: { layout: 'fullscreen' }
};

export const ArtworkTabs = { render: () => <InformationPreview /> };
