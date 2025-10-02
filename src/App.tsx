import { useEffect, useState } from 'react';
import { fetchAllMovies } from './services/tv2Api';
import type { MovieListItem } from './types';
import MovieGrid from './components/MovieGrid';

export default function App() {
  const [movies, setMovies] = useState<MovieListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchAllMovies();
        setMovies(data);
      } catch (e) {
        console.error(e);
        setError('Kunne ikke laste filmer akkurat nå.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <main className="container">
        <h1>Filmer</h1>
        <div className="grid skeleton">
          {Array.from({ length: 12 }).map((_, i) => (
            <div className="card skeleton-box" key={i} />
          ))}
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <h1>Filmer</h1>
        <p className="error">{error}</p>
        <button onClick={() => location.reload()}>Prøv igjen</button>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Filmer</h1>
        <p className="muted">En enkel liste fra TV 2 Play-feeden</p>
      </header>
      <MovieGrid movies={movies} />
    </main>
  );
}