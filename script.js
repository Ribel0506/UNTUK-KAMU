/* ============================================================
   ROMANTIC CONFESSION WEBSITE — script.js
   ============================================================ */

// ── STATE ──
let currentSlide = 0;
let rejectCount  = 0;
let noBtn        = null;
let targetName   = '';
const WA_NUMBER  = '6281229468700';
const TOTAL_SLIDES = 6;

// ── REJECT MESSAGES ──
const rejectMessages = [
  'Jangan gitu dongg 🥺',
  'Yakin nih? Aku baik lho 😅',
  'Coba pikir lagi deh... 🙏',
  'Masak sih ngga mau? 😭',
  'Aduh... cobain dulu dong 😢',
  'Ayo lah... please 🥺🥺',
  'Nanti nyesel lho 😤',
  'Sekali lagi aja! 🙈',
  'Harusnya kamu mau... 💔',
  'Oke, aku tunggu kamu berubah pikiran 😇',
];

// ── PARTICLES ──
function createParticles() {
  const container = document.getElementById('particles');
  const emojis = ['💖','✨','🌹','💫','❤️','🌸','💕','⭐'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.classList.add('particle');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left      = Math.random() * 100 + 'vw';
    el.style.animationDuration  = (6 + Math.random() * 10) + 's';
    el.style.animationDelay     = (Math.random() * 8) + 's';
    el.style.fontSize  = (12 + Math.random() * 14) + 'px';
    container.appendChild(el);
  }
}

// ── MUSIC ──
function playMusic() {
  const music = document.getElementById('bgMusic');
  music.volume = 0.25;
  music.play().catch(() => {/* autoplay blocked */});
}

// ── REVEAL SLIDES ──
function revealSlides() {
  const input = document.getElementById('targetName').value.trim();
  if (!input) {
    alert('Tulis dulu namamu ya! 🌹');
    return;
  }
  targetName = input;

  // Update name display
  document.getElementById('nameDisplay').textContent = '💌 ' + targetName + ' 💌';

  // Build WhatsApp link
  const waMsg  = encodeURIComponent(`Halo! Aku MAU pacaran sama kamu! 💕 — ${targetName}`);
  document.getElementById('waBtn').href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

  // Switch pages
  document.getElementById('landing').classList.remove('active');
  const slidesSection = document.getElementById('slides-section');
  slidesSection.style.display = 'flex';
  setTimeout(() => slidesSection.classList.add('active'), 10);

  playMusic();
  bindNameClick();
}

// ── NAME CLICK SOUND ──
function bindNameClick() {
  const nameEl = document.getElementById('nameDisplay');
  nameEl.addEventListener('click', () => {
    triggerHeartBurst(nameEl);
    playKissSound();
  });
}

function playKissSound() {
  // Generate a soft chime using Web Audio API
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.18);
      gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + i * 0.18 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.5);
      osc.start(ctx.currentTime + i * 0.18);
      osc.stop(ctx.currentTime + i * 0.18 + 0.6);
    });
  } catch (e) {/* silent fail */}
}

// ── HEART BURST ──
function triggerHeartBurst(el) {
  const rect   = el.getBoundingClientRect();
  const emojis = ['💖','💕','✨','🌹','💫'];
  for (let i = 0; i < 6; i++) {
    const h = document.createElement('div');
    h.classList.add('heartburst');
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left  = (rect.left + Math.random() * rect.width) + 'px';
    h.style.top   = (rect.top + Math.random() * rect.height) + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1100);
  }
}

// ── SLIDES ──
function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');

  currentSlide = (currentSlide + direction + TOTAL_SLIDES) % TOTAL_SLIDES;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');

  updateNavBtns();
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  updateNavBtns();
}

function updateNavBtns() {
  // Keep both always visible since it loops
}

// ── YES ──
function sayYes() {
  document.getElementById('slides-section').classList.remove('active');
  document.getElementById('slides-section').style.display = 'none';

  const successPage = document.getElementById('success-page');
  successPage.style.display = 'flex';
  setTimeout(() => successPage.classList.add('active'), 10);

  // Big heart burst
  for (let i = 0; i < 16; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.classList.add('heartburst');
      h.textContent = ['💖','💕','❤️','🌹','✨','🎉'][Math.floor(Math.random() * 6)];
      h.style.left  = Math.random() * 90 + 'vw';
      h.style.top   = Math.random() * 80 + 'vh';
      h.style.fontSize = (20 + Math.random() * 24) + 'px';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }, i * 100);
  }

  playSuccessSound();
}

function playSuccessSound() {
  try {
    const ctx   = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.50];
    notes.forEach((freq, i) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.14);
      gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + i * 0.14 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.55);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.7);
    });
  } catch (e) {/* silent fail */}
}

// ── NO BUTTON — ESCAPE LOGIC ──
function moveNoBtn() {
  noBtn = noBtn || document.getElementById('btnNo');
  rejectCount++;

  // Play sad tone
  playSadSound();

  // Update counter message
  const counter = document.getElementById('rejectCounter');
  if (rejectCount <= rejectMessages.length) {
    counter.textContent = rejectMessages[rejectCount - 1];
  } else {
    counter.textContent = '😤 Udah nyerah aja deh terima ajalah!!!';
  }

  // Shrink the button gradually
  const minSize  = 9;
  const fontSize = Math.max(minSize, 15 - rejectCount * 0.8);
  noBtn.style.fontSize = fontSize + 'px';
  noBtn.style.padding  = `${Math.max(6, 14 - rejectCount)}px ${Math.max(10, 28 - rejectCount * 2)}px`;

  // Move the button to a random spot within the question-box
  const box  = document.getElementById('btnGroup');
  const boxR = box.getBoundingClientRect();

  // Position absolutely relative to viewport, avoid going off screen
  const maxX = window.innerWidth  - 100;
  const maxY = window.innerHeight - 60;

  const rx = Math.floor(Math.random() * maxX);
  const ry = Math.floor(Math.random() * maxY);

  noBtn.style.position = 'fixed';
  noBtn.style.left     = rx + 'px';
  noBtn.style.top      = ry + 'px';
  noBtn.style.zIndex   = '9999';
  noBtn.style.transition = 'left 0.15s, top 0.15s';
}

function playSadSound() {
  try {
    const ctx  = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {/* silent fail */}
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  createParticles();

  // Allow pressing Enter in input
  document.getElementById('targetName').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') revealSlides();
  });
});