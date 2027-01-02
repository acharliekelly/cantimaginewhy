import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import ContactLinks from '../ContactLinks';
import Logo from '../Logo/';
import Menu, { MobileMenu } from '../Menu';
import { Breakpoint } from 'react-socks';

const DesktopHeader = props => (
  <div className="menu-wrapper">
    <Navbar bg="light" className="justify-content-between">
      {/* Only show logo on desktop */}
      <Breakpoint md only>
        <Navbar.Brand>
          <Logo {...props} />
        </Navbar.Brand>
      </Breakpoint>
      <Breakpoint lg up>
        <Navbar.Brand>
          <Logo {...props} />
        </Navbar.Brand>
      </Breakpoint>

      <Container className="justify-content-end">
        <Menu />
      </Container>

      <Container className="justify-content-end">
        <ContactLinks group="head" />
      </Container>
    </Navbar>
  </div>
);

const Header = props => (
  <>
    <Breakpoint xs only><MobileMenu /></Breakpoint>
    <Breakpoint sm up><DesktopHeader {...props} /></Breakpoint>
  </>
);

export default Header;
