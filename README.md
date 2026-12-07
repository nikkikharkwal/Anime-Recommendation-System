# Animania · Anime Recommendation System

The current app lives in [animania](animania/README.md). Rate a few anime and open **For you** to explore personalised suggestions. The app combines historical viewer preferences with genre similarity and runs without signing in.

[Open the GitHub Pages demo after deployment](https://nikkikharkwal.github.io/Anime-Recommendation-System/)

## Development

Use Node 24 and run the following commands from the repository root.

```sh
cd animania
npm ci
npm test
npm run build
npx vite preview
```

The original Flask and React prototype remains at the repository root for reference. See [original notes](ORIGINAL.md). Deploy only the new app.

## Publish

Select **Settings → Pages → Source → GitHub Actions**. Merge the update into main or run the Animania workflow on main. Once the deployment succeeds, replace the old Heroku URL in the repository About panel with the Pages URL shown by Actions. Adjust the demo link above if using a custom domain.
