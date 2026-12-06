# ReelScout Movie Search

A responsive React movie search application powered by OMDb. Search titles with a 400 ms debounce, browse paginated results, view movie details and ratings, and save favorites in the browser.

## Local development

Create a `.env.local` file in the project root with this line, replacing the value with your OMDb key:

```text
VITE_OMDB_API_KEY=your_omdb_key
```

Then run:

```powershell
npm.cmd run dev
```

The local development server calls OMDb directly. `.env.local` is ignored by Git. Do not use a `VITE_` variable for production because client-side variables are included in browser code.

## Vercel deployment

In the Vercel project, open **Settings → Environment Variables** and add:

- **Name:** `OMDB_API_KEY`
- **Value:** your OMDb API key
- **Environments:** Production, Preview, and Development

Save the variable and redeploy. Production movie requests go through `api/omdb.js`, which reads the key on the server and does not expose it in the app bundle.

## Features

- Debounced movie title search and request cancellation
- OMDb search pagination
- Movie poster, full plot, cast, director, and ratings
- Add/remove favorites and browse the saved list
- Responsive layout and missing-poster fallback

## Build

```powershell
npm.cmd run build
```
