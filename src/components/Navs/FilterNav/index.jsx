import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from 'react-bootstrap/Button';
import Navbar from 'react-bootstrap/Navbar';
import ListGroup from 'react-bootstrap/ListGroup';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import NavButton from '../NavButton';
import { filters, navDescription } from '../../../config/filters';
import HelpButton from '../../Buttons/HelpButton/';
import NavSwitch from '../NavSwitch';
import '../nav.scss';

const FilterNav = ({ filter, categoryIcon, selectedOption, filterPath, overviewPath, updateNavSwitch, thumbSize }) => {
  const [preview, setPreview] = useState(null);
  const description = preview?.filter === filter ? preview.description : filter.description;
  const showPreview = description => setPreview({ filter, description: description || filter.description });
  const clearPreview = () => setPreview(null);

  return (
    <>
      <Navbar className="category-bar filter-bar px-2 px-lg-4">
        <Row noGutters className="w-100 align-items-center justify-content-between">
          <Col xs="auto">
            <NavSwitch type="filter" updateNavSwitch={updateNavSwitch} />
          </Col>
          <Col xs={12} lg className="filter-wrapper order-3 order-lg-2 mt-2 mt-lg-0">
            <ListGroup className="filters flex-row flex-wrap justify-content-center">
              {filters.map(category => (
                <ListGroup.Item
                  key={category.slug}
                  as={Link}
                  to={filterPath(category)}
                  action
                  active={category === filter}
                  aria-current={category === filter}
                  onMouseEnter={() => showPreview(category.description)}
                  onMouseLeave={clearPreview}
                  onFocus={() => showPreview(category.description)}
                  onBlur={clearPreview}
                >
                  {category.name}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
          <Col xs="auto" className="order-2 order-lg-3">
            <HelpButton header="Filters" content={navDescription} size="2x" />
          </Col>
        </Row>
      </Navbar>

      <Container className="album-bar">
        <p className="filter-description">{description}</p>
        <Row className="filter-selector align-items-center justify-content-between">
          <Col xs="auto">
            <h1 className="h5 mb-0">
              {categoryIcon && <FontAwesomeIcon icon={categoryIcon} className="mr-2" aria-hidden="true" />}
              {filter.name}:
            </h1>
          </Col>
          <Col xs={12} lg className="albums order-3 order-lg-2 mt-2 mt-lg-0">
            {filter.options.map(option => (
              <NavButton
                key={option.tag}
                navTag={option}
                to={filterPath(filter, option)}
                isSelected={selectedOption === option}
                thumbnailHeight={thumbSize}
                onHover={() => showPreview(option.description)}
                onOut={clearPreview}
              />
            ))}
          </Col>
          {overviewPath && (
            <Col xs="auto" className="order-2 order-lg-3">
              <Button as={Link} to={overviewPath} variant="outline-dark">All Filters</Button>
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
};

FilterNav.propTypes = {
  filter: PropTypes.object.isRequired,
  categoryIcon: PropTypes.object,
  selectedOption: PropTypes.object,
  filterPath: PropTypes.func.isRequired,
  overviewPath: PropTypes.string,
  thumbSize: PropTypes.number,
  updateNavSwitch: PropTypes.func
};

FilterNav.defaultProps = {
  thumbSize: 80
};

export default FilterNav;
