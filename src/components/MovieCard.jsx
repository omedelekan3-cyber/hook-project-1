function MovieCard({ movie, index, onEdit, onDelete }) {
  return (
    <article className="movie-card" style={{ '--card-index': index }}>
      <div className="poster-frame">
        <img
          className="poster-image"
          src={movie.posterURL}
          alt={`Poster for ${movie.title}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        <div className="poster-fallback" aria-hidden="true">
          <span>RK</span>
          <span>{movie.title}</span>
        </div>
        <span className="rating-badge">
          <span aria-hidden="true">★</span> {movie.rating.toFixed(1)}
        </span>
      </div>
      <div className="movie-details">
        <div className="movie-title-row">
          <h3 title={movie.title}>{movie.title}</h3>
          <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p className="movie-description">{movie.description}</p>
        <div className="card-actions">
          <button type="button" onClick={onEdit} aria-label={`Edit ${movie.title}`}>
            EDIT <span aria-hidden="true">↗</span>
          </button>
          <button
            className="delete-button"
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${movie.title}`}
          >
            REMOVE
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
