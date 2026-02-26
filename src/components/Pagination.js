import React from 'react';
import './Pagination.css';
import arrowDown from './../images/arrow-down.png';
import arrowLeft from './../images/arrow-left.png';
import arrowRight from './../images/arrow-right.png';

const Pagination = () => {
  return (
    <div className="pagination-container">
      <div className="pagination-left">
        <span className="rows-text">Rows per page:</span>
        <div className="rows-dropdown">
          <span>100</span>
          {/* <span className="arrow-down">⌄</span> */}
       <img src={arrowDown} alt="Dropdown Arrow" className="arrow-down-icon" />
        </div>
      </div>

      <div className="pagination-right">
        <span className="page-info">1-100 of 500</span>
        <div className="nav-arrows">
          <img src={arrowLeft} alt="Left Arrow" className="nav-arrow-icon" />
          <img src={arrowRight} alt="Right Arrow" className="nav-arrow-icon" />
        </div>
      </div>
    </div>
  );
};

export default Pagination;