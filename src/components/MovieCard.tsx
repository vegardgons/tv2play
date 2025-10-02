import type { MovieListItem } from '../types';
import { toPoster } from '../utils/images';

interface Props {
  movie: MovieListItem;
}

export default function MovieCard({ movie }: Props) {
  const poster = toPoster(movie.image.src, 300, 450);
  return (
    <article className="card" title={movie.title}>
      <img
        className="poster"
        src={poster}
        alt={movie.title}
        loading="lazy"
        width={300}
        height={450}
      />
      <div className="card-body">
        <h3 className="title" aria-label={movie.title}>{movie.title}</h3>
        {/* Optional: price label if available */}
        {movie.labels?.[0]?.text && (
          <span className="badge">{movie.labels[0].text}</span>
        )}
      </div>
    </article>
  );
}