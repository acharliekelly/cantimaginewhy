import React from 'react';
import Tab from 'react-bootstrap/Tab';
import Container from 'react-bootstrap/Container';
import TabNavs from '../../components/Buttons/TabNavs';
import ArtworkFigure from '../../components/ArtworkFigure';
import Introduction from '../../editorial/generated/AboutIntroduction';
import Art from '../../editorial/generated/Art';
import Design from '../../editorial/generated/Design';
import Engineering from '../../editorial/generated/Engineering';

import './about.scss';

const AboutPage = () => (
  <Container className="content about-content">
    <header className="about-introduction">
      <h1 className="sr-only">About</h1>
      <Introduction />
    </header>
    <Tab.Container defaultActiveKey="art">
      <TabNavs art design tech />
      <Tab.Content>
        <Tab.Pane eventKey="art"><div className="me-text">
          <h2 className="sr-only">Art</h2>
          <Art components={{ ArtworkFigure }} /></div>
        </Tab.Pane>
        <Tab.Pane eventKey="design"><div className="me-text">
          <h2 className="sr-only">Design</h2>
          <Design /></div>
        </Tab.Pane>
        <Tab.Pane eventKey="tech"><div className="me-text">
          <h2 className="sr-only">Code</h2>
          <Engineering /></div>
        </Tab.Pane>
      </Tab.Content>
    </Tab.Container>
  </Container>
);

export default AboutPage;
