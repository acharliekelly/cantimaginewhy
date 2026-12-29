import React from 'react';
import AuthoringExample from '../generated/AuthoringExample';

const ExampleNote = ({ children }) => <aside>{children}</aside>;

export default { title: 'Editorial/MDX authoring example' };

export const Example = () => <AuthoringExample components={{ ExampleNote }} />;
