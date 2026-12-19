import React, { useRef, useState } from 'react';
import './mobile-gallery-nav.css';

const MobileGalleryNav = ({ albums, filters, selection, onSelect, children }) => {
  const [panel, setPanel] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const trigger = useRef(null);

  const closePanel = () => {
    setPanel(null);
    trigger.current?.focus();
  };

  const togglePanel = (event, nextPanel) => {
    if (panel === nextPanel) {
      closePanel();
      return;
    }

    trigger.current = event.currentTarget;
    if (nextPanel === 'filters') setExpandedCategory(selection?.category?.slug ?? null);
    setPanel(nextPanel);
  };

  const select = nextSelection => {
    onSelect(nextSelection);
    closePanel();
  };

  const context = selection?.category
    ? [selection.category.name, selection.option?.name]
    : ['Album', selection?.album?.name];

  return (
    <nav
      aria-label="Browse artwork"
      className="mobile-gallery-nav"
      onKeyDown={event => {
        if (event.key === 'Escape' && panel) closePanel();
      }}
    >
      <div className="mobile-gallery-nav__toolbar">
        <span aria-live="polite">
          {selection ? context.filter(Boolean).join(' · ') : 'Browse artwork'}
        </span>
        <div className="mobile-gallery-nav__actions">
          <button type="button" aria-expanded={panel === 'albums'} onClick={event => togglePanel(event, 'albums')}>
            Albums
          </button>
          <button type="button" aria-expanded={panel === 'filters'} onClick={event => togglePanel(event, 'filters')}>
            Filters
          </button>
        </div>
      </div>

      {panel && (
        <section className="mobile-gallery-nav__panel" aria-label={panel === 'albums' ? 'Albums' : 'Filters'}>
          <div className="mobile-gallery-nav__panel-heading">
            <strong>{panel === 'albums' ? 'Albums' : 'Filters'}</strong>
            <button type="button" onClick={closePanel}>Done</button>
          </div>
          {children}
          {panel === 'albums' ? (
            <ul>
              {albums.map(album => (
                <li key={album.tag}>
                  <button type="button" aria-pressed={selection?.album?.tag === album.tag} onClick={() => select({ album })}>
                    {album.name}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul>
              {filters.map(category => {
                const expanded = expandedCategory === category.slug;
                return (
                  <li key={category.slug}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedCategory(expanded ? null : category.slug)}
                    >
                      {category.name}
                    </button>
                    {expanded && (
                      <ul>
                        {category.options.map(option => (
                          <li key={option.tag}>
                            <button
                              type="button"
                              aria-pressed={selection?.category?.slug === category.slug && selection?.option?.tag === option.tag}
                              onClick={() => select({ category, option })}
                            >
                              {option.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </nav>
  );
};

export default MobileGalleryNav;
