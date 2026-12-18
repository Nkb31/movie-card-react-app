import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  ArrowDownWideNarrow,
} from "lucide-react";
import Card from "../components/Card";
import catalog from "../service/catalog.json";
import { genres } from "../service/genres";
import "../css/Home.css";

const features = catalog.slice(0, 5);

function Spotlight() {
  const [index, setIndex] = useState(0);
  const movie = features[index];
  const step = (offset) =>
    setIndex((i) => (i + offset + features.length) % features.length);
  return (
    <section className="hero" aria-label="Featured movies">
      <div className="art" key={movie.id}>
        <img src={`/hero-${movie.id}.jpg`} fetchPriority="high" alt="" />
      </div>
      <div aria-live="polite">
        <Card movie={movie} key={movie.id} featured />
      </div>
      <div className="controls">
        <div className="markers">
          {features.map((m, i) => (
            <button
              key={m.id}
              aria-label={`Feature ${m.title}`}
              aria-current={index === i}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button
          className="circle"
          aria-label="Previous movie"
          onClick={() => step(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="circle"
          aria-label="Next movie"
          onClick={() => step(1)}
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

export default function Home({ movies, query }) {
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("");
  const available = new Set(movies?.flatMap((m) => m.genre_ids || []));
  const list =
    movies?.filter((m) => !genre || m.genre_ids?.includes(Number(genre))) || [];
  if (sort === "rating") list.sort((a, b) => b.vote_average - a.vote_average);
  if (sort === "year")
    list.sort((a, b) =>
      (b.release_date || "").localeCompare(a.release_date || ""),
    );

  return (
    <>
      {!query && <Spotlight />}
      <section className={query ? "catalog standalone" : "catalog"}>
        <header>
          {query ? <h1>Results for “{query}”</h1> : <h2>Popular now</h2>}
          <div className="filters">
            <label>
              <SlidersHorizontal size={16} />
              <select
                aria-label="Genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="">All genres</option>
                {Object.entries(genres)
                  .filter(([id]) => available.has(Number(id)))
                  .sort((a, b) => a[1].localeCompare(b[1]))
                  .map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
              </select>
              <ChevronDown size={15} />
            </label>
            <label>
              <ArrowDownWideNarrow size={17} />
              <select
                aria-label="Sort by"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">{query ? "Relevance" : "Popularity"}</option>
                <option value="rating">Top rated</option>
                <option value="year">Newest</option>
              </select>
              <ChevronDown size={15} />
            </label>
          </div>
        </header>
        {!movies ? (
          <div className="grid" role="status" aria-label="Loading movies">
            {Array.from({ length: 6 }, (_, i) => (
              <div className="poster loading" key={i} />
            ))}
          </div>
        ) : list.length ? (
          <div className="grid" key={genre + sort}>
            {list.map((movie) => (
              <Card movie={movie} key={movie.id} />
            ))}
          </div>
        ) : (
          <div className="empty" role="status">
            <h2>No movies found</h2>
            <p>Try a different title or check the spelling.</p>
            <Link to="/" className="primary">
              Browse movies
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
