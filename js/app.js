import { sound } from './audio.js';
import { HOME_ART } from './svg-art.js';
import { renderExplorer } from './games/explorer.js';
import { renderPhonics } from './games/phonics.js';
import { renderTracing } from './games/tracing.js';
import { renderBubblePop } from './games/bubble-pop.js';
import { renderMemoryMatch } from './games/memory-match.js';
import { renderAlphabetTrain } from './games/alphabet-train.js';
import { renderSoundSafari } from './games/sound-safari.js';
import { renderMathTracing } from './games/math-tracing.js';
import { renderMathShapes } from './games/math-shapes.js';
import { renderMathPuzzles } from './games/math-puzzles.js';
import { renderMathCounting } from './games/math-counting.js';
import { renderMathAddition } from './games/math-addition.js';
import { renderSpaceSolar, renderSpaceRocket, renderSpaceDayNight, renderSpaceStars } from './games/sci-space.js';
import { renderPlantGrow, renderPlantParts, renderPlantBasket } from './games/sci-plants.js';
import { renderAnimalSounds, renderAnimalHomes, renderAnimalBabies, renderAnimalFood } from './games/sci-animals.js';
import { renderVehicleSounds, renderVehicleSort, renderVehicleHelpers, renderTrafficLight } from './games/sci-vehicles.js';

const stage = document.getElementById('app-stage');
const pageTitle = document.getElementById('page-title');
const btnHome = document.getElementById('btn-home');
const btnBack = document.getElementById('btn-back');
const btnSound = document.getElementById('btn-sound');
const soundIcon = document.getElementById('sound-icon');
const starCountEl = document.getElementById('star-count');
const modal = document.getElementById('letter-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const confettiCanvas = document.getElementById('confetti-canvas');

let stars = Number(localStorage.getItem('wonderkids_stars') || 0);
let currentCleanup = null;
let currentRoute = 'home';

const ALPHABET_GAMES = [
  { id: 'explorer', title: 'A–Z Explorer', desc: 'Tap letters to see & hear pictures!', icon: '🔤', bg: '#FFE3E3', render: renderExplorer },
  { id: 'phonics', title: 'Phonics Lab', desc: 'Learn letter sounds & sound quiz!', icon: '🗣️', bg: '#FFF3B0', render: renderPhonics },
  { id: 'tracing', title: 'Letter Tracing', desc: 'Watch magic pencil & write A–Z!', icon: '✏️', bg: '#E3F6FF', render: renderTracing },
  { id: 'bubble-pop', title: 'Bubble Pop Hunt', desc: 'Pop the floating letter bubbles!', icon: '🫧', bg: '#E0F7FA', render: renderBubblePop },
  { id: 'memory-match', title: 'Memory Match', desc: 'Match big & little letters or pictures!', icon: '🃏', bg: '#EDE9FE', render: renderMemoryMatch },
  { id: 'alphabet-train', title: 'Alphabet Train', desc: 'Fill the missing train carriage!', icon: '🚂', bg: '#DCFCE7', render: renderAlphabetTrain },
  { id: 'sound-safari', title: 'Sound Safari', desc: 'Find the animal or object for each letter!', icon: '🦁', bg: '#FFEDD5', render: renderSoundSafari }
];

const MATH_GAMES = [
  { id: 'math-tracing', title: 'Number Tracing', desc: 'Watch magic pencil & write 0–9!', icon: '✏️', bg: '#E3F6FF', render: renderMathTracing },
  { id: 'math-shapes', title: 'Shapes World', desc: 'Explore Circle, Star, Heart & more!', icon: '🔷', bg: '#FFE3E3', render: renderMathShapes },
  { id: 'math-puzzles', title: 'Pattern Puzzles', desc: 'Complete the colorful pattern!', icon: '🧩', bg: '#EDE9FE', render: renderMathPuzzles },
  { id: 'math-counting', title: 'Counting Garden', desc: 'Tap & count 1 to 10 items!', icon: '🔢', bg: '#DCFCE7', render: renderMathCounting },
  { id: 'math-addition', title: 'Picture Addition', desc: 'Count & add pictures together!', icon: '➕', bg: '#FFEDD5', render: renderMathAddition }
];

const SCIENCE_GAMES = [
  { id: 'sci-solar', cat: 'space', title: 'Solar System', desc: 'Explore Sun & all 8 planets!', icon: '🪐', bg: '#E0E7FF', render: renderSpaceSolar },
  { id: 'sci-rocket', cat: 'space', title: 'Rocket Builder', desc: 'Build & blast off a rocket!', icon: '🚀', bg: '#EDE9FE', render: renderSpaceRocket },
  { id: 'sci-daynight', cat: 'space', title: 'Day & Night Sky', desc: 'Sort daytime & nighttime sky!', icon: '🌞', bg: '#FEF3C7', render: renderSpaceDayNight },
  { id: 'sci-stars', cat: 'space', title: 'Star Catcher', desc: 'Catch twinkling night stars!', icon: '🌠', bg: '#E0F2FE', render: renderSpaceStars },
  { id: 'sci-grow', cat: 'plants', title: 'Grow a Flower', desc: 'Plant, water, sun & bloom!', icon: '🌻', bg: '#DCFCE7', render: renderPlantGrow },
  { id: 'sci-parts', cat: 'plants', title: 'Parts of a Plant', desc: 'Learn roots, stem & leaves!', icon: '🌿', bg: '#D1FAE5', render: renderPlantParts },
  { id: 'sci-basket', cat: 'plants', title: 'Fruit & Veggie', desc: 'Above ground or underground?', icon: '🥕', bg: '#FFEDD5', render: renderPlantBasket },
  { id: 'sci-animals', cat: 'animals', title: 'Animal Sounds', desc: 'Hear 16 friendly animals!', icon: '🦁', bg: '#FEF9C3', render: renderAnimalSounds },
  { id: 'sci-homes', cat: 'animals', title: 'Animal Homes', desc: 'Where does each animal live?', icon: '🏡', bg: '#DCFCE7', render: renderAnimalHomes },
  { id: 'sci-babies', cat: 'animals', title: 'Baby Animals', desc: 'Match animals to their babies!', icon: '🐣', bg: '#FFE4E6', render: renderAnimalBabies },
  { id: 'sci-food', cat: 'animals', title: 'Feed the Animal', desc: 'Give each animal yummy food!', icon: '🍌', bg: '#FFF3B0', render: renderAnimalFood },
  { id: 'sci-vehicles', cat: 'vehicles', title: 'Vehicle Sounds', desc: 'Hear cars, trains & planes!', icon: '🚗', bg: '#E3F6FF', render: renderVehicleSounds },
  { id: 'sci-vsort', cat: 'vehicles', title: 'Land, Water, Sky', desc: 'Where does each vehicle go?', icon: '⛵', bg: '#CFFAFE', render: renderVehicleSort },
  { id: 'sci-helpers', cat: 'vehicles', title: 'Who Drives It?', desc: 'Match helpers & vehicles!', icon: '🚒', bg: '#FFE3E3', render: renderVehicleHelpers },
  { id: 'sci-traffic', cat: 'vehicles', title: 'Traffic Light', desc: 'Red, Yellow, Green Stop & Go!', icon: '🚦', bg: '#F1F5F9', render: renderTrafficLight }
];

function updateStarUI() {
  starCountEl.textContent = String(stars);
}

function addStars(amount = 1) {
  stars += amount;
  localStorage.setItem('wonderkids_stars', String(stars));
  updateStarUI();
  starCountEl.parentElement.style.animation = 'none';
  void starCountEl.parentElement.offsetWidth;
  starCountEl.parentElement.style.animation = 'pulsePop 0.35s ease';
}

function updateSoundUI() {
  soundIcon.textContent = sound.muted ? '🔇' : '🔊';
  btnSound.classList.toggle('muted', sound.muted);
}

function openModal(html) {
  modalBody.innerHTML = html;
  modal.classList.remove('hidden');
  return modalBody;
}

function closeModal() {
  modal.classList.add('hidden');
  modalBody.innerHTML = '';
}

function launchConfetti() {
  const ctx = confettiCanvas.getContext('2d');
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  const colors = ['#FF6B6B', '#FFD93D', '#4ECDC4', '#7C5CFC', '#2ECC71', '#FF7EB6'];
  const particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * 120,
    w: 10 + Math.random() * 8,
    h: 6 + Math.random() * 6,
    vy: 3 + Math.random() * 5,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vRot: -0.15 + Math.random() * 0.3,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 95) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }
  requestAnimationFrame(tick);
}

function navigate(route) {
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }
  closeModal();
  currentRoute = route;

  if (route === 'home') {
    pageTitle.textContent = 'WonderKids';
    btnBack.classList.add('hidden');
    renderHome();
  } else if (route === 'alphabets') {
    pageTitle.textContent = 'Alphabets';
    btnBack.classList.add('hidden');
    renderAlphabetHub();
  } else if (route === 'math') {
    pageTitle.textContent = 'Mathematics';
    btnBack.classList.add('hidden');
    renderMathHub();
  } else if (route === 'science') {
    pageTitle.textContent = 'Science';
    btnBack.classList.add('hidden');
    renderScienceHub();
  } else if (route.startsWith('game:')) {
    const gameId = route.split(':')[1];
    const game = ALPHABET_GAMES.find((g) => g.id === gameId);
    if (!game) return navigate('alphabets');
    pageTitle.textContent = game.title;
    btnBack.classList.remove('hidden');
    btnBack.dataset.backTo = 'alphabets';
    const cleanup = game.render(stage, { openModal, closeModal, addStars, launchConfetti });
    if (typeof cleanup === 'function') currentCleanup = cleanup;
  } else if (route.startsWith('mathgame:')) {
    const gameId = route.split(':')[1];
    const game = MATH_GAMES.find((g) => g.id === gameId);
    if (!game) return navigate('math');
    pageTitle.textContent = game.title;
    btnBack.classList.remove('hidden');
    btnBack.dataset.backTo = 'math';
    const cleanup = game.render(stage, { openModal, closeModal, addStars, launchConfetti });
    if (typeof cleanup === 'function') currentCleanup = cleanup;
  } else if (route.startsWith('scigame:')) {
    const gameId = route.split(':')[1];
    const game = SCIENCE_GAMES.find((g) => g.id === gameId);
    if (!game) return navigate('science');
    pageTitle.textContent = game.title;
    btnBack.classList.remove('hidden');
    btnBack.dataset.backTo = 'science';
    const cleanup = game.render(stage, { openModal, closeModal, addStars, launchConfetti });
    if (typeof cleanup === 'function') currentCleanup = cleanup;
  } else if (route.startsWith('coming-soon:')) {
    const subject = route.split(':')[1];
    pageTitle.textContent = subject === 'math' ? 'Mathematics' : 'Science';
    btnBack.classList.add('hidden');
    renderComingSoon(subject);
  }
}

function renderHome() {
  stage.innerHTML = `
    <div class="hero-banner">
      <h2>Hello, Little Explorer! 🌟</h2>
      <p>Pick a world to start playing and learning!</p>
    </div>
    <div class="subject-grid">
      <button class="subject-card alphabets" data-route="alphabets">
        <span class="subject-badge">7 Fun Games!</span>
        ${HOME_ART.alphabets}
        <h3>Alphabets</h3>
        <p>A–Z Explorer, Phonics, Writing & more!</p>
      </button>

      <button class="subject-card math" data-route="math">
        <span class="subject-badge">5 Fun Games!</span>
        ${HOME_ART.math}
        <h3>Mathematics</h3>
        <p>Tracing, Shapes, Puzzles & Counting!</p>
      </button>

      <button class="subject-card science" data-route="science">
        <span class="subject-badge">15 Fun Games!</span>
        ${HOME_ART.science}
        <h3>Science</h3>
        <p>Space, Plants, Animals & Vehicles!</p>
      </button>
    </div>
  `;

  stage.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playPop();
      navigate(card.dataset.route);
    });
  });
}

function renderAlphabetHub() {
  sound.speak('Welcome to Alphabets! Pick a game to play!');
  stage.innerHTML = `
    <div class="hero-banner">
      <h2>Alphabet Adventure 🎈</h2>
      <p>Choose any of the 7 games below!</p>
    </div>
    <div class="games-grid">
      ${ALPHABET_GAMES.map(
        (g, i) => `
        <button class="game-card" data-game="${g.id}">
          <div class="game-icon-wrap" style="background: ${g.bg};">${g.icon}</div>
          <h3>${i + 1}. ${g.title}</h3>
          <p>${g.desc}</p>
        </button>
      `
      ).join('')}
    </div>
  `;

  stage.querySelectorAll('.game-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playChime();
      navigate(`game:${card.dataset.game}`);
    });
  });
}

function renderMathHub() {
  sound.speak('Welcome to Mathematics! Pick a game to play!');
  stage.innerHTML = `
    <div class="hero-banner">
      <h2>Math Adventure 🔢</h2>
      <p>Choose any of the 5 games below!</p>
    </div>
    <div class="games-grid">
      ${MATH_GAMES.map(
        (g, i) => `
        <button class="game-card" data-game="${g.id}">
          <div class="game-icon-wrap" style="background: ${g.bg};">${g.icon}</div>
          <h3>${i + 1}. ${g.title}</h3>
          <p>${g.desc}</p>
        </button>
      `
      ).join('')}
    </div>
  `;

  stage.querySelectorAll('.game-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playChime();
      navigate(`mathgame:${card.dataset.game}`);
    });
  });
}

function renderScienceHub() {
  let activeCat = 'all';
  sound.speak('Welcome to Science! Explore Space, Plants, Animals, and Vehicles!');

  function render() {
    const filtered = activeCat === 'all' ? SCIENCE_GAMES : SCIENCE_GAMES.filter((g) => g.cat === activeCat);
    stage.innerHTML = `
      <div class="hero-banner">
        <h2>Science Discovery 🚀</h2>
        <p>Explore Space, Plants, Animals & Vehicles!</p>
      </div>
      <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin-bottom:22px;">
        <button class="btn-kid ${activeCat === 'all' ? '' : 'teal'}" data-cat="all">🌟 All (15)</button>
        <button class="btn-kid ${activeCat === 'space' ? '' : 'sunny'}" data-cat="space">🚀 Space</button>
        <button class="btn-kid ${activeCat === 'plants' ? '' : 'mint'}" data-cat="plants">🌱 Plants</button>
        <button class="btn-kid ${activeCat === 'animals' ? '' : 'coral'}" data-cat="animals">🦁 Animals</button>
        <button class="btn-kid ${activeCat === 'vehicles' ? '' : 'teal'}" data-cat="vehicles">🚗 Vehicles</button>
      </div>
      <div class="games-grid">
        ${filtered
          .map(
            (g, i) => `
          <button class="game-card" data-game="${g.id}">
            <div class="game-icon-wrap" style="background: ${g.bg};">${g.icon}</div>
            <h3>${i + 1}. ${g.title}</h3>
            <p>${g.desc}</p>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    stage.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        sound.playPop();
        render();
      });
    });

    stage.querySelectorAll('.game-card').forEach((card) => {
      card.addEventListener('click', () => {
        sound.playChime();
        navigate(`scigame:${card.dataset.game}`);
      });
    });
  }

  render();
}

function renderComingSoon(subject) {
  const isMath = subject === 'math';
  const title = isMath ? 'Mathematics World' : 'Science World';
  const emoji = isMath ? '🔢' : '🚀';
  const msg = isMath
    ? 'Counting 1–2–3, colorful shapes, and number games are arriving soon!'
    : 'Planets, friendly animals, weather, and nature wonders are arriving soon!';

  sound.playChime();
  sound.speak(`${title} is coming soon! Let's play Alphabets first!`);

  stage.innerHTML = `
    <div class="coming-soon-box">
      <div style="font-size: 5rem; animation: bob 2.4s ease-in-out infinite;">${emoji}</div>
      <h2>${title}</h2>
      <p>${msg}</p>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button id="cs-alpha" class="btn-kid sunny">🔤 Play Alphabets Now!</button>
        <button id="cs-home" class="btn-kid teal">🏠 Back Home</button>
      </div>
    </div>
  `;

  stage.querySelector('#cs-alpha').addEventListener('click', () => {
    sound.playPop();
    navigate('alphabets');
  });
  stage.querySelector('#cs-home').addEventListener('click', () => {
    sound.playPop();
    navigate('home');
  });
}

// Global Event Listeners
btnHome.addEventListener('click', () => {
  sound.playPop();
  navigate('home');
});

btnBack.addEventListener('click', () => {
  sound.playPop();
  navigate(btnBack.dataset.backTo || 'alphabets');
});

btnSound.addEventListener('click', () => {
  sound.toggleMute();
  updateSoundUI();
  if (!sound.muted) {
    sound.playPop();
    sound.speak('Sound is on!');
  }
});

modalClose.addEventListener('click', () => {
  sound.playPop();
  closeModal();
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    sound.playPop();
    closeModal();
  }
});

// Register Service Worker when hosted over http/https
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Initialize
updateStarUI();
updateSoundUI();
navigate('home');
