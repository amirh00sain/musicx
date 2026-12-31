<div align="center">
  <img src="assets/banner.svg" alt="MusicX — SoundCloud streaming, live radio and playlists" width="100%" />
</div>

<br/>

**MusicX** is a dark, mobile-first music web app for people who just want to press play. Discover new tracks on a home feed that refreshes itself, tune in to free live radio, search a world of songs and genres, and keep your favorites in playlists that keep playing even offline — all wrapped in a smooth player that feels right at home on your phone.

<div align="center">
  <img src="assets/divider.svg" alt="" width="100%" />
</div>

## 🎧 What's inside

<div align="center">
  <img src="assets/features.svg" alt="MusicX features: fresh picks every few hours, search, live radio, offline playlists, a native-feeling player and rich visual detail" width="100%" />
</div>

## 📱 A closer look

<div align="center">
  <img src="assets/showcase.svg" alt="MusicX Home feed and Now Playing screen" width="100%" />
</div>

A few extra touches you'll notice as you use it:

- **Your own corner** — create a free account to keep your playlists, recommendations and preferences personal to you. Passwords are stored as salted hashes, and your session stays in an HttpOnly cookie.
- **Recommendations that follow your taste** — every playlist you fill gets its own "Recommended for you" row, built from the songs you added most recently.
- **Tiny sounds, big feel** — taps, scrolls, playback and even typing each have their own soft, glassy sound, synthesized live in your browser (no audio files to download). Prefer silence? Switch them off from the profile menu.
- **Easy on every phone** — a lightweight mode switches on automatically on slower devices (or add `?perf=lite` to the address), keeping everything silky smooth.

## 🛠️ Under the hood

MusicX is a small, self-contained web app: a React interface in the browser and a Python (FastAPI) backend powered by yt-dlp and SQLite, all packed into one Docker image. It needs no API keys — music comes from SoundCloud, radio comes from free 24/7 stations (SomaFM, Radio Paradise and NTS), and artwork is cached once on the server so the app stays quick. Audio streams directly to your browser from the source.

## 🚀 Get started

With Docker installed, run it locally in two commands:

```bash
docker build -t musicx .
docker run --rm -p 8080:8080 -v musicx-data:/data musicx
```

Then open **http://localhost:8080**.

Deploying to the cloud? Point Railway at this repo and mount a volume at `/data` so your accounts and music data survive redeploys — and keep it to a single instance, since the refresh scheduler lives inside the app.

## 🔗 Links

- 💬 Telegram — [t.me/amirh00sain](https://t.me/amirh00sain)
- 🐙 GitHub — [@amirh00sain](https://github.com/amirh00sain)

<br/>

<div align="center">
  <img src="assets/footer.svg" alt="MusicX — press play. Stay a while." width="100%" />
</div>

<sub align="center">UI sounds were ported from **lookmv**. MusicX is an independent project and is not affiliated with SoundCloud, SomaFM, Radio Paradise or NTS.</sub>
