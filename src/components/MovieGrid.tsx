import type { MovieListItem } from '../types';
import MovieCard from './MovieCard';

interface Props {
  movies: MovieListItem[];
}

export default function MovieGrid({ movies }: Props) {
  return (
    <section>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.content_id || m.id || m.url} movie={m} />
        ))}
      </div>
    </section>
  );
}