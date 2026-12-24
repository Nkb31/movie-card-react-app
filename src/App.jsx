import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import Nav from "./components/Navbar";
import Fav from "./pages/favourite";
import Home from "./pages/home";
import { getPopularMovies, searchMovies } from "./service/api";
import "./css/App.css";

export default function App() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const query = params.get("q")?.trim() || "";
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;
    const request = query ? searchMovies(query) : getPopularMovies();
    request.then((movies) => {
      if (active) setResult({ query, movies });
    });
    return () => {
      active = false;
    };
  }, [query]);

  const movies = result?.query === query ? result.movies : null;
  return (
    <MotionConfig reducedMotion="user">
      <Nav key={pathname + query} movies={movies || []} query={query} />
      <main>
        <Routes>
          <Route
            path="/"
            element={<Home key={query} query={query} movies={movies} />}
          />
          <Route path="/favorites" element={<Fav />} />
          <Route
            path="/Favourites"
            element={<Navigate to="/favorites" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </MotionConfig>
  );
}
