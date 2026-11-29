import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import NavButton from '../NavButton';
import { albums, navDescription } from '../../../config/albums';
import HelpButton from '../../Buttons/HelpButton/';
import NavSwitch from '../NavSwitch';
import classNames from 'classnames';

import '../nav.scss';

const AlbumNav = props => {
  const [ selectedNav, setSelectedNav ] = useState(null);

  const { albumPath, overviewPath, selectedTag, thumbnailHeight, updateSelectNav } = props;

  const selectItem = navObj => {
    setSelectedNav(navObj);
    updateSelectNav(navObj);
  }

  

  const navBarClass = classNames('category-bar', 
    { 
      'justify-content-between': albumPath || updateSelectNav,
      'justify-content-around': !albumPath && !updateSelectNav
    }
  )
  const navBtnCls = 'album-bar albums d-flex flex-wrap justify-content-center align-items-start';

  return (
      <>
         <Navbar className={navBarClass}>
          <NavSwitch type="album" {...props} />
          <Navbar.Text>
            <span className="browse-title">Browse by Album</span>
          </Navbar.Text>
          <HelpButton header="Albums" content={navDescription} size="2x" />
        </Navbar>

        <Container fluid className={navBtnCls}>
        {albums.map(album => {
          const selected = (selectedTag || selectedNav?.tag) === album.tag;
          return (
            <NavButton 
              key={album.tag}
              to={albumPath?.(album)}
              navTag={album} 
              onSelectItem={selectItem} 
              isSelected={selected} 
              thumbnailHeight={thumbnailHeight}
              />
            );
          })}
          {overviewPath && (
            <Button as={Link} to={overviewPath} variant="outline-dark" className="align-self-center m-1">
              All albums
            </Button>
          )}
        </Container>
      </>
    );
        
}

AlbumNav.propTypes = {
  albumPath: PropTypes.func,
  overviewPath: PropTypes.string,
  selectedTag: PropTypes.string,
  updateSelectNav: PropTypes.func,
  updateClearGallery: PropTypes.func,
  thumbnailHeight: PropTypes.number,
  updateNavSwitch: PropTypes.func,
};

AlbumNav.defaultProps = {
  thumbnailHeight: 80
}

export default AlbumNav;
