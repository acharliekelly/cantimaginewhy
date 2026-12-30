export const contactDestinations = {
  email: 'mailto:charlie@cantimaginewhy.com',
  instagram: 'https://instagram.com/cant_imagine_why',
  github: 'https://github.com/acharliekelly/cantimaginewhy',
  portfolio: 'https://acharliekelly.me/',
  linkedin: 'https://linkedin.com/in/acharliekelly'
};

// ContactLinks also supplies the shared header's icon links.
export const links = [
  {
    name: 'Instagram',
    desc: '@cant_imagine_why',
    lib: 'fab',
    icon: 'instagram',
    url: contactDestinations.instagram,
    groups: ['art', 'head']
  },
  {
    name: 'GitHub',
    desc: 'Project repo for this website',
    lib: 'fab',
    icon: 'github',
    url: contactDestinations.github,
    groups: ['tech']
  },
  {
    name: 'LinkedIn',
    desc: 'My professional profile',
    lib: 'fab',
    icon: 'linkedin',
    url: contactDestinations.linkedin,
    groups: ['tech']
  },
  {
    name: 'Portfolio',
    desc: 'My development portfolio',
    icon: 'file-alt',
    url: contactDestinations.portfolio,
    groups: ['tech']
  },
  {
    name: 'Email',
    desc: 'Contact me by email',
    icon: 'paper-plane',
    url: contactDestinations.email,
    groups: ['art', 'tech', 'head']
  }
];
