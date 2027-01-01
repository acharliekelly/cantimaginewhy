import React from 'react';
import Container from 'react-bootstrap/Container';
import { contactDestinations } from '../../config/links';
import { contactText } from '../../config/text';
import './contact.scss';


const ContactLink = ({ href, children }) => (
  <a href={href} rel="noopener noreferrer" target="_blank">{children}</a>
);

const ContactPage = () => (
  <Container className="content connect-page">
    <h1 className="sr-only">Connect</h1>
    <section aria-labelledby="connect-art">
      <h2 id="connect-art">Art and inquiries</h2>
      <p>
        {contactText.art.introduction}{' '}
        <ContactLink href={contactDestinations.email}>{contactText.art.emailLink}</ContactLink>.{' '}
        {contactText.art.followup}{' '}
        <ContactLink href={contactDestinations.instagram}>{contactText.art.instagramLink}</ContactLink>.
      </p>
    </section>
    <section aria-labelledby="connect-engineering">
      <h2 id="connect-engineering">Engineering and professional connections</h2>
      <p>
        {contactText.engineering.introduction}{' '}
        <ContactLink href={contactDestinations.github}>{contactText.engineering.githubLink}</ContactLink>.{' '}
        {contactText.engineering.portfolioIntroduction}{' '}
        <ContactLink href={contactDestinations.portfolio}>{contactText.engineering.portfolioLink}</ContactLink>.{' '}
        {contactText.engineering.linkedinIntroduction}{' '}
        <ContactLink href={contactDestinations.linkedin}>{contactText.engineering.linkedinLink}</ContactLink>.
      </p>
    </section>
  </Container>
);

export default ContactPage;
