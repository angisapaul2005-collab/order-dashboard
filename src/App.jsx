import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, AppBar, Box, Button, Card, CardActionArea, CardContent, CardMedia, Chip,
  CircularProgress, Container, Dialog, DialogActions, DialogContent, DialogTitle,
  Divider, IconButton, InputAdornment, LinearProgress, Pagination, Rating,
  Snackbar, Stack, TextField, Toolbar, Tooltip, Typography,
} from "@mui/material";
import MovieFilterRoundedIcon from "@mui/icons-material/MovieFilterRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import "./styles.css";

const API_URL = "https://www.omdbapi.com/";
const PAGE_SIZE = 10;
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};
const savedApiKey = () => {
  try { return localStorage.getItem("movie-search-omdb-key") || ""; } catch { return ""; }
};

function Poster({ src, title, className = "" }) {
  const [failed, setFailed] = useState(false);
  return src && src !== "N/A" && !failed ? (
    <CardMedia component="img" image={src} alt={`${title} poster`} className={className} onError={() => setFailed(true)} />
  ) : (
    <Box className={`poster-fallback ${className}`} role="img" aria-label={`No poster available for ${title}`}>
      <MovieFilterRoundedIcon sx={{ fontSize: 38, opacity: 0.6 }} />
      <span>POSTER UNAVAILABLE</span>
    </Box>
  );
}

function MovieCard({ movie, favorite, onFavorite, onOpen }) {
  return (
    <Card className="movie-card" elevation={0}>
      <Box className="poster-wrap">
        <CardActionArea onClick={() => onOpen(movie)} aria-label={`View details for ${movie.Title}`}>
          <Poster src={movie.Poster} title={movie.Title} className="movie-poster" />
        </CardActionArea>
        <Tooltip title={favorite ? "Remove from favorites" : "Add to favorites"}>
          <IconButton className="favorite-button" aria-label={favorite ? "Remove from favorites" : "Add to favorites"} onClick={() => onFavorite(movie)}>
            {favorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
          </IconButton>
        </Tooltip>
      </Box>
      <CardActionArea onClick={() => onOpen(movie)}>
        <CardContent className="movie-card-content">
          <Typography className="movie-title" title={movie.Title}>{movie.Title}</Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
            <Typography variant="body2" color="text.secondary">{movie.Year}</Typography>
            <Chip size="small" label={movie.Type || "Movie"} className="type-chip" />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default function App() {
  const [apiKey, setApiKey] = useState(savedApiKey);
  const [draftKey, setDraftKey] = useState("");
  const [keyDialog, setKeyDialog] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [favorites, setFavorites] = useState(() => readStorage("movie-search-favorites", []));
  const [showFavorites, setShowFavorites] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(searchText.trim()), 400);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    try { localStorage.setItem("movie-search-favorites", JSON.stringify(favorites)); } catch { /* Storage may be disabled. */ }
  }, [favorites]);

  useEffect(() => {
    if (showFavorites) return undefined;
    if (!debouncedQuery) {
      setResults([]);
      setTotalResults(0);
      setError("");
      setLoading(false);
      return undefined;
    }
    if (!apiKey) {
      setResults([]);
      setTotalResults(0);
      setError("Add your OMDb API key to search movies.");
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    const params = new URLSearchParams({ apikey: apiKey, s: debouncedQuery, type: "movie", page: String(page) });
    setLoading(true);
    setError("");
    fetch(`${API_URL}?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Movie service returned ${response.status}. Please try again.`);
        return response.json();
      })
      .then((data) => {
        if (data.Response === "False") {
          setResults([]);
          setTotalResults(0);
          setError(data.Error === "Movie not found!" ? "No movies found. Try another title." : data.Error || "Search failed.");
          return;
        }
        setResults(data.Search || []);
        setTotalResults(Number(data.totalResults) || 0);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message || "Could not connect to OMDb. Check your connection and try again.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [apiKey, debouncedQuery, page, showFavorites]);

  useEffect(() => {
    if (!selectedMovie || !apiKey) {
      setDetails(null);
      setDetailsLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    const params = new URLSearchParams({ apikey: apiKey, i: selectedMovie.imdbID, plot: "full" });
    setDetails(null);
    setDetailsError("");
    setDetailsLoading(true);
    fetch(`${API_URL}?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load movie details.");
        return response.json();
      })
      .then((data) => {
        if (data.Response === "False") throw new Error(data.Error || "Could not load movie details.");
        setDetails(data);
      })
      .catch((requestError) => { if (requestError.name !== "AbortError") setDetailsError(requestError.message); })
      .finally(() => { if (!controller.signal.aborted) setDetailsLoading(false); });
    return () => controller.abort();
  }, [selectedMovie, apiKey]);

  const filteredFavorites = useMemo(() => {
    const term = debouncedQuery.toLowerCase();
    return favorites.filter((movie) => !term || movie.Title.toLowerCase().includes(term));
  }, [favorites, debouncedQuery]);
  const activeMovies = showFavorites ? filteredFavorites : results;
  const pageCount = Math.max(1, Math.min(100, Math.ceil((showFavorites ? filteredFavorites.length : totalResults) / PAGE_SIZE)));
  const pagedMovies = showFavorites ? filteredFavorites.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : activeMovies;
  const favoriteIds = useMemo(() => new Set(favorites.map((movie) => movie.imdbID)), [favorites]);

  function toggleFavorite(movie) {
    if (favoriteIds.has(movie.imdbID)) {
      setFavorites((current) => current.filter((item) => item.imdbID !== movie.imdbID));
      setToast("Removed from favorites");
    } else {
      setFavorites((current) => [...current, movie]);
      setToast("Added to favorites");
    }
  }

  function saveApiKey() {
    const cleaned = draftKey.trim();
    if (!cleaned) return;
    setApiKey(cleaned);
    try { localStorage.setItem("movie-search-omdb-key", cleaned); } catch { /* Key remains available for this session. */ }
    setKeyDialog(false);
    setDraftKey("");
    setPage(1);
  }

  function clearApiKey() {
    setApiKey("");
    try { localStorage.removeItem("movie-search-omdb-key"); } catch { /* Ignore unavailable storage. */ }
    setToast("API key removed from this browser");
  }

  function changeSearch(value) {
    setSearchText(value);
    setPage(1);
    if (showFavorites) setError("");
  }

  return (
    <Box className="movie-app">
      <AppBar position="static" elevation={0} className="topbar">
        <Toolbar className="topbar-inner">
          <Box className="brand"><span className="brand-mark"><MovieFilterRoundedIcon /></span><Typography variant="h6" fontWeight={800}>ReelScout</Typography></Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button className={`favorites-toggle ${showFavorites ? "active" : ""}`} startIcon={<FavoriteRoundedIcon />} onClick={() => { setShowFavorites((value) => !value); setPage(1); setError(""); }}>
              Favorites <span className="favorite-count">{favorites.length}</span>
            </Button>
            <Tooltip title={apiKey ? "Change OMDb API key" : "Add OMDb API key"}>
              <IconButton className="key-button" aria-label="OMDb API key settings" onClick={() => { setDraftKey(apiKey); setKeyDialog(true); }}><KeyRoundedIcon /></IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" className="main-content">
        <Box className="hero">
          <div className="hero-copy">
            <Chip label="MOVIE DISCOVERY" className="hero-chip" />
            <Typography component="h1" className="hero-title">Find your next<br /><span>favorite film.</span></Typography>
            <Typography className="hero-subtitle">Search movies, explore the details, and keep your favorites close.</Typography>
            {!apiKey && <Button variant="text" startIcon={<KeyRoundedIcon />} onClick={() => setKeyDialog(true)} className="setup-key-link">Connect your free OMDb key to get started</Button>}
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-ticket"><MovieFilterRoundedIcon /><span>YOUR NEXT<br />GREAT WATCH</span><b>✦</b></div><span className="spark spark-a">✦</span><span className="spark spark-b">✧</span></div>
        </Box>

        <Box component="section" className="search-section" aria-label="Movie search">
          <TextField
            value={searchText}
            onChange={(event) => changeSearch(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") { setDebouncedQuery(searchText.trim()); setPage(1); } }}
            placeholder={showFavorites ? "Search your saved favorites…" : "Search by movie title…"}
            fullWidth
            className="search-field"
            inputProps={{ "aria-label": "Search movie titles" }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment>,
              endAdornment: searchText && <InputAdornment position="end"><IconButton aria-label="Clear search" size="small" onClick={() => changeSearch("")}><CloseRoundedIcon fontSize="small" /></IconButton></InputAdornment>,
            }}
          />
          <div className="search-hint">{showFavorites ? "Your personal movie shelf" : "Search results are powered by OMDb"}{loading && <CircularProgress size={15} sx={{ ml: 1 }} />}</div>
        </Box>

        {loading && <LinearProgress className="loading-bar" />}
        {!apiKey && !showFavorites && searchText.trim() && <Alert severity="info" className="inline-alert" action={<Button color="inherit" size="small" onClick={() => setKeyDialog(true)}>Add key</Button>}>Add your OMDb API key to search movies.</Alert>}
        {error && apiKey && <Alert severity={error.includes("No movies") ? "info" : "error"} className="inline-alert">{error}</Alert>}

        <Box className="results-heading">
          <div><Typography variant="h5" fontWeight={800}>{showFavorites ? "Your favorites" : debouncedQuery ? "Search results" : "Start exploring"}</Typography>
            <Typography variant="body2" color="text.secondary">{showFavorites ? `${filteredFavorites.length} saved ${filteredFavorites.length === 1 ? "movie" : "movies"}` : debouncedQuery && totalResults ? `${totalResults.toLocaleString()} movies found` : !debouncedQuery ? "Type a title above to discover movies" : ""}</Typography></div>
          {showFavorites && favorites.length > 0 && <Button color="inherit" size="small" onClick={() => { setFavorites([]); setToast("Favorites cleared"); }}>Clear favorites</Button>}
        </Box>

        {showFavorites && !filteredFavorites.length ? <Box className="empty-state"><FavoriteBorderRoundedIcon /><Typography variant="h6" fontWeight={700}>{favorites.length ? "No favorites match that search" : "Your favorites shelf is empty"}</Typography><Typography color="text.secondary">Save movies with the heart button and they’ll show up here.</Typography></Box>
          : !showFavorites && !debouncedQuery ? <Box className="empty-state discover-state"><MovieFilterRoundedIcon /><Typography variant="h6" fontWeight={700}>A world of movies awaits</Typography><Typography color="text.secondary">Enter a title in the search bar to find movies, ratings, and more.</Typography>{!apiKey && <Button variant="contained" startIcon={<KeyRoundedIcon />} onClick={() => setKeyDialog(true)} sx={{ mt: 2 }}>Set up OMDb key</Button>}</Box>
            : !loading && pagedMovies.length > 0 ? <div className="movie-grid">{pagedMovies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} favorite={favoriteIds.has(movie.imdbID)} onFavorite={toggleFavorite} onOpen={setSelectedMovie} />)}</div>
              : !loading && !error && !showFavorites ? <Box className="empty-state"><SearchRoundedIcon /><Typography color="text.secondary">No movies to show yet.</Typography></Box> : null}

        {pagedMovies.length > 0 && <Box className="pagination-row"><Typography variant="body2" color="text.secondary">Page {page} of {pageCount}</Typography><Pagination page={page} count={pageCount} onChange={(_, value) => setPage(value)} color="primary" shape="rounded" size="large" /></Box>}
        <footer className="app-footer">Movie information and posters provided by OMDb · Favorites are saved in this browser</footer>
      </Container>

      <Dialog open={keyDialog} onClose={() => setKeyDialog(false)} fullWidth maxWidth="xs" PaperProps={{ className: "key-dialog" }}>
        <DialogTitle className="dialog-title">Connect OMDb <IconButton aria-label="Close" onClick={() => setKeyDialog(false)}><CloseRoundedIcon /></IconButton></DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Get a free API key from <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noreferrer">omdbapi.com</a>, then add it here.</Typography>
          <TextField autoFocus fullWidth label="OMDb API key" type="password" value={draftKey} onChange={(event) => setDraftKey(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") saveApiKey(); }} placeholder="Enter your key" />
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1.5 }}>Your key is saved only in this browser and is never included in the deployed app files.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, justifyContent: "space-between" }}>
          {apiKey ? <Button color="error" onClick={clearApiKey}>Remove key</Button> : <span />}
          <Stack direction="row" spacing={1}><Button onClick={() => setKeyDialog(false)}>Cancel</Button><Button variant="contained" disabled={!draftKey.trim()} onClick={saveApiKey}>Save key</Button></Stack>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(selectedMovie)} onClose={() => setSelectedMovie(null)} fullWidth maxWidth="md" PaperProps={{ className: "details-dialog" }}>
        {selectedMovie && <>
          <DialogTitle className="detail-close"><IconButton aria-label="Close movie details" onClick={() => setSelectedMovie(null)}><CloseRoundedIcon /></IconButton></DialogTitle>
          <DialogContent className="detail-content">
            <div className="detail-layout">
              <div className="detail-poster"><Poster src={details?.Poster || selectedMovie.Poster} title={selectedMovie.Title} /></div>
              <div className="detail-copy">
                <Chip label={details?.Rated && details.Rated !== "N/A" ? details.Rated : selectedMovie.Type} className="detail-type" />
                <Typography component="h2" className="detail-title">{details?.Title || selectedMovie.Title}</Typography>
                <Typography color="text.secondary">{[details?.Year || selectedMovie.Year, details?.Runtime, details?.Genre].filter((v) => v && v !== "N/A").join(" · ")}</Typography>
                <Divider sx={{ my: 2 }} />
                {detailsLoading && <Box sx={{ py: 1 }}><LinearProgress /></Box>}
                {detailsError && <Alert severity="error" sx={{ mb: 2 }}>{detailsError}</Alert>}
                {details?.imdbRating && details.imdbRating !== "N/A" && <Box className="imdb-score"><StarRoundedIcon /><strong>{details.imdbRating}</strong><Rating size="small" max={5} precision={0.1} value={Number(details.imdbRating) / 2} readOnly /><span>/ 10 IMDb</span></Box>}
                {details?.Ratings?.length > 0 && <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ my: 1.5 }}>{details.Ratings.map((rating) => <Chip key={rating.Source} variant="outlined" label={`${rating.Source}: ${rating.Value}`} />)}</Stack>}
                <Typography className="plot-text">{details?.Plot && details.Plot !== "N/A" ? details.Plot : detailsLoading ? "Loading synopsis…" : "No plot summary is available."}</Typography>
                <div className="detail-meta">
                  {[["Director", details?.Director], ["Cast", details?.Actors], ["Writer", details?.Writer], ["Awards", details?.Awards]].filter(([, value]) => value && value !== "N/A").map(([label, value]) => <p key={label}><b>{label}</b><span>{value}</span></p>)}
                </div>
                <Button variant={favoriteIds.has(selectedMovie.imdbID) ? "contained" : "outlined"} startIcon={favoriteIds.has(selectedMovie.imdbID) ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />} onClick={() => toggleFavorite(selectedMovie)} sx={{ mt: 2 }}>{favoriteIds.has(selectedMovie.imdbID) ? "Saved to favorites" : "Add to favorites"}</Button>
              </div>
            </div>
          </DialogContent>
        </>}
      </Dialog>

      <Snackbar open={Boolean(toast)} autoHideDuration={2400} onClose={() => setToast("")} message={toast} anchorOrigin={{ vertical: "bottom", horizontal: "center" }} />
    </Box>
  );
}
