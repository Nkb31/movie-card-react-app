import { useRef, useState } from "react";
import { Film, Heart, Info, Star, X } from "lucide-react";
import { useMovieContexts } from "../contexts/useMovieContext";
import { buildImageUrl } from "../service/api";
import { genres } from "../service/genres";
import "../css/MovieCard.css";

function Favorite({ movie, label }) {
  const { addFavorite, removeFavorite, favorites } = useMovieContexts();
  const saved = favorites.some((item) => item.id === movie.id);
  return (
    <button
      className={label ? "secondary" : "circle save"}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${movie.title} from favorites`
          : `Add ${movie.title} to favorites`
      }
      onClick={() => (saved ? removeFavorite(movie.id) : addFavorite(movie))}
    >
      <Heart
        key={String(saved)}
        size={label ? 19 : 18}
        fill={saved ? "currentColor" : "none"}
      />
      {label && (saved ? "Saved" : "Add to favorites")}
    </button>
  );
}

function Poster({ movie }) {
  const [failed, setFailed] = useState(false);
  const src = buildImageUrl(movie.poster_path);
  return src && !failed ? (
    <img alt="" src={src} loading="lazy" onError={() => setFailed(true)} />
  ) : (
    <span className="missing">
      <Film />
      {movie.title}
    </span>
  );
}

function Metadata({ movie }) {
  const { vote_average: score, runtime, release_date, genre_ids } = movie;
  return (
    <div className="meta">
      {score > 0 && (
        <strong>
          <Star size={17} fill="currentColor" />
          {score.toFixed(1)}
        </strong>
      )}
      {release_date && <span>{release_date.slice(0, 4)}</span>}
      {runtime > 0 && (
        <span>
          {Math.floor(runtime / 60)}h {runtime % 60}m
        </span>
      )}
      {genre_ids?.length > 0 && (
        <span>
          {genre_ids
            .map((id) => genres[id])
            .filter(Boolean)
            .join(", ")}
        </span>
      )}
    </div>
  );
}

export default function Card({ movie, featured = false }) {
  const dialog = useRef(null);
  const show = () => dialog.current.showModal();
  return (
    <>
      {featured ? (
        <div className="feature-copy">
          <div className="eyebrow">Featured movie</div>
          <h1 className={movie.title.length > 24 ? "long" : undefined}>
            {movie.title}
          </h1>
          <Metadata movie={movie} />
          <p>
            {movie.id === 693134
              ? "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family."
              : movie.overview}
          </p>
          <div className="actions">
            <button className="primary" onClick={show}>
              <Info size={20} />
              More info
            </button>
            <Favorite movie={movie} label />
          </div>
        </div>
      ) : (
        <article className="card">
          <button
            className="details"
            onClick={show}
            aria-label={`View ${movie.title}`}
          >
            <span className="poster">
              <Poster movie={movie} />
              {movie.vote_average > 0 && (
                <span className="score">
                  <Star size={13} fill="currentColor" />
                  {movie.vote_average.toFixed(1)}
                </span>
              )}
            </span>
            <strong>{movie.title}</strong>
            <small>
              {[movie.release_date?.slice(0, 4), genres[movie.genre_ids?.[0]]]
                .filter(Boolean)
                .join("  •  ")}
            </small>
          </button>
          <Favorite movie={movie} />
        </article>
      )}
      <dialog
        ref={dialog}
        aria-label={movie.title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sheet">
          <button
            aria-label="Close"
            className="circle close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <div className="poster">
            <Poster movie={movie} />
          </div>
          <div>
            <h2>{movie.title}</h2>
            <Metadata movie={movie} />
            <p>{movie.overview || "No synopsis available."}</p>
            <Favorite movie={movie} label />
          </div>
        </div>
      </dialog>
    </>
  );
}
