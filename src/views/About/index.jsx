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
      <Introduction />
    </header>
    <Tab.Container defaultActiveKey="art">
      <TabNavs art design tech />
      <Tab.Content>
        <Tab.Pane eventKey="art"><div className="me-text">
          <Art components={{ ArtworkFigure }} /></div>
        </Tab.Pane>
        <Tab.Pane eventKey="design"><div className="me-text">
          <Design /></div>
        </Tab.Pane>
        <Tab.Pane eventKey="tech"><div className="me-text">
          <Engineering /></div>
        </Tab.Pane>
      </Tab.Content>
    </Tab.Container>
  </Container>
);

export default AboutPage;
