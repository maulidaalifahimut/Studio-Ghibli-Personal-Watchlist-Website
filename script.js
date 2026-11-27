'use strict';

const PREFIX = 'gw-';
const MAIN_DIRECTORS = ['Hayao Miyazaki', 'Isao Takahata'];
const FEATURED = ['spirited-away', 'my-neighbor-totoro', 'whisper-of-the-heart'];

const FILMS = [
  ['Nausicaä of the Valley of the Wind', 1984, 'Hayao Miyazaki'],
  ['Castle in the Sky', 1986, 'Hayao Miyazaki'],
  ['Grave of the Fireflies', 1988, 'Isao Takahata'],
  ['My Neighbor Totoro', 1988, 'Hayao Miyazaki'],
  ["Kiki's Delivery Service", 1989, 'Hayao Miyazaki'],
  ['Only Yesterday', 1991, 'Isao Takahata'],
  ['Porco Rosso', 1992, 'Hayao Miyazaki'],
  ['Pom Poko', 1994, 'Isao Takahata'],
  ['Whisper of the Heart', 1995, 'Yoshifumi Kondō'],
  ['Princess Mononoke', 1997, 'Hayao Miyazaki'],
  ['Spirited Away', 2001, 'Hayao Miyazaki'],
  ['The Cat Returns', 2002, 'Hiroyuki Morita'],
  ["Howl's Moving Castle", 2004, 'Hayao Miyazaki'],
  ['Ponyo', 2008, 'Hayao Miyazaki'],
  ['Arrietty', 2010, 'Hiromasa Yonebayashi'],
  ['From Up on Poppy Hill', 2011, 'Gorō Miyazaki'],
  ['The Wind Rises', 2013, 'Hayao Miyazaki'],
  ['The Tale of the Princess Kaguya', 2013, 'Isao Takahata'],
  ['When Marnie Was There', 2014, 'Hiromasa Yonebayashi'],
  ['The Boy and the Heron', 2023, 'Hayao Miyazaki'],
].map(([title, year, director]) => ({
  title,
  year,
  director,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
}));

const $ = (selector) => document.querySelector(selector);

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* abaikan */ }
};
const setText = (selector, text) => {
  const el = $(selector);
  if (el) el.textContent = text;
};

let watched = load('watched', []);

const root = document.documentElement;
const themeBtn = $('#themeBtn');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  save('theme', theme);
}

setTheme(load('theme', 'dark'));
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

const menuBtn = $('#menuBtn');
const nav = $('#nav');

menuBtn.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

const isWatched = (film) => watched.includes(film.slug);

function renderEras() {
  const box = $('#eras');
  if (!box) return;
  box.innerHTML = '';
  [1980, 1990, 2000, 2010, 2020].forEach((start) => {
    const group = FILMS.filter((f) => f.year >= start && f.year < start + 10);
    const done = group.filter(isWatched).length;
    box.append(statCard(`${start}an`, `${done}/${group.length}`, 'watched', done / group.length));
  });
}

function renderDirectors() {
  const box = $('#directors');
  if (!box) return;
  box.innerHTML = '';
  const groups = [
    ['Hayao Miyazaki', (f) => f.director === 'Hayao Miyazaki'],
    ['Isao Takahata', (f) => f.director === 'Isao Takahata'],
    ['Other directors', (f) => !MAIN_DIRECTORS.includes(f.director)],
  ];
  groups.forEach(([name, test]) => {
    const group = FILMS.filter(test);
    const done = group.filter(isWatched).length;
    box.append(statCard(name, `${done}/${group.length}`, 'watched', done / group.length));
  });
}

function statCard(label, value, note, ratio) {
  const el = document.createElement('article');
  el.className = 'card stat';
  el.innerHTML = `
    <h3>${label}</h3>
    <strong>${value}</strong>
    <span>${note}</span>
    <div class="mini-bar"><i style="width:${Math.round(ratio * 100)}%"></i></div>`;
  return el;
}

function renderRecent() {
  const list = $('#recent');
  if (!list) return;
  list.innerHTML = '';
  const last = watched.slice(-3).reverse().map((slug) => FILMS.find((f) => f.slug === slug)).filter(Boolean);
  if (!last.length) {
    list.innerHTML = '<li><span>No films marked as watched. Start by marking some films.</span></li>';
    return;
  }
  last.forEach((f) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${f.title}</strong><span>${f.year}</span>`;
    list.append(li);
  });
}

function updateStats() {
  const percent = Math.round((watched.length / FILMS.length) * 100);
  setText('#metaCount', FILMS.length);
  setText('#watchedNum', watched.length);
  setText('#ringText', `${percent}%`);
  const ring = $('#ring');
  if (ring) {
    ring.style.setProperty('--p', percent);
    ring.setAttribute('aria-label', `Watching progress: ${percent} percent`);
  }
  renderEras();
  renderDirectors();
  renderRecent();
}

function createFilmCard(film, onChange) {
  const done = isWatched(film);
  const el = document.createElement('article');
  el.className = 'card film' + (done ? ' done' : '');
  el.innerHTML = `
    <div class="ph">
      <img src="images/posters/${film.slug}.jpg" alt="Photo for ${film.title}" onerror="this.remove()">
      <span>${film.title}</span>
    </div>
    <div class="body">
      <h3>${film.title}</h3>
      <p>${film.year} · ${film.director}</p>
      <button type="button" aria-pressed="${done}">${done ? '✓ Watched' : 'Mark as watched'}</button>
    </div>`;

  el.querySelector('button').addEventListener('click', () => {
    watched = done ? watched.filter((slug) => slug !== film.slug) : [...watched, film.slug];
    save('watched', watched);
    updateStats();
    onChange();
  });
  return el;
}

const featuredBox = $('#featured');
if (featuredBox) {
  const drawFeatured = () => {
    featuredBox.innerHTML = '';
    FEATURED.forEach((slug) => {
      featuredBox.append(createFilmCard(FILMS.find((f) => f.slug === slug), drawFeatured));
    });
  };
  drawFeatured();
}

const pickBtn = $('#pickBtn');
if (pickBtn) {
  pickBtn.addEventListener('click', () => {
    const result = $('#pickResult');
    const left = FILMS.filter((f) => !isWatched(f));
    result.hidden = false;
    if (!left.length) {
      result.textContent = 'You have watched all the films! You can rewatch them or check the film list.';
      return;
    }
    const film = left[Math.floor(Math.random() * left.length)];
    result.innerHTML = `<h3>${film.title}</h3><p>${film.year} · ${film.director}</p>`;
  });
}

const grid = $('#grid');
if (grid) {
  const search = $('#q');
  const dirSelect = $('#dir');
  const statusSelect = $('#status');

  const matchesDirector = (film) => {
    if (dirSelect.value === 'all') return true;
    if (dirSelect.value === 'other') return !MAIN_DIRECTORS.includes(film.director);
    return film.director === dirSelect.value;
  };
  const matchesStatus = (film) => {
    if (statusSelect.value === 'all') return true;
    return (statusSelect.value === 'watched') === isWatched(film);
  };

  const renderList = () => {
    const text = search.value.trim().toLowerCase();
    const list = FILMS.filter((f) => f.title.toLowerCase().includes(text) && matchesDirector(f) && matchesStatus(f));
    grid.innerHTML = '';
    setText('#count', `${list.length} film shows`);
    if (!list.length) {
      grid.textContent = 'No films match your criteria. Try changing your search or filter.';
      return;
    }
    list.forEach((f) => grid.append(createFilmCard(f, renderList)));
  };

  [search, dirSelect, statusSelect].forEach((el) => el.addEventListener('input', renderList));
  renderList();
}

const gallery = $('#gallery');
const lightbox = $('#lightbox');
if (gallery && lightbox) {
  gallery.addEventListener('click', (event) => {
    const img = event.target.closest('.ph')?.querySelector('img');
    if (!img) return;
    $('#lbImg').src = img.src;
    $('#lbImg').alt = img.alt;
    lightbox.showModal();
  });
  $('#closeLb').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
}

updateStats();
