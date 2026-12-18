import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, Search, X } from "lucide-react";
import { useMovieContexts } from "../contexts/useMovieContext";
import "../css/Navbar.css";

export default function Nav({ movies, query }) {
  const { favorites } = useMovieContexts();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [text, setText] = useState(query);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const input = useRef(null);
  const term = text.trim().toLowerCase();
  const matches = movies
    .filter((m) => m.title.toLowerCase().includes(term))
    .slice(0, 5);

  useEffect(() => {
    function shortcut(e) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !document.querySelector("dialog[open]") &&
        document.activeElement !== input.current
      ) {
        e.preventDefault();
        input.current.focus();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function search(value) {
    setOpen(false);
    input.current.blur();
    setText(value);
    navigate(value ? "/?q=" + encodeURIComponent(value) : "/");
  }

  return (
    <header className="bar">
      <Link to="/" className="brand">
        <img src="/cine.svg" alt="" />
        CineVerse
      </Link>
      <nav aria-label="Main navigation">
        <Link
          aria-current={pathname === "/" && !query ? "page" : undefined}
          to="/"
        >
          Discover
        </Link>
        <Link
          aria-current={pathname === "/favorites" ? "page" : undefined}
          to="/favorites"
        >
          <Heart size={17} /> Favorites{" "}
          {favorites.length > 0 && (
            <b key={favorites.length}>{favorites.length}</b>
          )}
        </Link>
      </nav>
      <form
        role="search"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          search(open && matches[index] ? matches[index].title : text.trim());
        }}
      >
        <button aria-label="Search" type="submit">
          <Search size={19} />
        </button>
        <input
          ref={input}
          placeholder="Search movies..."
          aria-label="Search for movies"
          value={text}
          onFocus={() => {
            setOpen(true);
            setIndex(-1);
          }}
          onChange={(e) => {
            setText(e.target.value);
            setIndex(-1);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") input.current.blur();
            if (matches.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
              e.preventDefault();
              setOpen(true);
              setIndex(
                e.key === "ArrowDown"
                  ? (index + 1) % matches.length
                  : index <= 0
                    ? matches.length - 1
                    : index - 1,
              );
            }
          }}
        />
        {text ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => {
              if (query) search("");
              else {
                setText("");
                input.current.focus();
              }
            }}
          >
            <X size={17} />
          </button>
        ) : (
          <kbd>/</kbd>
        )}
        {open && matches.length > 0 && (
          <div className="matches">
            {!term && <small>Trending matches</small>}
            {matches.map((movie, i) => (
              <button
                type="button"
                key={movie.id}
                className={index === i ? "highlight" : ""}
                onClick={() => search(movie.title)}
              >
                {movie.title}
              </button>
            ))}
          </div>
        )}
      </form>
    </header>
  );
}
