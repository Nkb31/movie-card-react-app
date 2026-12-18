import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useMovieContexts } from "../contexts/useMovieContext";
import Card from "../components/Card";
import "../css/Favorites.css";

export default function Fav() {
  const { favorites } = useMovieContexts();
  return (
    <section className="catalog standalone">
      <header>
        <h1>My Favorites</h1>
        <span>{favorites.length} saved</span>
      </header>
      {favorites.length ? (
        <div className="grid">
          {favorites.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Heart size={44} />
          <h2>No favorite movies yet.</h2>
          <p>Tap the heart on a movie to save it here.</p>
          <Link className="primary" to="/">
            Browse movies
          </Link>
        </div>
      )}
    </section>
  );
}
