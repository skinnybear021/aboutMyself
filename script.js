// ╔══════════════════════════════════════════════════════════╗
//  POSTS — hardcoded by you only.
//
//  Text post:
//    { type: "text", text: "...", date: "Mar 5, 2025" }
//
//  Image post:
//    { type: "image", text: "...", image: "Gallery/file.jpg", date: "..." }
// ╚══════════════════════════════════════════════════════════╝
const POSTS = [
  {
    type: "image",
    text: "every dish is a war with yourself. carmy understood that.",
    image: "Gallery/newsfeed/Carmy in the kitchen, white chef coat, stressed — very him.jpg",
    date: "Mar 5, 2025"
  },
  {
    type: "image",
    text: "two people who care too much about the same thing. that's either magic or a disaster.",
    image: "Gallery/newsfeed/carmy with guy.jpg",
    date: "Feb 28, 2025"
  },
  {
    type: "text",
    text: "the bear isn't about food. it's about what happens when you care so much about something it starts eating you alive.",
    date: "Feb 20, 2025"
  },
  {
    type: "text",
    text: "yes chef.",
    date: "Feb 14, 2025"
  },
   {
    type: "text",
    text: "Every Second Counts-",
    date: "Apr 16, 2026"
  }
];

// ╔══════════════════════════════════════════════════════════╗
//  RUSSIAN ROULETTE — random thoughts
// ╚══════════════════════════════════════════════════════════╝
const NOTES = [
  `<p>Outwork Everyone</p>`,
  `<p>Calm mind sees everything</p>`,
  `<p>OBSESSION beats talent.</p>`,
  `<p>Want but don't need</p>`,
  `<p>MAKE WAR ON YOUR WEAKNESS</p>`,
  `<p>IF YOU ARE TIRED, THEN DO IT TIRED.</p>`,
  `<p>Go Beyond!!</p>`,
  `<p>ignorance can sometimes be still bliss</p>`,
  `<p>KILL THE COWARDICE</p>`,
  `<p>to bear.</p>`,
  `<p>Civilize the mind, but make the body savage</p>`,
  `<p>to be noticed.</p>`
];

// ╔══════════════════════════════════════════════════════════╗
//  HIGHLIGHTS — add folders + photos below
//
//  { folder: "beach", photos: ["photo1.jpg", "photo2.jpg"] }
// ╚══════════════════════════════════════════════════════════╝
const HIGHLIGHTS = [
  {
    folder: "bite",
    photos: [
      "-theCover.jpg",
      "a blackhole body.jpg",
      "Better reasons_.jpg",
      "Children Full of Life – What It Means to Grow Up Human │Yokogao Magazine.jpg",
      "download (1).jpg",
      "download (2).jpg",
      "download (3).jpg",
      "download (4).jpg",
      "download (5).jpg",
      "download (6).jpg",
      "download (7).jpg",
      "download (8).jpg",
      "download (9).jpg",
      "download (10).jpg",
      "download.gif",
      "download.jpg",
      "i am everyone i have ever hated.jpg",
      "Jean Eustache - La Maman et la Putain.jpg",
      "Love the unloved.jpg",
      "Nothing can stand___#graphicdesign #grunge #designwork #designinspiration #designers #design #designer #designing #graphicdesign #graphicdesigner #graphics #posterdesign #poster #psychology #punk.jpg",
      "One must imagine Sisyphus happy.jpg",
      "potential.jpg",
      "The Climber _ Quotes.jpg",
      "Win.jpg",
      "◇ˏˋ @okeyimout ˎˊ◇.jpg"
    ]
  },
  {
    folder: "LoreForTheGlory",
    photos: [
      "-the cover photo.jpg",
      "Batman_ The Animated Series (1992).jpg",
      "Become the 1% wallpaper.jpg",
      "download (1).jpg",
      "download (2).jpg",
      "download (3).jpg",
      "download (4).jpg",
      "download (5).jpg",
      "download (6).jpg",
      "download (7).jpg",
      "download (8).jpg",
      "download (9).jpg",
      "download (10).jpg",
      "download (11).jpg",
      "download (12).jpg",
      "download (13).jpg",
      "download (15).jpg",
      "download (16).jpg",
      "download (17).jpg",
      "download (18).jpg",
      "download (19).jpg",
      "download (20).jpg",
      "download (21).jpg",
      "download (22).jpg",
      "download (23).jpg",
      "download (24).jpg",
      "download.jpg",
      "f7q9h9xpx90c1.jpg",
      "Inspired by the fear of being Average_.jpg",
      "Jujutsu Kaisen HD Wallpaper.jpg",
      "Kill the Cowardice_ Phone Wallpaper. Black.jpeg",
      "Kobe Byrant Motivation.jpg",
      "marvel ship ⇢ spidercat ; felicia & peter ♡.jpg",
      "PEACE) LTH EVIL_ - iFunny.jpg",
      "real.jpg",
      "this isn't happiness_.jpg",
      "Vaporwave Statue Wallpapers - Wallpaper Cave.jpg",
      "We Heart It (1).jpg",
      "We Heart It.jpg",
      "You must burn_.jpg"
    ]
  }
];

// ── BOARD STATE ──
let boardPhotos = [];
let boardFolder = '';
let zoomIndex   = 0;

// ── INIT ──
window.addEventListener('load', () => {
  const ws = document.getElementById('welcome-screen');
  setTimeout(() => ws.classList.add('fade-out'), 1800);
  setTimeout(() => ws.style.display = 'none', 3200);

  renderFeed();
  renderHighlights();
  setupNotes();
  setupBoard();
});

// ── RENDER HIGHLIGHTS ──
function renderHighlights() {
  const grid = document.getElementById('highlights-grid');
  if (!HIGHLIGHTS.length) {
    grid.innerHTML = '<p class="highlights-empty">no highlights yet.</p>';
    return;
  }
  grid.innerHTML = HIGHLIGHTS.map(h => {
    const cover = `Highlights/${h.folder}/${h.photos[0]}`;
    const extra = h.photos.length - 1;
    const title = h.folder.replace(/-/g, ' ');
    return `
      <div class="highlight-card" data-folder="${escH(h.folder)}" data-photos="${escH(JSON.stringify(h.photos))}">
        <div class="highlight-cover-wrap">
          <img class="highlight-cover" src="${cover}" alt="${escH(title)}" loading="lazy">
          <div class="highlight-overlay">
            <span class="highlight-overlay-title">${escH(title)}</span>
          </div>
          ${extra > 0 ? `<span class="highlight-count">+${extra}</span>` : ''}
        </div>
        <span class="highlight-label">${escH(title)}</span>
      </div>`;
  }).join('');

  grid.querySelectorAll('.highlight-card').forEach(card => {
    card.addEventListener('click', () => {
      const folder  = card.dataset.folder;
      const photos  = JSON.parse(card.dataset.photos);
      if (folder === 'bite') {
        openGate(folder, photos);
      } else {
        boardFolder = folder;
        boardPhotos = photos;
        openBoard();
      }
    });
  });
}

// ── PASSWORD GATE ──
const BITE_HASH = 'fe384adb7e67d54e973c65b0174e3de5d8288e483958da561d39c98ddb1cc5d4';

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
}

let gateFolder = '';
let gatePhotos = [];

function openGate(folder, photos) {
  gateFolder = folder;
  gatePhotos = photos;
  const gate = document.getElementById('pw-gate');
  const input = document.getElementById('pw-input');
  const err = document.getElementById('pw-error');
  err.classList.add('hidden');
  input.value = '';
  gate.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => input.focus(), 100);
}

function closeGate() {
  document.getElementById('pw-gate').classList.add('hidden');
  document.body.style.overflow = '';
}

async function checkPassword() {
  const input = document.getElementById('pw-input').value.trim();
  const hash  = await sha256(input);
  const err   = document.getElementById('pw-error');
  if (hash === BITE_HASH) {
    closeGate();
    boardFolder = gateFolder;
    boardPhotos = gatePhotos;
    openBoard();
  } else {
    err.classList.remove('hidden');
    document.getElementById('pw-input').value = '';
    document.getElementById('pw-input').focus();
  }
}


function openBoard() {
  const overlay = document.getElementById('pin-overlay');
  const board   = document.getElementById('pin-board');
  const nameEl  = document.getElementById('pin-folder-name');
  const countEl = document.getElementById('pin-count');

  nameEl.textContent  = boardFolder.replace(/-/g, ' ');
  countEl.textContent = `${boardPhotos.length} photos`;

  // build masonry pins — stagger load
  board.innerHTML = boardPhotos.map((photo, i) => {
    const src = `Highlights/${encodeURIComponent(boardFolder)}/${encodeURIComponent(photo)}`;
    return `<div class="pin-item" data-index="${i}" style="animation-delay:${i * 0.04}s">
      <img src="${src}" alt="" loading="lazy">
      <div class="pin-hover-overlay"><span class="pin-expand-icon">⤢</span></div>
    </div>`;
  }).join('');

  // click pin → zoom
  board.querySelectorAll('.pin-item').forEach(item => {
    item.addEventListener('click', () => {
      zoomIndex = parseInt(item.dataset.index);
      openZoom();
    });
  });

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeBoard() {
  document.getElementById('pin-overlay').classList.add('hidden');
  document.getElementById('pin-zoom').classList.add('hidden');
  document.body.style.overflow = '';
}

// ── ZOOM (single image inside board) ──
function openZoom() {
  const zoom = document.getElementById('pin-zoom');
  zoom.classList.remove('hidden');
  showZoomPhoto();
}
function closeZoom() {
  document.getElementById('pin-zoom').classList.add('hidden');
}
function showZoomPhoto() {
  const img = document.getElementById('pin-zoom-img');
  const src = `Highlights/${encodeURIComponent(boardFolder)}/${encodeURIComponent(boardPhotos[zoomIndex])}`;
  img.style.opacity = '0';
  img.src = src;
  img.onload = () => { img.style.opacity = '1'; };
}

function setupBoard() {
  document.getElementById('pw-submit').addEventListener('click', checkPassword);
  document.getElementById('pw-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') checkPassword();
    if (e.key === 'Escape') closeGate();
  });
  document.getElementById('pin-close').addEventListener('click', closeBoard);
  document.getElementById('pin-zoom-close').addEventListener('click', closeZoom);
  document.getElementById('pin-zoom-backdrop').addEventListener('click', closeZoom);
  document.getElementById('pin-zoom-prev').addEventListener('click', () => {
    zoomIndex = (zoomIndex - 1 + boardPhotos.length) % boardPhotos.length;
    showZoomPhoto();
  });
  document.getElementById('pin-zoom-next').addEventListener('click', () => {
    zoomIndex = (zoomIndex + 1) % boardPhotos.length;
    showZoomPhoto();
  });
  document.addEventListener('keydown', e => {
    const zoom    = document.getElementById('pin-zoom');
    const overlay = document.getElementById('pin-overlay');
    if (!zoom.classList.contains('hidden')) {
      if (e.key === 'Escape')      closeZoom();
      if (e.key === 'ArrowLeft')  { zoomIndex = (zoomIndex - 1 + boardPhotos.length) % boardPhotos.length; showZoomPhoto(); }
      if (e.key === 'ArrowRight') { zoomIndex = (zoomIndex + 1) % boardPhotos.length; showZoomPhoto(); }
    } else if (!overlay.classList.contains('hidden')) {
      if (e.key === 'Escape') closeBoard();
    }
  });
}

// ── RENDER FEED ──
function renderFeed() {
  const list = document.getElementById('feed-list');
  if (!POSTS.length) {
    list.innerHTML = '<p class="feed-empty">nothing yet. check back soon.</p>';
    return;
  }
  list.innerHTML = POSTS.map((p, i) => {
    const delay = `${i * 0.08}s`;
    const header = `
      <div class="feed-item-header">
        <img class="feed-avatar" src="Gallery/pfp.jpg" alt="pfp">
        <div class="feed-meta-group">
          <span class="feed-author">Carmy</span>
          <span class="feed-date">${escH(p.date)}</span>
        </div>
      </div>`;
    if (p.type === 'image') {
      return `<div class="feed-item feed-item--image" style="animation-delay:${delay}">
        ${header}
        ${p.text ? `<p class="feed-item-text">${escH(p.text)}</p>` : ''}
        <div class="feed-image-wrap">
          <img class="feed-image" src="${escH(p.image)}" alt="post" loading="lazy">
        </div>
      </div>`;
    }
    return `<div class="feed-item feed-item--text" style="animation-delay:${delay}">
      ${header}
      <p class="feed-item-text feed-item-text--solo">${escH(p.text)}</p>
    </div>`;
  }).join('');
}

// ── NOTES ──
let noteIndex = 0;
function setupNotes() {
  document.getElementById('show-random-note-btn').addEventListener('click', () => {
    const el = document.getElementById('note-display');
    el.innerHTML = NOTES[noteIndex];
    el.querySelectorAll('p').forEach(p => {
      if (!p.classList.contains('note-beat')) p.classList.add('note-appear');
    });
    noteIndex = (noteIndex + 1) % NOTES.length;
  });
}

// ── UTIL ──
function escH(s) {
  if (s == null) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
