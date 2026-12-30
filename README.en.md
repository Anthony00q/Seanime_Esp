<p align="center">
<a href="https://github.com/Anthony00q/Seanime_Esp">
<img src="docs/images/seanime-logo.png" alt="preview" width="70px"/>
</a>
</p>

<h1 align="center"><b>Seanime Esp</b></h1>

<p align="center">
<img src="docs/images/hero_mockup.png" alt="preview" width="100%"/>
  <b>Multilingual Fork of Seanime (with main focus on Spanish)</b> — Media server with web interface and desktop app for anime and manga
</p>

<p align="center">
  <a href="./README.md">Español</a> |
  <a href="./README.pt.md">Português</a> |
  <strong>English</strong>
</p>

<p align="center">
  <a href="https://github.com/5rahim/seanime">Original Project</a> |
  <a href="https://seanime.app/docs">Documentation</a> |
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">Latest release</a> |
  <a href="https://seanime.app/docs/policies">Copyright</a>
</p>

<div align="center">
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">
    <img src="https://img.shields.io/github/v/release/Anthony00q/Seanime_Esp?style=flat-square&color=blue" alt="version" />
  </a>
  <a href="./seanime-web/src/locales/registry.json">
    <img src="https://img.shields.io/badge/Interface-multilingual-blue?style=flat-square" alt="Multilingual interface" />
  </a>
</div>

<h5 align="center">
If you like the project, leave a star on this and the <a href="https://github.com/5rahim/seanime">original repository</a>! ⭐️
</h5>

> [!NOTE]
> **The original Seanime is in maintenance mode.** Development has shifted to [Caye](https://usecaye.com). Seanime will still receive critical bug fixes, with less frequent releases and slower responses.

---

## What is this fork?

This is a **multilingual fork** of the [Seanime](https://github.com/5rahim/seanime) project created by [5rahim](https://github.com/5rahim).

**Goal:** I maintain this fork to use Seanime in Spanish and share the translations with anyone who needs them. I also maintain other languages and bring in updates from the original project when I can.

**Branch structure:**
- `main` → pure mirror of upstream (no modifications)
- `traducciones` → working branch with translations

> [!IMPORTANT]
> Seanime does not provide, host or distribute media content. Users are responsible for obtaining content through legal means and complying with local laws. Extensions listed in the app are not affiliated with Seanime and may be removed if they violate copyright laws.

---

## Features

- **Cross-platform**: Web interface and desktop app for Windows, Linux and macOS, accessible from iOS and Android devices.
- **Seanime Denshi**: Desktop client with integrated video player based on libmpv (SSA/ASS subtitles, shaders and more).
- **AniList Integration**: Browse and manage your lists, discover anime and manga.
- **Custom Sources**: Support for adding anime and manga not on AniList.
- **Library Management**: Fast and smart scanning of local files without strict naming conventions or mandatory folder structures.
- **Torrent Integration**: Integrated torrent search engine via extensions and download support with qBittorrent, Transmission, TorBox, Real-Debrid, AllDebrid and Premiumize.
- **Torrent Streaming**: Stream torrents directly to the video player without waiting for downloads (supports BitTorrent, TorBox, Real-Debrid, AllDebrid and Premiumize).
- **Online Streaming**: Watch anime from online sources directly in the app via extensions.
- **Automatic Downloads**: Track and automatically download new episodes with customizable filters and advanced features (prioritization, scoring, delay, etc.).
- **Extension Catalog**: In-app repository to install and manage extensions for online streaming, manga sources and torrent providers.
- **Manga Reader**: Read chapters from your local library or via extensions with a unified interface.
- **Transcoding and Direct Play**: Stream your library to any device's web browser with on-the-fly transcoding or direct play.
- **External Player Support**: Seamless integration with MPV, VLC and MPC-HC on desktop.
- **Mobile Player Integration**: Open files and streams in mobile players (Outplayer, VLC, etc.) via intents or deep links.
- **Playlists**: Create and manage playlists for a continuous viewing experience.
- **Customizable Interface**: Customize the UI with color themes, background images and layout options.
- **Discord Rich Presence**: Automatically display your viewing activity.
- **Offline Mode**: Access your anime and manga library without internet connection.
- **Calendar**: Track upcoming releases and missed episodes.

---

## 📥 Getting Started (Installation)

Download the package for your operating system and architecture from the [latest published release](https://github.com/Anthony00q/Seanime_Esp/releases/latest):

- **Seanime Denshi** (`seanime-denshi-…`): a desktop app that bundles the server and web interface. Install or run the package for your platform.
- **Seanime server** (`seanime-…`): extract the archive, run the server and open its interface in your browser.

---

## 🌍 Languages and translations

Open **Settings → App → Language** to see the languages available in your version. To switch languages, choose one and select **Apply language**. Confirm with **Reload page** on the web or **Restart Seanime** in Denshi. Applying a language does not save other changes to the server settings.

The [language registry](seanime-web/src/locales/registry.json) lists the languages enabled in the current source code. See the [changelog](CHANGELOG.md) for changes in each version.

The fork translates the main web screens, dates and calendars, and native Denshi text such as the system tray menu. Some text may still need translation, and content supplied by extensions is not translated automatically.

- **Report a problem:** open an [issue](https://github.com/Anthony00q/Seanime_Esp/issues) with the language, version and affected screen.
- **Contribute:** see [Traducciones.md](Traducciones.md) (in Spanish) to fix translations or add a language.

---

## Tech Stack

| Layer | Technology |
|------|-----------|
| **Server** | [Go](https://go.dev/) |
| **Frontend** | [React](https://reactjs.org/), [Rsbuild/Rspack](https://rsbuild.rs/), [TanStack Router](https://tanstack.com/router) |
| **Desktop** | [Electron](https://www.electronjs.org/) |

---

## Development and Build

See the full guide at [DEVELOPMENT_AND_BUILD.md](DEVELOPMENT_AND_BUILD.md).

---

## Credits

This project is a fork of [Seanime](https://github.com/5rahim/seanime), created by [5rahim](https://github.com/5rahim).

If you like this project, consider **sponsoring the original creator**:

<p align="center">
  <a href="https://github.com/sponsors/5rahim">
    <img src="https://img.shields.io/static/v1?label=Sponsor&style=for-the-badge&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86" alt="Sponsor" />
  </a>
</p>


---

> [!NOTE]
> For copyright-related inquiries, contact the maintainer using the contact information on [THE WEBSITE](https://seanime.app/docs/policies).
