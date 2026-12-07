# Animania

An anime discovery app by Nikhilesh Singh. Open a title, rate it from 1 to 10, then select **For you**. Search 61 titles by English or romanised name, filter by genre or format, and keep a watchlist. Ratings and lists stay in this browser. Clearing site data removes them. There is no account migration or cloud sync.

## Run locally

Use Node 24. Run `npm ci`, `npm test`, then `npm run build`. Serve the resulting directory with `npx vite preview`. For development run `npx vite`. No API keys are needed. Optional synopses use [Jikan v4](https://docs.jikan.moe/) and may be unavailable or rate limited.

## Ranking

Python precomputes sparse item similarities from viewers who rated titles at least 8. Each pair needs ten shared viewers. The React and TypeScript client combines 55% genre cosine similarity with 45% viewer cosine similarity when available. Otherwise it uses genres alone. Each rating scales that contribution from −1 to +1. Rated titles are excluded. Catalogue score and ID break ties. The strongest positive contributor explains each match.

## Reproduce the benchmark

Download the [Cooper Union Anime Recommendations Database](https://www.kaggle.com/datasets/CooperUnion/anime-recommendations-database). Run `python train.py path/to/archive.zip` from this directory using Python 3. It evaluates the collaborative component, then rebuilds pairs.json on all users. Raw user records are excluded from the deployment.

Every fifth user ID is reserved for evaluation. Among 8,932 eligible users with at least three favourites in the catalogue, one favourite per person is hidden deterministically. The collaborative model recovered it in the top ten 70.01% of the time, versus 64.02% for popularity. Precision@10 was 7.00%. This small, historical catalogue favours older titles. These figures apply only to the collaborative component. The deployed hybrid ranking needs separate evaluation.

## Credits

Catalogue scores are a snapshot. Posters and aliases come from [MyAnimeList](https://myanimelist.net/), with individual links in the app. The Frieren banner comes from [AniList](https://anilist.co/anime/154587). Artwork belongs to its respective rights holders. Review redistribution permissions before broader publication.
