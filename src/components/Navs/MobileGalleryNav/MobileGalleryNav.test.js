import React, { useState } from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';
import MobileGalleryNav from '.';

const album = { name: 'Landscapes', tag: 'landscapes' };
const option = { name: 'Plants', tag: 'plants' };
const category = { name: 'Subject', slug: 'subject', options: [option] };

let root;

beforeEach(() => {
  root = document.createElement('div');
  document.body.append(root);
});

afterEach(() => {
  unmountComponentAtNode(root);
  root.remove();
});

test('applies one filter and keeps it selected when browsing without picking an album', () => {
  function Preview() {
    const [selection, setSelection] = useState({ album });
    return (
      <MobileGalleryNav
        albums={[album]}
        filters={[category]}
        selection={selection}
        onSelect={setSelection}
      />
    );
  }

  const button = label => Array.from(root.querySelectorAll('button')).find(
    item => item.textContent === label
  );
  const click = label => act(() => button(label).click());

  act(() => { render(<Preview />, root); });
  click('Filters');
  click('Subject');
  click('Plants');
  expect(root.textContent).toContain('Subject · Plants');
  expect(button('Filters').getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(button('Filters'));

  click('Filters');
  expect(button('Plants').getAttribute('aria-pressed')).toBe('true');
  click('Albums');
  click('Done');
  expect(root.textContent).toContain('Subject · Plants');

  click('Albums');
  click('Landscapes');
  expect(root.textContent).toContain('Album · Landscapes');
});
