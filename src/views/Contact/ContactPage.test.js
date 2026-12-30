import React from 'react';
import ReactDOM from 'react-dom';
import ContactPage from './';

it('shows both sections and the five approved destinations', () => {
  const root = document.createElement('div');
  ReactDOM.render(<ContactPage />, root);

  expect(root.querySelector('h1').textContent).toBe('Connect');
  expect(Array.from(root.querySelectorAll('h2'), h => h.textContent)).toEqual([
    'Art and inquiries', 'Engineering and professional connections'
  ]);
  expect(root.querySelector('[role="tab"]')).toBeNull();
  expect(Array.from(root.querySelectorAll('a'), link => [link.textContent, link.getAttribute('href')])).toEqual([
    ['send me an email', 'mailto:charlie@cantimaginewhy.com'],
    ['Instagram', 'https://instagram.com/cant_imagine_why'],
    ['the source code is on GitHub', 'https://github.com/acharliekelly/cantimaginewhy'],
    ['acharliekelly.me', 'https://acharliekelly.me/'],
    ['LinkedIn', 'https://linkedin.com/in/acharliekelly']
  ]);
  expect(root.textContent).toContain('sporting chance of knowing which G you mean');
  ReactDOM.unmountComponentAtNode(root);
});
