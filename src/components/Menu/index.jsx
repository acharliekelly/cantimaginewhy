import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Nav from 'react-bootstrap/Nav';
import ExternalLink from '../Buttons/ExternalLink';


import './menu.scss';



export const menuNavs = [
  {
    name: "Home",
    location: "/home",
  },
  {
    name: "Artwork",
    location: "/artwork"
  },
  {
    name: "About",
    location: "/about",
  },
  {
    name: "Connect",
    location: "/connect"
  },
  {
    name: "Shop",
    location: "https://charlie-kelly.pixels.com",
    external: true
  }
];



// const externalLnk = nav => (
//   <a href={nav.location} 
//     className="external-link" 
//     target="_blank" 
//     rel="noreferrer noopener">
//       {nav.name}
//   </a>
// )

const NavMenu = () => (
  <Nav className="menu-nav" >
    {menuNavs.map((nav, index) => (
      <Nav.Item key={index}>
        {nav.external ? (
          <ExternalLink 
            placement="right"
            variant="outline-info"
            destinationUrl={nav.location}
            showIcon>{nav.name}</ExternalLink>
        ) : (
          <NavLink to={nav.location}>{nav.name}</NavLink>
        )}
      </Nav.Item>
    ))}
  </Nav>
);

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function close() {
    setOpen(false);
    toggle.current.focus();
  }

  return (
    <nav className="mobile-header" aria-label="Main"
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
          <NavLink key={name} to={location} onClick={close}
            isActive={match => Boolean(match) || (pathname === '/' && location === '/home')}>{name}</NavLink>
        ))}
      </div>
    </nav>
  );
}

export default NavMenu;
