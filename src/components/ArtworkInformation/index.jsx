import React, { useEffect, useRef, useState } from 'react';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import { getArtworkProperty, loadImageProps } from '../../utils/imageContext';
import { getMapLink, lookupGeo } from '../../utils/geoUtils';
import ProductButton from '../Buttons/ProductButton';
import useProcessPhotos from '../ProgressView/useProcessPhotos';
import ProcessViewer from './ProcessViewer';
import './information.css';

const ArtworkDetails = ({ info }) => (
  <>
    {info.description && <p>{info.description}</p>}
    {info.location && info.location !== info.description && <p>{info.location}</p>}
    {info.visualDescription && (
      <>
        <h3>Subject and composition</h3>
        {info.visualDescription.subjectAndComposition.map(text => <p key={text}>{text}</p>)}
        <h3>Visual style</h3>
        {info.visualDescription.visualStyle.map(text => <p key={text}>{text}</p>)}
      </>
    )}
  </>
);

const ArtworkInformation = ({ image, children }) => {
  const [selected, setSelected] = useState('Details');
  const photoButton = useRef(null);
  const selectTab = (name, event) => {
    setSelected(name);
    // Let keyboard users arrow through the tab bar until they enter the panel.
    if (name === 'Process' && event?.type === 'click') {
      requestAnimationFrame(() => photoButton.current?.focus());
    }
  };
  const photos = useProcessPhotos(getArtworkProperty(image, 'processKey'));
  const info = image && loadImageProps(image);
  const geo = image && (getArtworkProperty(image, 'geotag') || lookupGeo(image.public_id));
  const coordinates = geo ? geo.split(',').map(value => parseFloat(value)) : [];
  const hasMap = coordinates.length === 2 && coordinates.every(Number.isFinite);

  const panels = {};
  if (info?.description || info?.location || info?.visualDescription) {
    panels.Details = <ArtworkDetails info={info} />;
  }
  if (photos?.length) {
    panels.Process = (
      <ProcessViewer key={image.public_id} photos={photos} title={info.title} photoButton={photoButton} />
    );
  }
  if (hasMap) {
    panels.Location = (
      <>
        {info.location && <p>{info.location}</p>}
        <a href={getMapLink(...coordinates)} target="_blank" rel="noopener noreferrer">
          Open in Google Maps ↗
        </a>
      </>
    );
  }
  if (info?.forSale || info?.forPrint) {
    panels.Purchase = (
      <>
        {info.forSale && <p>Original {info.price === 'NFS' ? 'available' : `· $${info.price}`}</p>}
        {info.forPrint && <ProductButton productKey={info.productKey} buttonText="View prints" />}
      </>
    );
  }

  const names = Object.keys(panels);
  const active = panels[selected] ? selected : names[0];
  // Keep the user's Process choice while the next artwork's photos are loading.
  const loadingProcess = selected === 'Process' && photos === null;
  useEffect(() => {
    if (!loadingProcess && active !== selected) setSelected(active || 'Details');
  }, [active, selected, loadingProcess]);

  if (!info) return null;

  return (
    <aside className="artwork-information" aria-label="Artwork information">
      <h2>{[info.title, info.viewLabel].filter(Boolean).join(' · ')}</h2>
      <div className="artwork-materials">
        {[info.medium, info.size, info.year].filter(Boolean).join(' · ')}
      </div>
      {children}
      {names.length > 0 && (
        <Tabs id="artwork-information" activeKey={active} onSelect={selectTab} transition={false}>
          {names.map(name => (
            <Tab key={name} eventKey={name} title={name}>{panels[name]}</Tab>
          ))}
        </Tabs>
      )}
    </aside>
  );
};

export default ArtworkInformation;
