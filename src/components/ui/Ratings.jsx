import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Ratings = ({ rating }) => {
  return (
    <div className="book__ratings">
      {
        new Array(Math.floor(rating)).fill(0).map((_, i) => (
          <FontAwesomeIcon icon="star" key={i} />
        ))
      }
      {
        rating % 1 !== 0 && <FontAwesomeIcon icon="star-half-alt" />
      }
    </div>
  );
};

export default Ratings;