import React from 'react';
import ReactDOM from 'react-dom';
import ContactLinks from './';
import { initializeLibrary } from '../../utils/faLibrary';

it('keeps only Instagram and email in the shared header group', () => {
  initializeLibrary();
  const root = document.createElement('div');
  ReactDOM.render(<ContactLinks group="head" />, root);
  expect(Array.from(root.querySelectorAll('a'), link => link.getAttribute('href'))).toEqual([
    'https://instagram.com/cant_imagine_why',
    'mailto:charlie@cantimaginewhy.com'
  ]);
  ReactDOM.unmountComponentAtNode(root);
});
