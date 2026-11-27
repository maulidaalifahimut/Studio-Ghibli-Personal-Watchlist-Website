# Ghibli Watchlist

> *"In this world of ours, the sparrow must live like a hawk if he is to fly at all."* — Hayao Miyazaki

A personal web log and watchlist for tracking and exploring **20 Studio Ghibli films (1984–2023)**. Built with semantic HTML, modern CSS, and vanilla JavaScript, this project is my cozy corner on the web to record the films I have watched, pick what to watch next, and hold onto scenes and reflections that stay with me.

---

## Pages & Overview

- **Home (`index.html`)**: Features a live completion ring, personal watch log intro, featured films, photo gallery with lightbox view, statistics by decade and director, a random film picker, recently watched titles, and personal notes on why I love Ghibli.
- **Film List (`films.html`)**: A searchable and filterable catalog of 20 Studio Ghibli films where I can check off watched titles by title keyword, director (*Hayao Miyazaki*, *Isao Takahata*, or *Other*), and watch status (*Watched* / *To Watch*).
- **Profile (`profile.html`)**: A short profile page with my watch count, favorite Ghibli films, hobbies, favorite scenes gallery, and personal reflections (*Ghibli and Me*).

---

## Features

- **Progress & Breakdown Stats**: Tracks overall watch completion percentage along with progress bars per decade (`1980s`–`2020s`) and per director.
- **Real-Time Search & Filtering**: Filter films instantly by title, director, or watch status, with live result counts (`aria-live`).
- **Random Film Picker**: Lets me pick a random unwatched film whenever I cannot decide what to watch next.
- **Local Storage Persistence**: Saves watched films and theme selection automatically in `localStorage` so progress stays intact across visits.
- **Dark & Light Mode**: Switches smoothly between deep teal dark mode and soft light mode using CSS custom properties.
- **Lightbox Gallery**: Enlarges gallery and scene photos inside a native `<dialog>` modal with keyboard and backdrop dismissal support.
- **Responsive & Accessible Layout**: Adapts across desktop, tablet, and mobile viewports with skip links, focus outlines, and a mobile navigation menu.

---

## Project Structure

```text
MaulidaNabilAlifah_Final-Project/
├── index.html       # Main watchlist dashboard & personal highlights
├── films.html       # Searchable and filterable Studio Ghibli film catalog
├── profile.html     # Creator bio, watch count, and personal Ghibli notes
├── style.css        # Theme variables, layout grids, responsive styles, and lightbox
├── script.js        # Film data, filtering, stats rendering, localStorage, and UI logic
└── images/          # Hero banner, profile photo, gallery images, and film posters
