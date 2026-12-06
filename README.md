# ReelScout Movie Search

A responsive React movie search application powered by the OMDb API. Search titles, browse paginated results, view movie details and ratings, and save favorites in your browser.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Select the key icon, paste an OMDb API key, and save it. The key is stored in that browser's local storage and is not part of the source files or deployment build. Each browser using the app needs its own key.

Request an OMDb API key at <https://www.omdbapi.com/apikey.aspx>.

## Features

- Debounced movie title search
- OMDb search pagination
- Movie poster, full plot, cast, director, and ratings
- Add/remove favorites and browse the saved list
- Responsive layout and missing-poster fallback
- Favorite list and API key persist in local browser storage

## Build

```powershell
npm run build
```
