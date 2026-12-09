import { useEffect, useMemo, useState } from 'react';
import Filter from './components/Filter.jsx';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';

const STORAGE_KEY = 'reel-keeper-movies';

function isMovieList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (movie) =>
        movie &&
        (typeof movie.id === 'string' || typeof movie.id === 'number') &&
        typeof movie.title === 'string' &&
        typeof movie.description === 'string' &&
        typeof movie.posterURL === 'string' &&
        Number.isFinite(movie.rating),
    )
  );
}

function App() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('0');
  const [editingMovie, setEditingMovie] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      const savedMovies = window.localStorage.getItem(STORAGE_KEY);
      if (savedMovies !== null) {
        const parsedMovies = JSON.parse(savedMovies);
        if (!isMovieList(parsedMovies)) {
          throw new Error('Saved movie data has an unexpected format.');
        }
        setMovies(parsedMovies);
      }
    } catch (error) {
      console.error('Unable to load the movie collection from localStorage.', error);
      setStorageError('Your saved collection could not be loaded from this browser.');
    } finally {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    } catch (error) {
      console.error('Unable to save the movie collection to localStorage.', error);
      setStorageError('Changes could not be saved in this browser.');
    }
  }, [hasLoaded, movies]);

  const filteredMovies = useMemo(() => {
    const query = titleFilter.trim().toLocaleLowerCase();
    const minimumRating = Number(ratingFilter);

    return movies.filter(
      (movie) =>
        movie.title.toLocaleLowerCase().includes(query) &&
        movie.rating >= minimumRating,
    );
  }, [movies, ratingFilter, titleFilter]);

  function saveMovie(movieData) {
    if (editingMovie) {
      setMovies((currentMovies) =>
        currentMovies.map((movie) =>
          movie.id === editingMovie.id ? { ...movie, ...movieData } : movie,
        ),
      );
      setEditingMovie(null);
      return;
    }

    const id =
      typeof globalThis.crypto?.randomUUID === 'function'
        ? globalThis.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setMovies((currentMovies) => [{ ...movieData, id }, ...currentMovies]);
  }

  function deleteMovie(id) {
    setMovies((currentMovies) => currentMovies.filter((movie) => movie.id !== id));
    if (editingMovie?.id === id) setEditingMovie(null);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Reel Keeper home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>reel<span className="brand-light">keeper</span></span>
        </a>
        <span className="topbar-note">YOUR PERSONAL WATCHLIST</span>
      </header>

      <section className="intro">
        <p className="eyebrow"><span className="eyebrow-line" /> YOUR STORIES, SAVED</p>
        <h1>A collection worth<br /><span>rewatching.</span></h1>
        <p className="intro-copy">
          Keep the films and shows you love all in one place.
          Add a little note, give it a rating, make it yours.
        </p>
        <div className="collection-count">
          <span className="count-number">{movies.length.toString().padStart(2, '0')}</span>
          <span className="count-label">IN YOUR COLLECTION</span>
        </div>
      </section>

      <div className="workspace">
        <aside className="sidebar">
          <MovieForm
            movie={editingMovie}
            onSave={saveMovie}
            onCancel={() => setEditingMovie(null)}
          />
          <Filter
            title={titleFilter}
            rating={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />
        </aside>

        <section className="collection" aria-label="Movie collection">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">THE LIBRARY</p>
              <h2>Your collection <span>({filteredMovies.length})</span></h2>
            </div>
            <span className="sort-note">A LITTLE BIT OF EVERYTHING</span>
          </div>

          {storageError && <p className="storage-message" role="status">{storageError}</p>}

          <MovieList
            movies={filteredMovies}
            hasMovies={movies.length > 0}
            onEdit={setEditingMovie}
            onDelete={deleteMovie}
          />
        </section>
      </div>

      <footer className="footer">
        <span>MADE FOR YOUR NEXT MOVIE NIGHT</span>
        <span>YOUR COLLECTION, YOUR WAY <span aria-hidden="true">✳</span></span>
      </footer>
    </main>
  );
}

export default App;
