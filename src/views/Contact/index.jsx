import React from 'react';
import Container from 'react-bootstrap/Container';
import { contactDestinations } from '../../config/links';
import { contactText } from '../../config/text';
import './contact.scss';

const ContactPage = () => (
  <Container className="content connect-page">
    <section aria-labelledby="connect-art">
      <h2 id="connect-art">Art and inquiries</h2>
      <p>
        {contactText.art.introduction}{' '}
        <a href={contactDestinations.email}>{contactText.art.emailLink}</a>.{' '}
        {contactText.art.followup}{' '}
        <a href={contactDestinations.instagram}>{contactText.art.instagramLink}</a>.
      </p>
    </section>
    <section aria-labelledby="connect-engineering">
      <h2 id="connect-engineering">Engineering and professional connections</h2>
      <p>
        {contactText.engineering.introduction}{' '}
        <a href={contactDestinations.github}>{contactText.engineering.githubLink}</a>.{' '}
        {contactText.engineering.portfolioIntroduction}{' '}
        <a href={contactDestinations.portfolio}>{contactText.engineering.portfolioLink}</a>.{' '}
        {contactText.engineering.linkedinIntroduction}{' '}
        <a href={contactDestinations.linkedin}>{contactText.engineering.linkedinLink}</a>.
      </p>
    </section>
  </Container>
);

export default ContactPage;
