import { VEHICLES_DATA } from '../science-data.js';
import { sound } from '../audio.js';

// 12. Vehicle Soundboard
export function renderVehicleSounds(container, { addStars }) {
  container.innerHTML = `
    <div class="game-toolbar">
      <div class="game-prompt">🚗 Tap a vehicle to hear it go!</div>
    </div>

    <div class="safari-grid">
      ${VEHICLES_DATA.map(
        (v, idx) => `
        <button class="safari-card" data-idx="${idx}">
          <div class="safari-emoji" style="animation-delay:${(idx % 4) * 0.2}s">${v.emoji}</div>
          <div style="font-family:var(--font-display); font-size:1.35rem; color:var(--text-dark);">${v.name}</div>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelectorAll('.safari-card').forEach((card) => {
    card.addEventListener('click', () => {
      const v = VEHICLES_DATA[Number(card.dataset.idx)];
      sound.playPop();
      sound.speak(`${v.name}! ${v.sound}`);
      addStars(1);
    });
  });

  sound.speak('Tap any vehicle to hear its sound!');
}

// 13. Land, Water, or Sky?
export function renderVehicleSort(container, { addStars, launchConfetti }) {
  let idx = 0;

  function render() {
    const v = VEHICLES_DATA[idx % VEHICLES_DATA.length];
    sound.speak(`Where does the ${v.name} travel? Land, Water, or Sky?`);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🌍 Land, Water, or Sky?</div>
        <button id="vs-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${v.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 22px;">${v.name}</h3>

        <div class="safari-grid">
          <button class="safari-card vs-btn" data-place="Land" style="background:#DCFCE7;">
            <span style="font-size:3rem;">🛣️</span>
            <span style="font-family:var(--font-display); font-size:1.4rem;">Land</span>
          </button>
          <button class="safari-card vs-btn" data-place="Water" style="background:#CFFAFE;">
            <span style="font-size:3rem;">🌊</span>
            <span style="font-family:var(--font-display); font-size:1.4rem;">Water</span>
          </button>
          <button class="safari-card vs-btn" data-place="Sky" style="background:#E0F2FE;">
            <span style="font-size:3rem;">☁️</span>
            <span style="font-family:var(--font-display); font-size:1.4rem;">Sky</span>
          </button>
        </div>
      </div>
    `;

    container.querySelector('#vs-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Where does the ${v.name} travel?`);
    });

    container.querySelectorAll('.vs-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.place === v.place) {
          sound.playFanfare();
          sound.speak(`Yes! The ${v.name} travels on ${v.place}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            render();
          }, 1350);
        } else {
          sound.playBoing();
          sound.speak('Try another place!');
        }
      });
    });
  }

  render();
}

// 14. Community Helpers & Vehicles
export function renderVehicleHelpers(container, { addStars, launchConfetti }) {
  let target = null;
  let options = [];

  function setup() {
    const shuffled = [...VEHICLES_DATA].sort(() => Math.random() - 0.5);
    options = [];
    const seen = new Set();
    for (const v of shuffled) {
      if (!seen.has(v.helper)) {
        seen.add(v.helper);
        options.push(v);
      }
      if (options.length === 3) break;
    }
    target = options[Math.floor(Math.random() * options.length)];
    sound.speak(`Who drives or flies the ${target.name}?`);
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🧑‍🚒 Who uses the ${target.name}?</div>
        <button id="vh-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${target.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 22px;">${target.name}</h3>

        <div class="train-choices">
          ${options
            .map(
              (o) => `
            <button class="choice-pill" data-name="${o.name}" style="font-size:1.4rem; padding:16px 22px;">
              ${o.helper}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#vh-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Who uses the ${target.name}?`);
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.name === target.name) {
          sound.playFanfare();
          sound.speak(`Yay! The ${target.helper.replace(/[^\w\s]/g, '')} uses the ${target.name}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            setup();
            render();
          }, 1450);
        } else {
          sound.playBoing();
          sound.speak('Try another helper!');
        }
      });
    });
  }

  setup();
  render();
}

// 15. Traffic Light Stop & Go
export function renderTrafficLight(container, { addStars }) {
  let state = 'green'; // 'red' | 'yellow' | 'green'

  function render() {
    const msg =
      state === 'red'
        ? '🛑 RED means STOP!'
        : state === 'yellow'
          ? '⚠️ YELLOW means SLOW DOWN!'
          : '🟢 GREEN means GO! Zoom!';

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🚦 Traffic Light Stop & Go!</div>
      </div>

      <div class="train-track-wrap">
        <div style="display:inline-flex; flex-direction:column; gap:12px; background:#1E293B; padding:18px; border-radius:26px; margin-bottom:18px;">
          <button class="tl-btn" data-state="red" style="width:68px; height:68px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#EF4444; opacity:${state === 'red' ? 1 : 0.28};"></button>
          <button class="tl-btn" data-state="yellow" style="width:68px; height:68px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#FACC15; opacity:${state === 'yellow' ? 1 : 0.28};"></button>
          <button class="tl-btn" data-state="green" style="width:68px; height:68px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#22C55E; opacity:${state === 'green' ? 1 : 0.28};"></button>
        </div>

        <h3 style="font-family:var(--font-display); font-size:1.7rem; margin-bottom:16px;">${msg}</h3>

        <div style="background:#CBD5E1; border-radius:18px; padding:16px; overflow:hidden;">
          <div style="font-size:3.6rem; transition: transform 0.6s ease; ${state === 'green' ? 'animation: driveLoop 1.2s ease-in-out infinite;' : state === 'yellow' ? 'animation: driveLoop 3.5s ease-in-out infinite;' : ''}">
            🚗 🚌 🚕
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.tl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state = btn.dataset.state;
        sound.playPop();
        if (state === 'red') sound.speak('Red light! Stop!');
        if (state === 'yellow') sound.speak('Yellow light! Slow down!');
        if (state === 'green') sound.speak('Green light! Go, go, go!');
        addStars(1);
        render();
      });
    });
  }

  sound.speak('Tap Red, Yellow, or Green on the traffic light!');
  render();
}
