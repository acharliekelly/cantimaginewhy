import React from 'react';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Image, Transformation } from 'cloudinary-react';
import { withLightbox } from '../higherOrder/withLightbox';
import { getEnv } from '../../utils/system';


const Logo = props => {
  
  const logoTitle = 'Home';

  const logoStyle = {
    cursor: 'pointer'
  }

  return (
    <NavLink to="/home">
      <Image cloudName="cantimaginewhy" 
        publicId={getEnv().logo} 
        title={logoTitle} 
        style={logoStyle}
        >
        <Transformation height="80" width="80" crop="scale" />
      </Image>
    </NavLink>
  )
}

Logo.propTypes = {
  selectLightbox: PropTypes.func,
  setLightboxArray: PropTypes.func,
  startId: PropTypes.string,
  enableEaster: PropTypes.bool
}

Logo.defaultProps = {
  startId: 'icon/logo',
  enableEaster: false
}

export default withLightbox(Logo);
