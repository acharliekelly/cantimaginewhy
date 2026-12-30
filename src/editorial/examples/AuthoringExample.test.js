import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import AuthoringExample from '../generated/AuthoringExample';

it('renders MDX prose and the supplied React component in reading order', () => {
  const ExampleNote = ({ children }) => <aside>{children}</aside>;
  const html = renderToStaticMarkup(<AuthoringExample components={{ ExampleNote }} />);

  expect(html).toContain('<h1>An authoring example</h1>');
  expect(html).toContain('<em>emphasis</em>');
  expect(html).toContain('<a href="https://example.com">ordinary link</a>');
  expect(html).toContain('<aside>React components can appear between paragraphs.</aside>');
  expect(html.indexOf('<aside>')).toBeLessThan(html.indexOf('The next paragraph'));
});
