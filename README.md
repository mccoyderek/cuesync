# CueSync

Music curation tool for video editors and filmmakers. Find the perfect track for any scene using Spotify's catalog, scored and ranked by key, BPM, mood, genre, and more.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Spotify Developer App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click **Create App**
3. Fill in the app name (e.g., "CueSync") and description
4. Set the **Redirect URI** to: `http://localhost:5173/callback`
5. Check **Web API** under "Which API/SDKs are you planning to use?"
6. Save your app and copy the **Client ID**

### 3. Get a GetSongBPM API Key (for key & BPM data)

1. Go to [GetSongBPM API](https://getsongbpm.com/api)
2. Register for a free API key
3. Copy the API key

### 4. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and add your keys:

```
VITE_SPOTIFY_CLIENT_ID=your_client_id_here
VITE_GETSONGBPM_API_KEY=your_getsongbpm_key_here
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and log in with your Spotify account.

## Build for production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Features

- **Spotify Search** — Search Spotify's catalog with smart query building from filters
- **Smart Scoring** — Tracks ranked by weighted match score (key, BPM, genre, mood, year, instruments)
- **Key & BPM Data** — Musical key and tempo powered by [GetSongBPM](https://getsongbpm.com)
- **Key Matching** — Select target key with circle-of-fifths harmonic compatibility
- **Preset System** — One-click filter presets for Wedding, Sports, Cinematic, Travel, Corporate, Social Media, and Music Video categories
- **Favorites** — Save tracks to a shortlist stored in localStorage
- **Playlist Export** — Save results or favorites as a Spotify playlist
- **Dark Theme** — Designed for editors working in dark environments

## Tech Stack

- Vite + React
- Tailwind CSS v4
- React Router
- Spotify Web API (OAuth 2.0 PKCE)
- [GetSongBPM API](https://getsongbpm.com) — Key and BPM data
