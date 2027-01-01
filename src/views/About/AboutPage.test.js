import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import AboutPage from './';
import { initializeLibrary } from '../../utils/faLibrary';

initializeLibrary();

jest.mock('../../components/ArtworkFigure', () => () => <figure data-testid="artwork-figure" />);

it('shows each MDX essay in its corresponding tab', () => {
  const root = document.createElement('div');
  document.body.appendChild(root);
  act(() => { ReactDOM.render(<AboutPage />, root); });

  const tabs = root.querySelectorAll('[role="tab"]');
  const activePane = () => root.querySelector('.tab-pane.active');
  expect(tabs).toHaveLength(3);
  expect(activePane().querySelector('h2')?.textContent).toBe('Art');
  expect(root.querySelector('h1').textContent).toBe('About');
  expect(root.querySelector('.about-introduction').textContent).toContain('My name is Charlie Kelly');
  expect(activePane().textContent).not.toContain('My name is Charlie Kelly');
  expect(activePane().querySelectorAll('.about-art-group')).toHaveLength(4);
  expect(activePane().querySelectorAll('figure')).toHaveLength(4);

  act(() => { Simulate.click(tabs[1]); });
  expect(activePane().querySelector('h2')?.textContent).toBe('Design');
  expect(activePane().textContent).toContain('Having just explained');
  act(() => { Simulate.click(tabs[2]); });
  expect(activePane().querySelector('h2')?.textContent).toBe('Code');
  expect(activePane().textContent).toContain('There are any number of perfectly good commercial platforms');
  expect(root.querySelector('.about-introduction').textContent).toContain('My name is Charlie Kelly');

  ReactDOM.unmountComponentAtNode(root);
  root.remove();
});
