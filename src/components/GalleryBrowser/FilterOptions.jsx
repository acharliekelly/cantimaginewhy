import React, { useRef } from 'react';
import { Image, Transformation } from 'cloudinary-react';
import { defaultImg } from '../../utils/cloudinaryApi';

const FilterOptions = ({ category, selected, onSelect }) => {
  const summary = useRef(null);

  const choose = option => {
    summary.current.closest('details').open = false;
    summary.current.focus();
    onSelect({ category, option });
  };

  return (
    <details className="filter-options" open={!selected}>
      <summary ref={summary}>{selected?.name || 'Choose a value'}</summary>
      <div>
        {category.options.map(option => (
          <button type="button" key={option.tag} aria-pressed={option.tag === selected?.tag}
            onClick={() => choose(option)}>
            <Image publicId={option.thumbnail} alt="">
              <Transformation width={150} height={150} crop="fill" />
              <Transformation defaultImage={defaultImg} />
            </Image>
            {option.name}
          </button>
        ))}
      </div>
    </details>
  );
};

export default FilterOptions;
