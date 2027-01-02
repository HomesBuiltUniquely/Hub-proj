import { getFilms } from "@/new-site/lib/settings";

// The cards of "HUB in motion" on the home page. The list is content/new-site/settings/films.json (editable in the admin screen).
// A card plays its preview silently; "Watch film" opens the full film with sound (see home.js, section 7).
export function FilmCards() {
  return (
    <>
      {getFilms().map((film) => (
        <article className="fcard" data-poster={film.poster} data-full={film.file} key={film.file}>
          <video src={film.preview ?? film.file} poster={film.poster} muted loop playsInline preload="none" />
          <div className="fblur" />
          <div className="ftxt">
            {/* No "Film 01 · label" line: one title, one short line and the button are enough (25 Nov 2026). */}
            <h3>{film.title}</h3>
            <p>{film.line}</p>
            <button className="watch" type="button">
              Watch film
            </button>
          </div>
        </article>
      ))}
    </>
  );
}

/** How many films there are, as two digits ("16"). */
export function FilmCount() {
  return <>{String(getFilms().length).padStart(2, "0")}</>;
}
