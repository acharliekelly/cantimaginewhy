import React, { useRef, useState } from 'react';
import { MemoryRouter, NavLink, useLocation } from 'react-router-dom';
import { Breakpoint, BreakpointProvider } from 'react-socks';
import 'bootstrap/dist/css/bootstrap.min.css';
import { initializeLibrary } from '../../utils/faLibrary';
import { initSocks } from '../../utils/system';
import Header from '.';
import { menuNavs } from '../Menu';
import './Header.stories.scss';

initSocks();
initializeLibrary();

function MobileHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function close() {
    setOpen(false);
    toggle.current.focus();
  }

  return (
    <nav className="mobile-header-preview" aria-label="Main"
      onKeyDown={event => {
        if (open && event.key === 'Escape') close();
      }}>
      <button ref={toggle} type="button" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="mobile-links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d={open ? 'M5 5L19 19M5 19L19 5' : 'M2 5H22M2 12H22M2 19H22'}
            stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <div id="mobile-links" hidden={!open}>
        {menuNavs.map(({ name, location, external }) => external ? (
          <a key={name} href={location} target="_blank" rel="noopener noreferrer" onClick={close}>
            {name} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <NavLink key={name} to={location} onClick={close}>{name}</NavLink>
        ))}
      </div>
    </nav>
  );
}

function PagePreview() {
  const { pathname } = useLocation();
  return <main className="p-5 text-center">{menuNavs.find(item => item.location === pathname)?.name} preview</main>;
}

export default { title: 'Header/Mobile prototype', parameters: { layout: 'fullscreen' } };

export const Phone = () => (
  <MemoryRouter initialEntries={['/artwork']}>
    <div style={{ maxWidth: 390, margin: 'auto' }}>
      <MobileHeader />
      <PagePreview />
    </div>
  </MemoryRouter>
);

export const Responsive = () => (
  <MemoryRouter initialEntries={['/artwork']}>
    <BreakpointProvider>
      <Breakpoint xs only><MobileHeader /></Breakpoint>
      <Breakpoint sm up><Header /></Breakpoint>
      <PagePreview />
    </BreakpointProvider>
  </MemoryRouter>
);
