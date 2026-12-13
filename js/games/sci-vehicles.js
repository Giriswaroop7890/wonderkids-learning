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

// 15. Road & Traffic Signals (Traffic Light + 10 Road Signs)
const ROAD_SIGNS = [
  {
    name: 'Left Turn',
    speak: 'Left Turn! Cars turn to the left!',
    svg: '<circle cx="50" cy="50" r="44" fill="#3B82F6" stroke="#FFF" stroke-width="5"/><path d="M68 68 V42 H36" fill="none" stroke="#FFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polygon points="40,26 20,42 40,58" fill="#FFF"/>'
  },
  {
    name: 'Right Turn',
    speak: 'Right Turn! Cars turn to the right!',
    svg: '<circle cx="50" cy="50" r="44" fill="#3B82F6" stroke="#FFF" stroke-width="5"/><path d="M32 68 V42 H64" fill="none" stroke="#FFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polygon points="60,26 80,42 60,58" fill="#FFF"/>'
  },
  {
    name: 'Speed Bump / Hump',
    speak: 'Speed Bump Ahead! Slow down for the bumpy hump!',
    svg: '<polygon points="50,8 94,88 6,88" fill="#FFD93D" stroke="#EF4444" stroke-width="6" stroke-linejoin="round"/><path d="M22 74 Q36 74 42 60 Q50 44 58 60 Q64 74 78 74" fill="#1E293B"/>'
  },
  {
    name: 'Zebra Crossing',
    speak: 'Zebra Crossing! Look left and right before walking across!',
    svg: '<polygon points="50,8 94,88 6,88" fill="#FFD93D" stroke="#EF4444" stroke-width="6" stroke-linejoin="round"/><text x="50" y="72" text-anchor="middle" font-size="36">🚶</text>'
  },
  {
    name: 'Stop Sign',
    speak: 'Red Stop Sign! Every car must stop completely!',
    svg: '<polygon points="32,10 68,10 90,32 90,68 68,90 32,90 10,68 10,32" fill="#EF4444" stroke="#FFF" stroke-width="5"/><text x="50" y="58" text-anchor="middle" fill="#FFF" font-family="Fredoka" font-weight="700" font-size="22">STOP</text>'
  },
  {
    name: 'School Zone',
    speak: 'School Zone! Drive slowly because children are nearby!',
    svg: '<polygon points="50,8 94,88 6,88" fill="#FDE047" stroke="#1E293B" stroke-width="5" stroke-linejoin="round"/><text x="50" y="72" text-anchor="middle" font-size="34">🏫</text>'
  },
  {
    name: 'No Horn',
    speak: 'No Horn! Keep it quiet near schools and hospitals!',
    svg: '<circle cx="50" cy="50" r="44" fill="#FFF" stroke="#EF4444" stroke-width="8"/><text x="50" y="60" text-anchor="middle" font-size="34">📯</text><line x1="22" y1="22" x2="78" y2="78" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>'
  },
  {
    name: 'No U-Turn',
    speak: 'No U-Turn! Do not turn around here!',
    svg: '<circle cx="50" cy="50" r="44" fill="#FFF" stroke="#EF4444" stroke-width="8"/><path d="M36 70 V42 A14 14 0 0 1 64 42 V62" fill="none" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/><line x1="22" y1="22" x2="78" y2="78" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>'
  },
  {
    name: 'Railway Crossing',
    speak: 'Railway Crossing! Stop and look for trains!',
    svg: '<polygon points="50,8 94,88 6,88" fill="#FFD93D" stroke="#EF4444" stroke-width="6" stroke-linejoin="round"/><text x="50" y="72" text-anchor="middle" font-size="34">🚂</text>'
  },
  {
    name: 'Roundabout',
    speak: 'Roundabout! Cars go around the circle!',
    svg: '<circle cx="50" cy="50" r="44" fill="#3B82F6" stroke="#FFF" stroke-width="5"/><circle cx="50" cy="50" r="22" fill="none" stroke="#FFF" stroke-width="8" stroke-dasharray="30 12"/><polygon points="68,36 78,52 60,52" fill="#FFF"/>'
  }
];

export function renderTrafficLight(container, { addStars }) {
  let state = 'green'; // 'red' | 'yellow' | 'green'
  let activeSign = ROAD_SIGNS[0];

  function render() {
    const msg =
      state === 'red'
        ? '🛑 RED means STOP!'
        : state === 'yellow'
          ? '⚠️ YELLOW means SLOW DOWN!'
          : '🟢 GREEN means GO! Zoom!';

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🚦 Road & Traffic Signals</div>
      </div>

      <div class="train-track-wrap" style="margin-bottom:20px;">
        <div style="display:inline-flex; flex-direction:column; gap:12px; background:#1E293B; padding:18px; border-radius:26px; margin-bottom:14px;">
          <button class="tl-btn" data-state="red" style="width:64px; height:64px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#EF4444; opacity:${state === 'red' ? 1 : 0.28};"></button>
          <button class="tl-btn" data-state="yellow" style="width:64px; height:64px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#FACC15; opacity:${state === 'yellow' ? 1 : 0.28};"></button>
          <button class="tl-btn" data-state="green" style="width:64px; height:64px; border-radius:50%; border:4px solid #FFF; cursor:pointer; background:#22C55E; opacity:${state === 'green' ? 1 : 0.28};"></button>
        </div>

        <h3 style="font-family:var(--font-display); font-size:1.6rem; margin-bottom:12px;">${msg}</h3>

        <div style="background:#CBD5E1; border-radius:18px; padding:14px; overflow:hidden;">
          <div style="font-size:3.2rem; ${state === 'green' ? 'animation: driveLoop 1.2s ease-in-out infinite;' : state === 'yellow' ? 'animation: driveLoop 3.5s ease-in-out infinite;' : ''}">
            🚗 🚌 🚕
          </div>
        </div>
      </div>

      <div class="game-toolbar">
        <div class="game-prompt">🪧 Tap a Road Sign to Learn! (${activeSign.name})</div>
        <button id="sign-hear" class="btn-kid sunny">🔊 Hear Sign</button>
      </div>

      <div class="safari-grid">
        ${ROAD_SIGNS.map(
          (s, idx) => `
          <button class="safari-card road-sign-btn" data-s="${idx}" style="border-color:${s.name === activeSign.name ? 'var(--purple)' : '#FFF'};">
            <svg viewBox="0 0 100 100" width="84" height="84" style="animation: bob 2.6s ease-in-out infinite; animation-delay:${(idx % 5) * 0.15}s">
              ${s.svg}
            </svg>
            <div style="font-family:var(--font-display); font-size:1.25rem; color:var(--text-dark); margin-top:8px;">${s.name}</div>
          </button>
        `
        ).join('')}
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

    container.querySelector('#sign-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(activeSign.speak);
    });

    container.querySelectorAll('.road-sign-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSign = ROAD_SIGNS[Number(btn.dataset.s)];
        sound.playChime();
        sound.speak(activeSign.speak);
        addStars(1);
        render();
      });
    });
  }

  sound.speak('Tap the traffic light or any road sign to learn!');
  render();
}
