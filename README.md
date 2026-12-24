# CineVerse · Movie Card

Browse movies, search by title and keep a personal list of favorites. CineVerse uses React 19, React Router, Vite with SWC, Motion for React, Lucide icons and CSS.

## Run locally

Use Node.js 22.17 or newer in the Node 22 line and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost on port 5173](http://localhost:5173). No account or API key is required for the bundled catalog.

### Optional live movie data

Copy `.env.example` to `.env` and replace the placeholder with a [TMDB API key](https://www.themoviedb.org/settings/api). Restart Vite after changing the file.

```dotenv
VITE_TMDB_API_KEY=your_api_key_here
```

Vite exposes this value in the client bundle. Keep `.env` out of Git and use a server-side proxy if the key must stay private.

Discover and search request the first page of English-language results. Failed requests fall back to the local catalog. A successful search with no matches shows an empty state. Featured movies always use local artwork.

## Browse and save

- Switch among five featured films with the arrows or dots. Select **More info** or a poster for details. Press Escape to close.
- Press `/` to focus search. Use the arrow keys and Enter to choose a suggestion, or submit a title. Share a search with a URL such as [/?q=dune](http://localhost:5173/?q=dune).
- Filter the current results by genre or sort by rating or release date.
- Select a heart to save or remove a movie. Favorites live in this browser under `movie-card-favorites`. If storage is unavailable, they last for the current session.

## Motion and styling

| Interaction | Where to customize it |
| --- | --- |
| Spring movement when sorting, filtering or removing favorites | `src/components/Card.jsx` uses Motion layout transitions. Keep movie IDs as stable keys. |
| Favorite heart and counter | Adjust the heart spring in `Card.jsx` and the count animation in `src/css/Navbar.css`. |
| Button highlight, poster spotlight and dialog backdrop | See `src/css/App.css` and `src/css/MovieCard.css`. The spotlight follows the mouse over a poster. |
| Staggered featured text and scroll-linked artwork | See `src/css/Home.css`. Desktop browsers with CSS view timelines shift the artwork as the hero leaves view. Other browsers keep native scrolling and a static scroll position for the artwork. |

Motion is the only added animation dependency. The app respects the system reduced-motion preference through `MotionConfig` and the media query in `src/css/index.css`. To check it, enable reduced motion, reload and try switching films, sorting cards and saving a favorite.

## Development

| Command | Purpose |
| --- | --- |
| `npm test` | Run Vitest and React Testing Library tests |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Serve the built bundle locally |

Routes live in `src/App.jsx`, screens in `src/pages/` and favorites state in `src/contexts/`. Update `src/service/catalog.json` and matching images in `public/` together. For deployment, configure the host to serve `index.html` on direct visits to `/favorites`.

## UI and motion resources

These are optional resources for future experiments. Check individual licenses before reusing code or artwork.

- **Components and buttons** — [Uiverse](https://uiverse.io/) for CSS controls, [Magic UI](https://magicui.design/) for React effects, [Aceternity UI](https://ui.aceternity.com/) for spotlights, [React Bits](https://reactbits.dev/) for animated text and [CodePen](https://codepen.io/) for interactive demos.
- **Scroll and physics** — [Motion](https://motion.dev/) for React springs and layout, [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) for scroll timelines, [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling, [Lottie](https://airbnb.io/lottie/) for vector animation and [Three.js](https://threejs.org/) or [Spline](https://spline.design/) for 3D scenes.
- **Design inspiration** — [Awwwards](https://www.awwwards.com/) and [Godly](https://godly.website/) for site design, [Codrops](https://tympanus.net/codrops/) for experimental demos, [Ripplix](https://www.ripplix.com/) for interaction timing and [Dribbble](https://dribbble.com/) for visual concepts.

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

MIT
