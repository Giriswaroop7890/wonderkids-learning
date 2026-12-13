import { sound } from '../audio.js';

// 5. Grow a Flower
export function renderPlantGrow(container, { addStars, launchConfetti }) {
  const STAGES = [
    { emoji: '🪴', label: 'Empty Pot', btn: '1. Plant Seed 🌱', speak: 'Let us plant a little seed in the soil!' },
    { emoji: '🌱', label: 'Tiny Seed', btn: '2. Water It 💧', speak: 'Great! Now give the seed some water!' },
    { emoji: '🌿', label: 'Growing Sprout', btn: '3. Add Sunshine ☀️', speak: 'Look, it sprouted! Now give it warm sunshine!' },
    { emoji: '🌻', label: 'Happy Blooming Flower!', btn: '🔄 Grow Another', speak: 'Hooray! Your flower bloomed!' }
  ];
  let step = 0;

  function render() {
    const s = STAGES[step];
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🌱 Grow a Flower!</div>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 6.5rem; animation: bob 2.4s ease-in-out infinite;">${s.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:10px 0 18px;">${s.label}</h3>
        <button id="grow-btn" class="btn-kid ${step === 3 ? 'teal' : 'mint'}" style="font-size:1.3rem; padding:16px 28px;">
          ${s.btn}
        </button>
      </div>
    `;

    container.querySelector('#grow-btn').addEventListener('click', () => {
      if (step < 3) {
        step++;
        if (step === 3) {
          sound.playFanfare();
          addStars(3);
          launchConfetti();
        } else {
          sound.playChime();
          addStars(1);
        }
        sound.speak(STAGES[step].speak);
      } else {
        step = 0;
        sound.playPop();
        sound.speak(STAGES[0].speak);
      }
      render();
    });
  }

  sound.speak(STAGES[0].speak);
  render();
}

// 6. Parts of a Plant
export function renderPlantParts(container, { addStars }) {
  const PARTS = [
    { name: 'Flower', emoji: '🌸', color: '#FF7EB6', speak: 'Flower! Pretty petals attract buzzing bees!' },
    { name: 'Leaves', emoji: '🍃', color: '#22C55E', speak: 'Leaves! Green leaves catch sunshine to make food!' },
    { name: 'Stem', emoji: '🌿', color: '#10B981', speak: 'Stem! The stem stands tall and carries water up!' },
    { name: 'Roots', emoji: '🫚', color: '#D97706', speak: 'Roots! Roots drink water from the soil underground!' }
  ];

  container.innerHTML = `
    <div class="game-toolbar">
      <div class="game-prompt">🌿 Tap each part of the plant!</div>
    </div>

    <div class="safari-grid">
      ${PARTS.map(
        (p, idx) => `
        <button class="safari-card" data-idx="${idx}" style="border-color:${p.color};">
          <div style="font-size: 4.2rem; animation: bob 2.6s ease-in-out infinite; animation-delay:${idx * 0.2}s">${p.emoji}</div>
          <div style="font-family:var(--font-display); font-size:1.45rem; color:${p.color}; margin-top:8px;">${p.name}</div>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelectorAll('.safari-card').forEach((card) => {
    card.addEventListener('click', () => {
      const p = PARTS[Number(card.dataset.idx)];
      sound.playChime();
      sound.speak(p.speak);
      addStars(1);
    });
  });

  sound.speak('Tap the flower, leaves, stem, or roots to learn what they do!');
}

// 7. Fruit & Veggie Garden
export function renderPlantBasket(container, { addStars, launchConfetti }) {
  const FOODS = [
    { emoji: '🍎', name: 'Apple', where: 'above', speak: 'Apples grow up on apple trees!' },
    { emoji: '🥕', name: 'Carrot', where: 'below', speak: 'Carrots grow underground in the soil!' },
    { emoji: '🍌', name: 'Banana', where: 'above', speak: 'Bananas grow up on tall banana plants!' },
    { emoji: '🥔', name: 'Potato', where: 'below', speak: 'Potatoes grow underground in the dirt!' },
    { emoji: '🍓', name: 'Strawberry', where: 'above', speak: 'Strawberries grow above the ground on bushes!' },
    { emoji: '🧅', name: 'Onion', where: 'below', speak: 'Onions grow underground!' }
  ];
  let idx = 0;

  function render() {
    const f = FOODS[idx % FOODS.length];
    sound.speak(`Where does a ${f.name} grow? Above ground or underground?`);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🥕 Where does it grow?</div>
        <button id="veg-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${f.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 22px;">${f.name}</h3>

        <div class="safari-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
          <button class="safari-card veg-choice" data-where="above" style="background:#DCFCE7;">
            <span style="font-size:3.2rem;">🌳</span>
            <span style="font-family:var(--font-display); font-size:1.45rem;">Above Ground</span>
          </button>
          <button class="safari-card veg-choice" data-where="below" style="background:#FEF3C7;">
            <span style="font-size:3.2rem;">🪱</span>
            <span style="font-family:var(--font-display); font-size:1.45rem;">Underground</span>
          </button>
        </div>
      </div>
    `;

    container.querySelector('#veg-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Where does a ${f.name} grow?`);
    });

    container.querySelectorAll('.veg-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.where === f.where) {
          sound.playFanfare();
          sound.speak(f.speak);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            render();
          }, 1500);
        } else {
          sound.playBoing();
          sound.speak('Try the other spot!');
        }
      });
    });
  }

  render();
}
