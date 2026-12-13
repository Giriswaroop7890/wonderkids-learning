import { PLANETS_DATA } from '../science-data.js';
import { sound } from '../audio.js';

// 1. Solar System Explorer
export function renderSpaceSolar(container, { addStars }) {
  let selected = PLANETS_DATA[3]; // Earth

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🪐 Tap any planet to explore Space!</div>
        <button id="solar-hear" class="btn-kid sunny">🔊 Hear Fact</button>
      </div>

      <div style="background: linear-gradient(135deg, #0F172A, #1E1B4B); color:#FFF; border-radius:28px; padding:24px; text-align:center; margin-bottom:18px; box-shadow:var(--shadow-soft);">
        <div style="font-size: 5rem; animation: bob 2.6s ease-in-out infinite;">${selected.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:2rem; color:${selected.color}; margin:6px 0;">${selected.name}</h3>
        <p style="font-size:1.15rem; font-weight:700; opacity:0.95;">${selected.speak}</p>
      </div>

      <div class="safari-grid">
        ${PLANETS_DATA.map(
          (p, idx) => `
          <button class="safari-card" data-idx="${idx}" style="background:#1E293B; color:#FFF; border-color:${p.name === selected.name ? '#FFD93D' : '#334155'};">
            <div style="font-size:3.2rem; animation: bob 2.8s ease-in-out infinite; animation-delay:${idx * 0.15}s">${p.emoji}</div>
            <div style="font-family:var(--font-display); font-size:1.25rem; margin-top:6px;">${p.name}</div>
          </button>
        `
        ).join('')}
      </div>
    `;

    container.querySelector('#solar-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(selected.speak);
    });

    container.querySelectorAll('.safari-card').forEach((card) => {
      card.addEventListener('click', () => {
        selected = PLANETS_DATA[Number(card.dataset.idx)];
        sound.playChime();
        sound.speak(selected.speak);
        addStars(1);
        render();
      });
    });
  }

  sound.speak('Tap the Sun or any planet to learn about space!');
  render();
}

// 2. Rocket Builder & Launch
export function renderSpaceRocket(container, { addStars, launchConfetti }) {
  let parts = { nose: false, body: false, fins: false };
  let launched = false;

  function render() {
    const ready = parts.nose && parts.body && parts.fins;

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🚀 Build & Launch Your Rocket!</div>
        <button id="rocket-reset" class="btn-kid teal">🔄 Build Again</button>
      </div>

      <div class="train-track-wrap" style="background: linear-gradient(180deg, #0F172A 0%, #312E81 100%); color:#FFF;">
        <div style="min-height: 190px; display:flex; flex-direction:column; align-items:center; justify-content:center; transition: transform 1.2s ease-in; ${launched ? 'transform: translateY(-220px) scale(0.7); opacity:0;' : ''}">
          <div style="font-size: 3.4rem; opacity:${parts.nose ? 1 : 0.25};">${parts.nose ? '🔺' : '⬜'}</div>
          <div style="font-size: 3.6rem; opacity:${parts.body ? 1 : 0.25};">${parts.body ? '🛢️' : '⬜'}</div>
          <div style="font-size: 3.2rem; opacity:${parts.fins ? 1 : 0.25};">${parts.fins ? '🔥' : '⬜'}</div>
        </div>

        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:16px;">
          <button class="btn-kid ${parts.nose ? 'mint' : 'sunny'}" data-part="nose">1. Nose Cone 🔺</button>
          <button class="btn-kid ${parts.body ? 'mint' : 'sunny'}" data-part="body">2. Rocket Body 🛢️</button>
          <button class="btn-kid ${parts.fins ? 'mint' : 'sunny'}" data-part="fins">3. Fire Thruster 🔥</button>
        </div>

        ${
          ready && !launched
            ? `<div style="margin-top:20px;"><button id="btn-blastoff" class="btn-kid coral" style="font-size:1.4rem; padding:16px 32px;">🚀 3, 2, 1 BLAST OFF!</button></div>`
            : ''
        }
      </div>
    `;

    container.querySelector('#rocket-reset').addEventListener('click', () => {
      parts = { nose: false, body: false, fins: false };
      launched = false;
      sound.playPop();
      render();
    });

    container.querySelectorAll('[data-part]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.part;
        parts[p] = true;
        sound.playPop();
        sound.speak(`Added rocket ${p}!`);
        render();
      });
    });

    const blastBtn = container.querySelector('#btn-blastoff');
    if (blastBtn) {
      blastBtn.addEventListener('click', () => {
        launched = true;
        sound.playFanfare();
        sound.speak('Three, two, one, blast off!');
        addStars(3);
        launchConfetti();
        render();
      });
    }
  }

  sound.speak('Tap the three parts to build your rocket!');
  render();
}

// 3. Day & Night Sky
export function renderSpaceDayNight(container, { addStars, launchConfetti }) {
  const ITEMS = [
    { emoji: '☀️', name: 'Sun', time: 'day' },
    { emoji: '🌙', name: 'Moon', time: 'night' },
    { emoji: '🌈', name: 'Rainbow', time: 'day' },
    { emoji: '🦉', name: 'Owl', time: 'night' },
    { emoji: '🦋', name: 'Butterfly', time: 'day' },
    { emoji: '⭐', name: 'Stars', time: 'night' }
  ];
  let idx = 0;

  function render() {
    const item = ITEMS[idx % ITEMS.length];
    sound.speak(`When do we see the ${item.name}? Day or Night?`);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🌞 Day or 🌙 Night?</div>
        <button id="dn-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${item.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 22px;">${item.name}</h3>

        <div class="safari-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
          <button class="safari-card dn-choice" data-time="day" style="background: linear-gradient(135deg, #FEF08A, #38BDF8); color:#1E293B;">
            <span style="font-size:3.5rem;">🌞</span>
            <span style="font-family:var(--font-display); font-size:1.6rem;">Daytime</span>
          </button>
          <button class="safari-card dn-choice" data-time="night" style="background: linear-gradient(135deg, #1E1B4B, #312E81); color:#FFF;">
            <span style="font-size:3.5rem;">🌙</span>
            <span style="font-family:var(--font-display); font-size:1.6rem;">Nighttime</span>
          </button>
        </div>
      </div>
    `;

    container.querySelector('#dn-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`When do we see the ${item.name}?`);
    });

    container.querySelectorAll('.dn-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.time === item.time) {
          sound.playFanfare();
          sound.speak(`Yes! We see the ${item.name} in the ${item.time}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            render();
          }, 1350);
        } else {
          sound.playBoing();
          sound.speak(`Oops! Try the other sky!`);
        }
      });
    });
  }

  render();
}

// 4. Star Catcher
export function renderSpaceStars(container, { addStars, launchConfetti }) {
  let caught = 0;

  function render() {
    const spots = [
      { l: '12%', t: '14%' }, { l: '45%', t: '10%' }, { l: '76%', t: '20%' },
      { l: '20%', t: '58%' }, { l: '52%', t: '52%' }, { l: '78%', t: '62%' }
    ];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">✨ Tap the twinkling stars! Caught: <strong style="color:var(--purple);">${caught}</strong></div>
        <button id="star-more" class="btn-kid sunny">🌠 More Stars</button>
      </div>

      <div class="bubble-arena" style="background: linear-gradient(180deg, #0F172A 0%, #312E81 100%);">
        ${spots
          .map(
            (s, i) => `
          <button class="bubble-btn star-target" style="left:${s.l}; top:${s.t}; background: rgba(255,217,61,0.22); border-color:#FFD93D; color:#FFD93D; animation-delay:${i * 0.3}s;">
            ${i % 2 === 0 ? '⭐' : '🌠'}
          </button>
        `
          )
          .join('')}
      </div>
    `;

    container.querySelector('#star-more').addEventListener('click', () => {
      sound.playChime();
      render();
    });

    container.querySelectorAll('.star-target').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.style.transform = 'scale(1.4)';
        btn.style.opacity = '0';
        caught++;
        sound.playChime();
        addStars(1);
        if (caught % 6 === 0) {
          launchConfetti();
          sound.speak(`Yay! You caught ${caught} stars!`);
          setTimeout(render, 600);
        }
      });
    });
  }

  sound.speak('Tap the twinkling stars in the night sky!');
  render();
}
