<div align="center">

<a href="https://nikkikharkwal.github.io/Anime-Recommendation-System/"><img src="animania/public/hero.webp" width="100%" alt="Frieren and her party • Open Animania"></a>

<sub>アニメマニア　✦　SEASON 02　✦　A PROJECT BY NIKHILESH SINGH</sub>

# ANIMANIA

### Your next anime obsession is loading…

You spent 47 minutes picking a 23-minute episode. We need to talk.

<a href="https://nikkikharkwal.github.io/Anime-Recommendation-System/"><img src="https://img.shields.io/badge/%E2%96%B6_LAUNCH_ANIMANIA-88F7C8?style=for-the-badge" alt="Launch Animania"></a>
<a href="https://github.com/nikkikharkwal/Anime-Recommendation-System/actions/workflows/animania.yml"><img src="https://github.com/nikkikharkwal/Anime-Recommendation-System/actions/workflows/animania.yml/badge.svg?branch=main" alt="Build and deployment status"></a>

**[Play the demo](https://nikkikharkwal.github.io/Anime-Recommendation-System/)**　·　[How it works](#the-algorithm-arc)　·　[Run locally](#run-locally)

</div>

---

## 🎧 Drop your ratings. Get a watchlist.

Pick a few anime from the **61-title catalogue**, give them a score out of 10, then open **For you**. Animania ranks what you haven't seen and tells you which favourites influenced its picks.

Give it your hot takes, too. That perfectly respectable show you gave a 2 actually changes the ranking.

## 🌀 The plot twist

Say you live for psychological thrillers. Start with just these two ratings.

<div align="center">

<img src="animania/public/art/1535.webp" width="130" alt="Death Note">　<img src="animania/public/art/9253.webp" width="130" alt="Steins;Gate">

**Death Note** · 10/10　　**Steins;Gate** · 9/10

↓　YOUR TOP FIVE　↓

<table>
<tr>
<td align="center" width="20%"><img src="animania/public/art/13601.webp" width="135" alt="Psycho-Pass poster"><br><b>01</b><br>Psycho-Pass</td>
<td align="center" width="20%"><img src="animania/public/art/31043.webp" width="135" alt="Erased poster"><br><b>02</b><br>Erased</td>
<td align="center" width="20%"><img src="animania/public/art/37779.webp" width="135" alt="The Promised Neverland poster"><br><b>03</b><br>The Promised Neverland</td>
<td align="center" width="20%"><img src="animania/public/art/1575.webp" width="135" alt="Code Geass poster"><br><b>04</b><br>Code Geass</td>
<td align="center" width="20%"><img src="animania/public/art/19.webp" width="135" alt="Monster poster"><br><b>05</b><br>Monster</td>
</tr>
</table>

</div>

Now give **Monster a 2/10**. Controversial? Absolutely. **Code Geass jumps from #4 to #1.**

That's a real result from the ranking engine. [Try it yourself ↗](https://nikkikharkwal.github.io/Anime-Recommendation-System/)

## 🍿 What's in the app?

| Your mood | Where to go |
| --- | --- |
| “I only remember the Japanese title.” | **Discover** searches English and romanised names. |
| “I have two hours and zero commitment.” | Filter by **Movie**, pick a genre and sort by rating or year. |
| “Give me something with the same energy.” | Open a title and check **Similar anime**. |
| “Why is this on my feed?” | **For you** names the strongest positive influence when there's a match. |
| “I'll totally watch this later.” | Bookmark it in **My list**. Your watched titles and average rating live there too. |

No sign-up. Your ratings stay in this browser. Clearing site data clears your list, so keep that in mind before your next reset.

<a id="the-algorithm-arc"></a>

## 🧠 The algorithm arc

**Python does the homework. TypeScript handles your next hot take.**

1. **Learn from viewers.** An offline Python script counts how often people rated the same two titles at least 8/10. It keeps pairs with at least ten shared fans and calculates cosine similarity.
2. **Mix in genre overlap.** When viewer data exists, the engine blends **55% genre similarity** with **45% viewer similarity**. Newer or less-covered pairs use genres alone.
3. **Make it personal.** High ratings lift similar titles. Low ratings push them down. Watched titles leave the pool, and the browser ranks the rest immediately.

[Read the ranking code](animania/engine.ts) · [Inspect the training script](animania/train.py) · [See the tests](animania/tests.mjs)

### Did it beat “just show what's popular”?

Yes, in a historical test of the **collaborative component**. The evaluation hid one favourite for each of **8,932 viewers** and checked whether it appeared in their first ten recommendations.

| Method | Recall@10 |
| --- | ---: |
| Most popular titles | 64.02% |
| Viewer similarity | **70.01%** |
| Improvement | **+5.99 percentage points** |

The test covers this small catalogue and older viewing data. The full hybrid ranking still needs its own evaluation. [Reproduce the benchmark](animania/README.md#reproduce-the-benchmark)

<a id="run-locally"></a>

## 🛠️ Run locally

You'll need Git and Node.js 24. The precomputed similarity scores ship with the app, so you can skip training.

```bash
git clone https://github.com/nikkikharkwal/Anime-Recommendation-System.git
cd Anime-Recommendation-System/animania
npm ci
npm test
npx vite
```

Open the local URL Vite prints. Run `npm run build` for a production build in `dist/`.

<details>
<summary><b>📼 The four-year time skip</b></summary>

The original version used React, Flask, MongoDB and Google Sheets. When the Heroku demo went offline, I brought the project back with React, TypeScript, Vite and an offline Python training pipeline.

The current app lives in [animania/](animania/). GitHub Actions runs the tests, builds it and publishes it to GitHub Pages on pushes to main. The [original project notes](ORIGINAL.md) and root-level prototype are still here if you're curious about season one.

</details>

<details>
<summary><b>🎬 Data and artwork credits</b></summary>

Historical ratings come from the [Cooper Union Anime Recommendations Database](https://www.kaggle.com/datasets/CooperUnion/anime-recommendations-database). Catalogue scores are a snapshot. Posters and title aliases come from [MyAnimeList](https://myanimelist.net/), the Frieren banner comes from [AniList](https://anilist.co/anime/154587), and optional synopses use [Jikan v4](https://docs.jikan.moe/). Artwork belongs to its respective rights holders.

</details>

---

<div align="center">

**次回予告　//　NEXT EPISODE**

[Find your next watch ↗](https://nikkikharkwal.github.io/Anime-Recommendation-System/)

<sub>Built by <a href="https://github.com/nikkikharkwal">Nikhilesh Singh</a>　✦　If you found a new favourite, leave a ⭐</sub>

</div>
