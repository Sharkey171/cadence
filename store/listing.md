# Google Play listing for Seylumi

Everything Google Play Console asks for when you create the listing. Copy and paste.

## App details

- **App name:** Seylumi: Offline Music Player
- **Package name (app ID):** `io.github.sharkey171.seylumi`
- **Category:** Music & Audio
- **Free or paid:** Free
- **Contains ads:** No (videos played from YouTube show YouTube's own adverts)
- **Website:** https://sharkey171.github.io/cadence/
- **Privacy policy:** https://sharkey171.github.io/cadence/privacy.html

## Short description (80 characters max)

Play your own music offline, plus free radio, podcasts and free music.

## Full description

Seylumi™ is a music player for the songs you already own. Add the music files stored on your phone and play them anywhere, with no internet connection, no account and no subscription.

YOUR MUSIC, OFFLINE
• Plays MP3, M4A/AAC, FLAC, WAV, OGG and Opus files
• Songs, albums, artists, genres and decades, built from the tags inside your files
• Playlists, smart playlists and liked songs
• Queue, smart shuffle, repeat, gapless playback and crossfade
• Star ratings, and Daily Mixes made from your own music every day
• Import playlists from Spotify (via Exportify) and other apps
• Lock-screen and headphone controls

SOUND
• Five-band equalizer with presets
• Volume levelling, so quiet and loud songs match
• Sleep timer

LYRICS AND COVERS
• Lyrics that follow along with the song
• Karaoke mode: big words that light up as the song plays
• Missing album covers and lyrics found for you and kept for offline use
• Short artist biographies

FREE TO LISTEN
• Internet radio from every country, by genre, or by station address
• Podcasts: search, follow, stream, or download episodes for offline listening
• Up next list, mark episodes as played, and new episodes downloaded by themselves
• Free music and live concert recordings from the Internet Archive
• Play YouTube and YouTube Music links in YouTube's own player

MADE FOR EVERYDAY USE
• Car mode with extra-large buttons
• Listening stats, and Your year in music as a picture to share
• Themes, larger text and Now Playing animations
• Automatic backup reminders for your playlists and likes
• In nine languages, including Irish
• Select several songs at once, drag to reorder, find duplicates

PRIVATE BY DESIGN
Your music, playlists and listening history stay on your device. Seylumi has no account, no tracking and no adverts of its own. Visits are counted anonymously, without cookies.

Seylumi plays music files you already have. It does not download or provide copyrighted music.

## Graphics (all in this folder)

- **App icon (512 × 512):** `../icons/icon-512.png`
- **Feature graphic (1024 × 500):** `feature-graphic.png`
- **Phone screenshots (1080 × 1920), upload in this order:** `1-home.png`, `2-now-playing.png`, `3-karaoke.png`, `4-daily-mix.png`, `5-library.png`, `6-year-in-music.png`, `7-radio.png`, `8-equalizer.png`
- To retake them all: `node tools/store-shots.js` (made-up artists, covers, lyrics and stations)

## Answers for the Play Console questionnaires

- **Data safety:** Seylumi counts visits anonymously with GoatCounter, so answer:
  - Does your app collect or share user data? **Yes** (collect).
  - Data type: **App activity → App interactions** (which screen was opened). Collected, **not shared**, **processed ephemerally: No**, **required** (users can't turn it off), purpose **Analytics**.
  - Data type: **Device or other IDs: No.** **Location: No** (the country is worked out from the internet address, which isn't stored).
  - Is data encrypted in transit? **Yes.** Can users request deletion? **No** (nothing identifies them).
  - Music, playlists and listening history never leave the device.
- **Content rating:** no violence, no sexual content, no gambling. The app can play user-chosen internet radio, podcasts and YouTube videos, so answer "Yes" where asked whether users can reach content from the internet.
- **Target audience:** 13 and over.
- **News app:** No.
- **Government app:** No.
- **Financial features:** None.
- **Health features:** None.
