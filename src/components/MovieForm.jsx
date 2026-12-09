import { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  description: '',
  posterURL: '',
  rating: '',
};

function MovieForm({ movie, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(
      movie
        ? {
            title: movie.title,
            description: movie.description,
            posterURL: movie.posterURL,
            rating: String(movie.rating),
          }
        : emptyForm,
    );
    setError('');
  }, [movie]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function submitForm(event) {
    event.preventDefault();
    const rating = Number(form.rating);

    if (!form.title.trim() || !form.description.trim() || !form.posterURL.trim()) {
      setError('Please complete every field.');
      return;
    }
    if (form.rating === '' || !Number.isFinite(rating) || rating < 0 || rating > 10) {
      setError('Choose a rating from 0 to 10.');
      return;
    }

    onSave({
      title: form.title.trim(),
      description: form.description.trim(),
      posterURL: form.posterURL.trim(),
      rating,
    });
    setError('');
    if (!movie) setForm(emptyForm);
  }

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <span className="section-index">{movie ? '02' : '01'}</span>
        <h2>{movie ? 'Edit a title' : 'Add to the list'}</h2>
      </div>
      <p className="panel-copy">
        {movie ? 'Update the details in your collection.' : 'Save something you love.'}
      </p>

      <form className="movie-form" onSubmit={submitForm}>
        <label>
          TITLE
          <input
            name="title"
            value={form.title}
            onChange={updateField}
            placeholder="e.g. The Grand Adventure"
            maxLength={100}
            required
          />
        </label>

        <label>
          POSTER IMAGE URL
          <input
            name="posterURL"
            type="url"
            value={form.posterURL}
            onChange={updateField}
            placeholder="https://..."
            required
          />
        </label>

        <label>
          YOUR RATING <span className="label-hint">0 — 10</span>
          <input
            name="rating"
            type="number"
            value={form.rating}
            onChange={updateField}
            min="0"
            max="10"
            step="0.1"
            placeholder="8.5"
            required
          />
        </label>

        <label>
          YOUR NOTE
          <textarea
            name="description"
            value={form.description}
            onChange={updateField}
            placeholder="What made it memorable?"
            rows="3"
            maxLength={500}
            required
          />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="form-actions">
          <button className="primary-button" type="submit">
            {movie ? 'Save changes' : 'Add to collection'}
            <span aria-hidden="true">↗</span>
          </button>
          {movie && (
            <button className="text-button" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default MovieForm;
