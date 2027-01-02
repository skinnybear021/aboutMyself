// 1. QUOTES (shown in this order)
const QUOTES = ["MAKE WAR ON YOUR WEAKNESS","IF YOU ARE TIRED, THEN DO IT TIRED.","Go Beyond!!","OBSESSION beats talent.","Outwork Everyone"];

// 2. CATEGORIES: each post is a list of photos (2 or more = swipeable group)
const CATEGORIES = [
{"name":"lore'n glory","posts":[["Highlights/glory/1-1.jpg","Highlights/glory/1-2.jpg","Highlights/glory/1-3.jpg","Highlights/glory/1-4.jpg"],["Highlights/glory/2-1.jpeg","Highlights/glory/2-2.jpg","Highlights/glory/2-3.jpg"],["Highlights/glory/3-1.jpg","Highlights/glory/3-2.jpg","Highlights/glory/3-3.jpg","Highlights/glory/3-4.jpg"]]},
{"name":"contextual","posts":[["Highlights/contextual/1-1.jpg"],["Highlights/contextual/2-1.jpg"],["Highlights/contextual/3-1.jpg"],["Highlights/contextual/4-1.jpg"],["Highlights/contextual/5-1.jpg"],["Highlights/contextual/6-1.jpg"],["Highlights/contextual/7-1.jpg"],["Highlights/contextual/8-1.jpg"],["Highlights/contextual/9-1.jpg"],["Highlights/contextual/10-1.jpg"]]},
{"name":"mangas","posts":[["Highlights/mangas/1-1.jpg"],["Highlights/mangas/2-1.jpg"],["Highlights/mangas/3-1.jpg"],["Highlights/mangas/4-1.jpg"]]},
{"name":"memes","posts":[["Highlights/memes/1-1.jpg"],["Highlights/memes/2-1.jpg"]]},
{"name":"photography","posts":[["Highlights/photography/1-1.jpg","Highlights/photography/1-2.jpg","Highlights/photography/1-3.jpg"],["Highlights/photography/2-1.jpg"],["Highlights/photography/3-1.jpg","Highlights/photography/3-2.jpg"],["Highlights/photography/4-1.jpg","Highlights/photography/4-2.jpg"],["Highlights/photography/5-1.jpg"],["Highlights/photography/6-1.jpg","Highlights/photography/6-2.jpg"],["Highlights/photography/7-1.jpg"]]}
];

// Posts for the grid tab, e.g. { name: 'memes', photos: ['Highlights/memes/1-1.jpg'] }
const GRID = [
  { name: '', photos: ['Gallery/posts/3-1.jpg'] },
  { name: '', photos: ['Gallery/posts/2-1.jpg', 'Gallery/posts/2-2.jpg'] },
  { name: '', photos: ['Gallery/posts/1-1.jpg', 'Gallery/posts/1-2.jpg', 'Gallery/posts/1-3.jpg'] }
];
// Videos for the reels tab, e.g. 'Gallery/reel1.mp4'
const REELS = [
  { src: 'Gallery/reel1.mp4', caption: 'programming language meme' },
  { src: 'Gallery/reel2.mp4', caption: '' },
  { src: 'Gallery/reel3.mp4', caption: '' },
  { src: 'Gallery/reel4.mp4', caption: '' },
  { src: 'Gallery/reel5.mp4', caption: '' },
  { src: 'Gallery/reel7.mp4', caption: 'mga slow walker' }
];

// 3. PAGE
const $ = id => document.getElementById(id);
const toPosts = c => c.posts.map(photos => ({ photos, name: c.name }));

$('highlights').innerHTML = CATEGORIES.map((c, i) =>
  `<button class="story" data-i="${i}"><img src="${c.posts[0][0]}" alt=""><span>${c.name}</span></button>`).join('');
$('cats').textContent = CATEGORIES.length;

function showPosts(list, title, start = 0) {
  $('viewer-title').textContent = title;
  $('posts').innerHTML = list.map(x => `<article>
    <header><img src="Gallery/pfp.jpg" alt=""><b>carmy</b><small>${x.photos.length > 1 ? '1/' + x.photos.length : ''}</small></header>
    <div class="slides">${x.photos.map(p => `<img src="${p}" alt="">`).join('')}</div>
    <div class="actions"><button aria-label="Like">♡</button></div>
    <p><b>carmy</b> ${x.name}</p></article>`).join('');
  $('posts').querySelectorAll('.actions button').forEach(b => b.onclick = () => {
    b.textContent = b.classList.toggle('liked') ? '♥' : '♡';
  });
  $('posts').querySelectorAll('article').forEach((post, i) => {
    const s = post.querySelector('.slides'), n = list[i].photos.length;
    if (n > 1) s.onscroll = () => {
      post.querySelector('small').textContent = `${Math.round(s.scrollLeft / s.clientWidth) + 1}/${n}`;
    };
    if (n > 1) s.onclick = () => s.scrollTo({ left: (Math.round(s.scrollLeft / s.clientWidth) + 1) % n * s.clientWidth, behavior: 'smooth' });
  });
  $('viewer').hidden = false;
  document.body.style.overflow = 'hidden';
  $('posts').children[start].scrollIntoView();
}
function closeAll() {
  clearInterval(timer);
  $('story').hidden = true;
  $('posts').querySelectorAll('video').forEach(v => v.pause());
  $('viewer').hidden = true;
  document.body.style.overflow = '';
}

// 4. OPENING AND CLOSING
$('highlights').onclick = e => {
  const card = e.target.closest('.story');
  if (card) openStory(+card.dataset.i);
};
$('close').onclick = closeAll;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

// 5. ROULETTE (in order)
let next = 0;
$('trigger').onclick = () => {
  const drum = $('drum'), btn = $('trigger');
  btn.disabled = true;
  $('quote').textContent = '';
  drum.hidden = false;
  drum.style.transform = `rotate(${(next + 1) * 1080 + next * 60}deg)`;
  drum.getBoundingClientRect();
  drum.animate([{ transform: 'rotate(0deg)' }, { transform: drum.style.transform }], { duration: 1200, easing: 'cubic-bezier(.15,.8,.25,1)' });
  setTimeout(() => {
    $('quote').textContent = QUOTES[next];
    next = (next + 1) % QUOTES.length;
    btn.disabled = false;
  }, 1200);
};

// 6. TABS
$('grid').innerHTML = GRID.length ? GRID.map((x, i) =>
  `<button class="tile" data-i="${i}"><img src="${x.photos[0]}" alt="${x.name}">${x.photos.length > 1 ? '<span>❐</span>' : ''}</button>`).join('') : '<p class="empty">No posts yet</p>';
$('grid').onclick = e => {
  const tile = e.target.closest('.tile');
  if (tile) showPosts(GRID, 'posts', +tile.dataset.i);
};
$('reels').innerHTML = REELS.length ? REELS.map((r, i) =>
  `<button class="tile" data-i="${i}" aria-label="Play reel"><video src="${r.src}#t=0.1" muted playsinline preload="metadata"></video><span>▷</span></button>`).join('') : '<p class="empty">No reels yet</p>';
$('reels').onclick = e => {
  const tile = e.target.closest('.tile');
  if (tile) showReels(+tile.dataset.i);
};
function showReels(start) {
  $('viewer-title').textContent = 'reels';
  $('posts').innerHTML = REELS.map(r => `<article class="reel">
    <video src="${r.src}" controls playsinline loop preload="metadata"></video>
    <p><b>carmy</b> ${r.caption}</p></article>`).join('');
  const videos = [...$('posts').querySelectorAll('video')];
  videos.forEach(v => v.onplay = () => {
    song.pause();
    videos.forEach(o => o !== v && o.pause());
  });
  $('viewer').hidden = false;
  document.body.style.overflow = 'hidden';
  $('posts').children[start].scrollIntoView();
  videos[start].play().catch(() => {});
}
document.querySelectorAll('.tabs button').forEach(tab => tab.onclick = () => {
  document.querySelectorAll('.tabs button').forEach(t => t.classList.toggle('on', t === tab));
  $('grid').hidden = tab.dataset.tab !== 'grid';
  $('reels').hidden = tab.dataset.tab !== 'reels';
  $('reels').querySelectorAll('video').forEach(v => v.pause());
});

// 7. MUSIC
const SONG_START = 49; // seconds, e.g. 1:05 is 65
const song = $('song');
const toStart = () => { song.currentTime = SONG_START; };
song.addEventListener('loadedmetadata', toStart, { once: true });
if (song.readyState) toStart();
song.onended = () => { toStart(); song.play(); };
$('music').onclick = () => song.paused ? song.play() : song.pause();
song.onplay = song.onpause = () => {
  $('music-icon').textContent = song.paused ? '▷' : '❚❚';
  $('music').setAttribute('aria-pressed', !song.paused);
};
song.addEventListener('play', () => $('posts').querySelectorAll('video').forEach(v => v.pause()));

// 8. STORY VIEWER (highlights)
let timer, cat = 0, frame = 0, frames = [], elapsed = 0, held = false, downX = 0, downAt = 0;
const SECONDS = 5;

function openStory(i, last = false) {
  cat = i;
  frames = CATEGORIES[i].posts.flat();
  $('story-name').textContent = CATEGORIES[i].name;
  $('story-cover').src = frames[0];
  $('bars').innerHTML = frames.map(() => '<i><b></b></i>').join('');
  $('story').hidden = false;
  document.body.style.overflow = 'hidden';
  showFrame(last ? frames.length - 1 : 0);
}
function showFrame(n) {
  frame = n;
  elapsed = 0;
  held = false;
  $('story-img').src = frames[n];
  $('bars').querySelectorAll('b').forEach((b, i) => b.style.width = i < n ? '100%' : '0');
  clearInterval(timer);
  timer = setInterval(() => {
    if (held || !$('story-img').complete) return;
    elapsed += 50;
    $('bars').querySelectorAll('b')[frame].style.width = `${Math.min(100, elapsed / (SECONDS * 10))}%`;
    if (elapsed >= SECONDS * 1000) step(1);
  }, 50);
}
function jump(dir, last = false) {
  const i = cat + dir;
  if (!CATEGORIES[i]) return dir > 0 ? closeAll() : showFrame(0);
  openStory(i, last);
}
function step(dir) {
  if (frames[frame + dir]) showFrame(frame + dir);
  else jump(dir, dir < 0);
}
const stage = $('stage');
stage.onpointerdown = e => { held = true; downX = e.clientX; downAt = Date.now(); };
stage.onpointercancel = () => { held = false; };
stage.onpointerup = e => {
  held = false;
  const moved = e.clientX - downX;
  if (Math.abs(moved) > 60) return jump(moved < 0 ? 1 : -1);
  if (Date.now() - downAt > 300) return;
  const box = stage.getBoundingClientRect();
  step(e.clientX - box.left < box.width / 3 ? -1 : 1);
};
stage.oncontextmenu = e => e.preventDefault();
$('story-close').onclick = closeAll;
document.addEventListener('keydown', e => {
  if ($('story').hidden) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
