function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <section className="panel filter-panel">
      <div className="panel-heading">
        <span className="section-index">03</span>
        <h2>Find a title</h2>
      </div>
      <label className="filter-field">
        SEARCH BY TITLE
        <span className="search-input-wrap">
          <span aria-hidden="true" className="search-icon">⌕</span>
          <input
            type="search"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="Search your collection"
          />
        </span>
      </label>
      <label className="filter-field">
        MINIMUM RATING
        <select value={rating} onChange={(event) => onRatingChange(event.target.value)}>
          <option value="0">Any rating</option>
          <option value="6">6.0 and up</option>
          <option value="7">7.0 and up</option>
          <option value="8">8.0 and up</option>
          <option value="9">9.0 and up</option>
        </select>
      </label>
    </section>
  );
}

export default Filter;
