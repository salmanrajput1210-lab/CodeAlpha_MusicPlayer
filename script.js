// ============================================
// TRACK DATA
// Fictional artists/tracks + freely-licensed instrumental
// demo audio (SoundHelix) — no real artist audio or photos used.
// ============================================
const tracks = [
  { title: 'Neon Skyline',   artist: 'Lucia Vale',   src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', accent: '#ffb238', accent2: '#ff7a3d' },
  { title: 'Electric Bloom', artist: 'The Faders',   src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', accent: '#ff5c5c', accent2: '#ffb238' },
  { title: 'Midnight Pulse', artist: 'Nova Ray',     src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', accent: '#7fd1ae', accent2: '#3fae83' },
  { title: 'Golden Hour',    artist: 'Kairo Sun',    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', accent: '#ffd166', accent2: '#e0a63f' },
  { title: 'Velvet Static',  artist: 'Mira Wolfe',   src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', accent: '#d98a4d', accent2: '#8a5a3c' },
  { title: 'Supernova',      artist: 'Jax Row',      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', accent: '#4dd0e1', accent2: '#2f9e9e' },
];

// ============================================
// STATE
// ============================================
let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 'off'; // 'off' | 'all' | 'one'
let liked = new Set();
let shuffleOrder = [];

// ============================================
// DOM REFS
// ============================================
const audio        = document.getElementById('audio');
const trackTitle    = document.getElementById('trackTitle');
const trackArtist   = document.getElementById('trackArtist');
const progress       = document.getElementById('progress');
const curTimeEl      = document.getElementById('curTime');
const durTimeEl      = document.getElementById('durTime');
const playBtn         = document.getElementById('playBtn');
const playIcon        = document.getElementById('playIcon');
const pauseIcon       = document.getElementById('pauseIcon');
const prevBtn          = document.getElementById('prevBtn');
const nextBtn           = document.getElementById('nextBtn');
const shuffleBtn         = document.getElementById('shuffleBtn');
const repeatBtn          = document.getElementById('repeatBtn');
const volume              = document.getElementById('volume');
const volIcon              = document.getElementById('volIcon');
const autoplayToggle         = document.getElementById('autoplayToggle');
const likeBtn                 = document.getElementById('likeBtn');
const vinyl                    = document.getElementById('vinyl');
const artWrap                   = document.querySelector('.art-wrap');
const eqBars                     = document.getElementById('eqBars');
const playlistEl                  = document.getElementById('playlist');
const playlistCount                = document.getElementById('playlistCount');
const playlistPanel                 = document.getElementById('playlistPanel');
const playlistToggle                 = document.getElementById('playlistToggle');
const themeToggle                     = document.getElementById('themeToggle');
const root                             = document.documentElement;

// ============================================
// HELPERS
// ============================================
function formatTime(seconds){
  if (!isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function starIcon(){
  return '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.5l2.9 6.6 7.2.7-5.4 4.8 1.6 7-6.3-3.7-6.3 3.7 1.6-7-5.4-4.8 7.2-.7z"/></svg>';
}

// ============================================
// THEMING — page accent shifts to match the current track
// ============================================
function applyTrackTheme(track){
  document.body.style.setProperty('--accent', track.accent);
  document.body.style.setProperty('--accent-2', track.accent2);
}

// ============================================
// LOAD / PLAY / PAUSE
// ============================================
function loadTrack(index, autoPlay){
  currentIndex = index;
  const track = tracks[index];

  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  applyTrackTheme(track);
  progress.value = 0;
  progress.style.setProperty('--fill', '0%');
  curTimeEl.textContent = '0:00';
  durTimeEl.textContent = '0:00';
  likeBtn.textContent = liked.has(index) ? '❤️' : '🤍';
  likeBtn.setAttribute('aria-pressed', String(liked.has(index)));

  renderPlaylist();

  if (autoPlay) play();
  else pause();
}

function play(){
  audio.play().catch(() => { /* browser may block autoplay until user interacts once */ });
  isPlaying = true;
  playIcon.style.display = 'none';
  pauseIcon.style.display = '';
  playBtn.setAttribute('aria-label', 'Pause');
  vinyl.classList.add('is-spinning');
  artWrap.classList.remove('is-paused');
  eqBars.classList.add('is-playing');
}

function pause(){
  audio.pause();
  isPlaying = false;
  playIcon.style.display = '';
  pauseIcon.style.display = 'none';
  playBtn.setAttribute('aria-label', 'Play');
  vinyl.classList.remove('is-spinning');
  artWrap.classList.add('is-paused');
  eqBars.classList.remove('is-playing');
}

function togglePlay(){ isPlaying ? pause() : play(); }

// ============================================
// TRACK NAVIGATION
// ============================================
function buildShuffleOrder(){
  shuffleOrder = tracks.map((_, i) => i).filter(i => i !== currentIndex);
  for (let i = shuffleOrder.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [shuffleOrder[i], shuffleOrder[j]] = [shuffleOrder[j], shuffleOrder[i]];
  }
}

function goNext(fromAutoplay){
  if (fromAutoplay && repeatMode === 'one'){
    loadTrack(currentIndex, true);
    return;
  }
  let next;
  if (isShuffle){
    if (shuffleOrder.length === 0) buildShuffleOrder();
    next = shuffleOrder.shift();
  } else {
    next = currentIndex + 1;
    if (next >= tracks.length){
      if (fromAutoplay && repeatMode !== 'all') { pause(); return; }
      next = 0;
    }
  }
  loadTrack(next, true);
}

function goPrev(){
  // if more than 3s into the song, restart it instead of going back a track
  if (audio.currentTime > 3){
    audio.currentTime = 0;
    return;
  }
  const prev = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1;
  loadTrack(prev, isPlaying);
}

// ============================================
// EVENTS — playback controls
// ============================================
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', () => goNext(false));
prevBtn.addEventListener('click', goPrev);

shuffleBtn.addEventListener('click', () => {
  isShuffle = !isShuffle;
  shuffleBtn.setAttribute('aria-pressed', String(isShuffle));
  if (isShuffle) buildShuffleOrder();
});

repeatBtn.addEventListener('click', () => {
  repeatMode = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
  repeatBtn.setAttribute('aria-pressed', String(repeatMode !== 'off'));
  repeatBtn.textContent = repeatMode === 'one' ? '🔂' : '🔁';
});

likeBtn.addEventListener('click', () => {
  if (liked.has(currentIndex)){ liked.delete(currentIndex); likeBtn.textContent = '🤍'; likeBtn.setAttribute('aria-pressed', 'false'); }
  else { liked.add(currentIndex); likeBtn.textContent = '❤️'; likeBtn.setAttribute('aria-pressed', 'true'); }
});

// ============================================
// EVENTS — progress + volume
// ============================================
audio.addEventListener('loadedmetadata', () => {
  progress.max = audio.duration;
  durTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  progress.value = audio.currentTime;
  curTimeEl.textContent = formatTime(audio.currentTime);
  const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progress.style.setProperty('--fill', pct + '%');
});

progress.addEventListener('input', () => {
  audio.currentTime = progress.value;
  const pct = audio.duration ? (progress.value / audio.duration) * 100 : 0;
  progress.style.setProperty('--fill', pct + '%');
});

audio.addEventListener('ended', () => {
  if (autoplayToggle.checked) goNext(true);
  else pause();
});

volume.addEventListener('input', () => {
  audio.volume = volume.value / 100;
  volIcon.textContent = volume.value == 0 ? '🔇' : volume.value < 50 ? '🔉' : '🔊';
});
audio.volume = volume.value / 100;

// ============================================
// PLAYLIST
// ============================================
function renderPlaylist(){
  playlistEl.innerHTML = '';
  playlistCount.textContent = `${tracks.length} tracks`;

  tracks.forEach((track, i) => {
    const li = document.createElement('li');
    li.className = i === currentIndex ? 'is-active' : '';
    li.tabIndex = 0;
    li.innerHTML = `
      <span class="playlist-swatch" style="background:linear-gradient(135deg, ${track.accent}, ${track.accent2}); color:#14101c;">${starIcon()}</span>
      <span class="playlist-meta">
        <span class="playlist-title">${track.title}</span>
        <span class="playlist-artist">${track.artist}</span>
      </span>
      ${i === currentIndex ? '<span class="playlist-mini-eq" style="' + (isPlaying ? '' : 'animation-play-state:paused;') + '"><span></span><span></span><span></span></span>' : ''}
    `;
    li.addEventListener('click', () => loadTrack(i, true));
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); loadTrack(i, true); }
    });
    playlistEl.appendChild(li);
  });
}

playlistToggle.addEventListener('click', () => {
  const isOpen = playlistPanel.classList.toggle('is-open');
  playlistToggle.setAttribute('aria-expanded', String(isOpen));
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space'){ e.preventDefault(); togglePlay(); }
  if (e.key === 'ArrowRight'){ goNext(false); }
  if (e.key === 'ArrowLeft'){ goPrev(); }
});

// ============================================
// THEME TOGGLE
// ============================================
const THEME_KEY = 'musicplayer-theme';
function applyTheme(theme){
  if (theme === 'light'){
    document.body.dataset.theme = 'light';
    themeToggle.textContent = '🌙';
    themeToggle.setAttribute('aria-label', 'Switch to dark theme');
  } else {
    delete document.body.dataset.theme;
    themeToggle.textContent = '☀️';
    themeToggle.setAttribute('aria-label', 'Switch to light theme');
  }
}
themeToggle.addEventListener('click', () => {
  const next = document.body.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
});
try { applyTheme(localStorage.getItem(THEME_KEY) || 'dark'); }
catch { applyTheme('dark'); }

// ============================================
// INIT
// ============================================
artWrap.classList.add('is-paused');
loadTrack(0, false);
