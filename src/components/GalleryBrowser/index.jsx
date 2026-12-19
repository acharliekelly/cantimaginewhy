import React, { useState, useEffect } from 'react';
import { albums } from '../../config/albums';
import { filters } from '../../config/filters';
import { getExplanation } from '../../utils/tagUtils';
import ThumbGallery from '../ThumbGallery';
import FilterOptions from './FilterOptions';
import './browser.css';

const GalleryBrowser = ({ selection, onSelect, galleryImages, imageIndex, selectThumbnail }) => {
  const { album, category, option } = selection;
  const [filterMode, setFilterMode] = useState(Boolean(category));
  const [slug, setSlug] = useState(category?.slug || '');

  // Follow a new gallery from the parent, including browser Back and Forward.
  useEffect(() => {
    setFilterMode(Boolean(category?.slug));
    setSlug(category?.slug || '');
  }, [album?.tag, category?.slug, option?.tag]);

  const browsing = filters.find(item => item.slug === slug);
  const selected = category?.slug === slug ? option : null;
  const about = filterMode ? selected : album;
  const explanation = !filterMode && album && getExplanation(album);

  return (
    <aside className="gallery-browser" aria-label="Browse artwork">
      <div className="browse-mode">
        <button type="button" aria-pressed={!filterMode} onClick={() => setFilterMode(false)}>Albums</button>
        <button type="button" aria-pressed={filterMode} onClick={() => setFilterMode(true)}>Filters</button>
      </div>
      {filterMode ? (
        <select aria-label="Filter category" value={slug} onChange={event => setSlug(event.target.value)}>
          <option disabled value="">Choose a filter</option>
          {filters.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      ) : (
        <select aria-label="Album" value={album?.tag || ''}
          onChange={event => onSelect({ album: albums.find(item => item.tag === event.target.value) })}>
          <option disabled value="">Choose an album</option>
          {albums.map(item => <option key={item.tag} value={item.tag}>{item.name}</option>)}
        </select>
      )}
      {filterMode && browsing && (
        <FilterOptions key={slug} category={browsing} selected={selected} onSelect={onSelect} />
      )}
      {(about?.description || explanation) && (
        <details key={about.tag}>
          <summary>{filterMode ? 'About filter' : 'About album'}</summary>
          {about.description && <p>{about.description}</p>}
          {explanation && <p>{explanation}</p>}
        </details>
      )}
      <ThumbGallery asButtons galleryImages={galleryImages} imageIndex={imageIndex}
        selectThumbnail={selectThumbnail} thumbSize={180} />
    </aside>
  );
};

export default GalleryBrowser;
