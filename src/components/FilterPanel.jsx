import React from "react";

const FilterPanel = () => {
  return (
    <div className="filter-panel">
      {" "}
      <input name="search-text" placeholder="search" />
      <div className="filter-container">
        <div className="filter-item">
          <div className="filter-name">
            <img src="/public/icons/inbox.png" />
            <p>All</p>
          </div>
          <p>22</p>
        </div>
        <div className="filter-item">
          <div className="filter-name">
            <img src="/public/icons/flag.png" />
            <p>Important</p>
          </div>
          <p>11</p>
        </div>
        <div className="filter-item">
          <div className="filter-name">
            <img src="/public/icons/check.png" />
            <p>Completed</p>
          </div>
          <p>3</p>
        </div>
        <div className="filter-item">
          <div className="filter-name">
            <img src="/public/icons/delete.png" />
            <p>Delete</p>
          </div>
          <p>1</p>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
