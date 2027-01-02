import React from 'react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { BreakpointProvider } from 'react-socks';
import 'bootstrap/dist/css/bootstrap.min.css';
import { initializeLibrary } from '../../utils/faLibrary';
import { initSocks } from '../../utils/system';
import Header from '.';
import { menuNavs, MobileMenu } from '../Menu';

initSocks();
initializeLibrary();

function PagePreview() {
  const { pathname } = useLocation();
  return <main className="p-5 text-center">{menuNavs.find(item => item.location === pathname)?.name} preview</main>;
}

export default { title: 'Header/Mobile', parameters: { layout: 'fullscreen' } };

export const Phone = () => (
  <MemoryRouter initialEntries={['/artwork']}>
    <div style={{ maxWidth: 390, margin: 'auto' }}>
      <MobileMenu />
      <PagePreview />
    </div>
  </MemoryRouter>
);

export const Responsive = () => (
  <MemoryRouter initialEntries={['/artwork']}>
    <BreakpointProvider>
      <Header />
      <PagePreview />
    </BreakpointProvider>
  </MemoryRouter>
);
