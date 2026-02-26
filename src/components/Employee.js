import React from 'react';
import './Employee.css';
import SearchIcon from './../images/search.png';
import DownloadIcon from './../images/download.png';
import FilterIcon from './../images/filter.png';
import AddIcon from './../images/add.png';
import GridIcon from './../images/grid.png';
import ListIcon from './../images/list.png';
import OrgIcon from './../images/organization.png';

const Employees = () => {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <img src={SearchIcon} alt="search" className="icon-small" />
        <input type="text" placeholder="Search by Employee Name or Number" />
      </div>

      <div className="action-group">
        <button className="white-btn"><img src={DownloadIcon} alt="export" /></button>
        <button className="white-btn"><img src={FilterIcon} alt="filter" /></button>
        <button className="dark-btn"><img src={AddIcon} alt="add" /></button>
        
        <div className="toggle-group">
          <button className="toggle-btn active"><img src={GridIcon} alt="grid" /></button>
          <button className="toggle-btn"><img src={ListIcon} alt="list" /></button>
          <button className="toggle-btn"><img src={OrgIcon} alt="org" /></button>
        </div>
      </div>
    </div>
  );
};



export default Employees;