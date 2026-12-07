import React, { useState as state, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import shows from "./catalog.json";
import pairs from "./pairs.json";
import { rank, type Show, type History } from "./engine.ts";
import "./style.css";
const pages = ["Discover", "For you", "My list"];
const art = (a: Show) => "./art/" + a.id + ".webp";
const genres = [...new Set(shows.flatMap((a) => a.tags))].sort();
const cache = new Map<number, string>();
function read() {
  try {
    return JSON.parse(localStorage.animania2 || "{}");
  } catch {
    return {};
  }
}
function App() {
  const [page, P] = state(0),
    [query, Q] = state(""),
    [genre, G] = state(""),
    [format, F] = state(""),
    [sort, S] = state(""),
    [selected, A] = state<Show | null>(null),
    [ratings, R] = state<History>(read().ratings || {}),
    [saved, B] = state<number[]>(read().saved || []),
    [error, E] = state(false),
    [info, I] = state(""),
    [list, L] = state("Watchlist");
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      localStorage.animania2 = JSON.stringify({ ratings, saved });
    } catch {
      E(true);
    }
  }, [ratings, saved]);
  useEffect(() => {
    I("");
    if (selected) {
      modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
    } else modal.current?.close();
  }, [selected]);
  const n = Object.values(ratings).filter(Boolean).length;
  const rec = rank(shows, ratings, pairs);
  const hero = shows.find((a) => a.id === 52991)!;
  function go(p: number) {
    P(p);
    Q("");
    G("");
    F("");
    S("");
    window.scrollTo(0, 0);
  }
  function toggle(id: number) {
    B(saved.includes(id) ? saved.filter((i) => i !== id) : [...saved, id]);
  }
  function rate(id: number, v: number) {
    R({ ...ratings, [id]: v });
    if (v) B(saved.filter((i) => i !== id));
  }
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let items: Show[] = (page === 1 ? rec : shows).filter(
    (a) =>
      (page !== 2 ||
        (list === "Watchlist" ? saved.includes(a.id) : !!ratings[a.id])) &&
      (!genre || a.tags.includes(genre)) &&
      (!format || a.kind === format) &&
      clean(a.title + " " + a.alias).includes(clean(query)),
  );
  if (sort)
    items.sort((a, b) =>
      sort === "Rating" ? b.score - a.score : b.year - a.year,
    );
  function bookmark(a: Show) {
    return (
      <button
        className="save"
        aria-pressed={saved.includes(a.id)}
        aria-label={"Watchlist: " + a.title}
        onClick={() => toggle(a.id)}
      >
        <svg
          width="18"
          height="20"
          viewBox="0 0 24 24"
          fill={saved.includes(a.id) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 4a1 1 0 011-1h10a1 1 0 011 1v17l-6-4-6 4z" />
        </svg>
      </button>
    );
  }
  async function details(a: Show) {
    I("Loading…");
    try {
      if (!cache.has(a.id)) {
        const r = await fetch("https://api.jikan.moe/v4/anime/" + a.id, {
          signal: AbortSignal.timeout(6000),
        });
        if (!r.ok) throw Error();
        cache.set(
          a.id,
          (await r.json()).data.synopsis || "No synopsis available.",
        );
      }
      if (modal.current?.dataset.id === String(a.id)) I(cache.get(a.id)!);
    } catch {
      if (modal.current?.dataset.id === String(a.id))
        I("Synopsis unavailable. You can still rate and save this title.");
    }
  }
  return (
    <>
      <header>
        <div className="wrap bar">
          <button className="brand" onClick={() => go(0)}>
            <b>ア</b> Animania
          </button>
          <nav>
            {pages.map((p, i) => (
              <button
                key={p}
                aria-current={page === i ? "page" : undefined}
                onClick={() => go(i)}
              >
                {p}
              </button>
            ))}
          </nav>
          <label className="search">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
            </svg>
            <input
              type="search"
              aria-label="Search this view"
              placeholder="Search anime…"
              value={query}
              onChange={(e) => Q(e.target.value)}
            />
          </label>
        </div>
      </header>
      <main className="wrap">
        {error && (
          <p>
            Browser storage unavailable. Changes will last for this visit only.
          </p>
        )}
        {page === 0 && !query && (
          <section className="hero">
            <small>✦ &nbsp; SPOTLIGHT</small>
            <h1>Frieren</h1>
            <strong>Beyond Journey’s End</strong>
            <p>
              After the heroes defeat the Demon King, an elven mage sets out to
              understand the friends she outlived.
            </p>
            <button className="primary" onClick={() => A(hero)}>
              Explore anime &nbsp; →
            </button>{" "}
            <button className="secondary" onClick={() => toggle(hero.id)}>
              {saved.includes(hero.id) ? "✓ Saved" : "＋ Watchlist"}
            </button>
          </section>
        )}
        <div className="heading">
          <h2>
            {query
              ? "Search results"
              : page === 0
                ? "Explore anime"
                : page === 1
                  ? "Picked for you"
                  : "My list"}
          </h2>
          <span>{items.length} titles</span>
        </div>
        {page === 1 && (
          <p>
            {n
              ? "Based on your ratings and shared viewer favourites. Rated titles are excluded."
              : "Start with these highly rated titles. Open one and rate it to personalise this page."}
          </p>
        )}
        {page === 2 && (
          <>
            <p>
              {saved.length} saved · {n} watched{" "}
              {n > 0 &&
                " · Average rating " +
                  (
                    Object.values(ratings).reduce((a, b) => a + b, 0) / n
                  ).toFixed(1) +
                  "/10"}{" "}
              · Stored in this browser
            </p>
            {["Watchlist", "Watched"].map((v) => (
              <button
                key={v}
                className={list === v ? "primary" : "secondary"}
                onClick={() => L(v)}
              >
                {v}
              </button>
            ))}
          </>
        )}
        <div className="filters">
          <select
            aria-label="Genre"
            value={genre}
            onChange={(e) => G(e.target.value)}
          >
            <option value="">All genres</option>
            {genres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <select
            aria-label="Format"
            value={format}
            onChange={(e) => F(e.target.value)}
          >
            <option value="">All formats</option>
            <option>TV</option>
            <option>Movie</option>
          </select>
          <select
            aria-label="Sort"
            value={sort}
            onChange={(e) => S(e.target.value)}
          >
            <option value="">{page === 1 ? "Best match" : "Featured"}</option>
            <option>Rating</option>
            <option value="Year">Newest</option>
          </select>
        </div>
        {!items.length && (
          <p>
            No titles here yet. Try another filter or{" "}
            <button className="link" onClick={() => go(0)}>
              browse all anime
            </button>
            .
          </p>
        )}
        <div className="grid">
          {items.map((a) => (
            <article key={a.id}>
              <button className="card" onClick={() => A(a)}>
                <img src={art(a)} loading="lazy" alt="" />
                <strong>{a.title}</strong>
                <span>
                  {a.year} · {a.kind} &nbsp; <em>★ {a.score.toFixed(2)}</em>
                </span>
              </button>
              {bookmark(a)}
              {page === 1 && <p>{rec.find((b) => b.id === a.id)?.why}</p>}
              {!!ratings[a.id] && <small>You rated {ratings[a.id]}/10</small>}
            </article>
          ))}
        </div>
        <footer>
          Animania by Nikhilesh Singh · Catalogue scores from MyAnimeList ·
          Artwork belongs to its respective owners.
        </footer>
      </main>
      <dialog
        ref={modal}
        data-id={selected?.id}
        onCancel={() => A(null)}
        onClick={(e) => {
          if (e.target === modal.current) A(null);
        }}
      >
        {selected && (
          <div className="detail">
            <button
              className="close"
              aria-label="Close"
              onClick={() => A(null)}
            >
              ×
            </button>
            <img src={art(selected)} alt="" />
            <h2>{selected.title}</h2>
            <em>★ {selected.score}</em> · {selected.year} · {selected.kind}
            <p>{selected.tags.join(" · ")}</p>
            <button className="secondary" onClick={() => toggle(selected.id)}>
              {saved.includes(selected.id) ? "✓ Saved" : "＋ Watchlist"}
            </button>
            <div style={{ clear: "both" }} />
            <h3>Watched it? Rate it</h3>
            <div className="ratings">
              {Array.from({ length: 10 }, (_, i) => (
                <button
                  key={i}
                  aria-pressed={ratings[selected.id] === i + 1}
                  onClick={() => rate(selected.id, i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            {!!ratings[selected.id] && (
              <>
                <button className="link" onClick={() => rate(selected.id, 0)}>
                  Clear rating
                </button>{" "}
                ·{" "}
                <button
                  className="link"
                  onClick={() => {
                    A(null);
                    go(1);
                  }}
                >
                  See my picks →
                </button>
              </>
            )}
            <p>
              <button className="link" onClick={() => details(selected)}>
                Load synopsis from Jikan
              </button>{" "}
              ·{" "}
              <a
                target="_blank"
                rel="noreferrer"
                href={"https://myanimelist.net/anime/" + selected.id}
              >
                MyAnimeList ↗
              </a>
            </p>
            <p aria-live="polite">{info}</p>
            <h3>Similar anime</h3>
            {rank(shows, { [selected.id]: 10 }, pairs)
              .slice(0, 4)
              .map((b) => (
                <button className="related" key={b.id} onClick={() => A(b)}>
                  {b.title} →
                </button>
              ))}
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
