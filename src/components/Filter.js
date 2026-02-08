const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
  return (
    <div className="filter">
      <div className="filter-group">
        <label htmlFor="title-filter">Filter by Title:</label>
        <input
          type="text"
          id="title-filter"
          placeholder="Search movies..."
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
          className="filter-input"
        />
      </div>
      
      <div className="filter-group">
        <label htmlFor="rating-filter">Minimum Rating: {filterRating}</label>
        <div className="rating-slider-container">
          <input
            type="range"
            id="rating-filter"
            min="0"
            max="10"
            step="0.5"
            value={filterRating}
            onChange={(e) => setFilterRating(parseFloat(e.target.value))}
            className="rating-slider"
          />
        </div>
      </div>
      
      <div className="filter-actions">
        <button 
          onClick={() => {
            setFilterTitle('');
            setFilterRating(0);
          }}
          className="clear-btn"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default Filter;