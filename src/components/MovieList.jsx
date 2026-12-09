import MovieCard from './MovieCard.jsx';

function MovieList({ movies, hasMovies, onEdit, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-symbol" aria-hidden="true">✳</span>
        <h3>{hasMovies ? 'Nothing in this frame.' : 'Your story starts here.'}</h3>
        <p>
          {hasMovies
            ? 'Try another title or lower the minimum rating.'
            : 'Add a movie or show using the form and it will appear in your collection.'}
        </p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          index={index}
          onEdit={() => onEdit(movie)}
          onDelete={() => onDelete(movie.id)}
        />
      ))}
    </div>
  );
}

export default MovieList;
