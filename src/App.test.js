import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

let root;
let favicon;
const originalFetch = global.fetch;
const originalUrl = window.location.href;

beforeEach(() => {
  root = document.createElement('div');
  document.body.appendChild(root);
  favicon = document.createElement('link');
  favicon.id = 'favicon';
  document.head.appendChild(favicon);
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ resources: [] })
  });
});

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(root); });
  root.remove();
  favicon.remove();
  window.history.replaceState(null, '', originalUrl);
  global.fetch = originalFetch;
});

it('renders the home page with the favicon and gallery request', async () => {
  await act(async () => { ReactDOM.render(<App />, root); });

  expect(root.textContent).toContain('Featured Artwork');
  expect(global.fetch).toHaveBeenCalledWith(
    'https://res.cloudinary.com/cantimaginewhy/image/list/favorite.json'
  );
});

it('returns to the album overview from a nested album using the main menu', async () => {
  window.history.replaceState(null, '', '#/artwork/album/plein-air-acrylic');
  await act(async () => { ReactDOM.render(<App />, root); });

  const artworkLink = Array.from(root.querySelectorAll('.menu-nav a'))
    .find(link => link.textContent === 'Artwork');
  await act(async () => { artworkLink.click(); });

  expect(window.location.hash).toBe('#/artwork');
  expect(root.querySelector('.album-overview')).not.toBeNull();
});
