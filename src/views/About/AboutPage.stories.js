import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from './';
import { initializeLibrary } from '../../utils/faLibrary';

initializeLibrary();

export default { title: 'AboutPage' };

export const About = () => <MemoryRouter><AboutPage /></MemoryRouter>;
