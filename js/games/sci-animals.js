import { ANIMALS_DATA, BABY_ANIMALS_DATA } from '../science-data.js';
import { sound } from '../audio.js';

// 8. Animal Soundboard
export function renderAnimalSounds(container, { addStars }) {
  container.innerHTML = `
    <div class="game-toolbar">
      <div class="game-prompt">🦁 Tap an animal to hear its sound!</div>
    </div>

    <div class="safari-grid">
      ${ANIMALS_DATA.map(
        (a, idx) => `
        <button class="safari-card" data-idx="${idx}">
          <div class="safari-emoji" style="animation-delay:${(idx % 5) * 0.2}s">${a.emoji}</div>
          <div style="font-family:var(--font-display); font-size:1.35rem; color:var(--text-dark);">${a.name}</div>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelectorAll('.safari-card').forEach((card) => {
    card.addEventListener('click', () => {
      const a = ANIMALS_DATA[Number(card.dataset.idx)];
      sound.playPop();
      sound.speak(`${a.name}! ${a.sound}`);
      addStars(1);
    });
  });

  sound.speak('Tap any animal to hear its sound!');
}

// Helper for 3-choice animal quiz games (Homes, Babies, Food)
function renderAnimalQuiz(container, { addStars, launchConfetti }, { title, field, promptFn, successFn }) {
  let target = null;
  let options = [];

  function setup() {
    const shuffled = [...ANIMALS_DATA].sort(() => Math.random() - 0.5);
    // Ensure unique field values among 3 choices
    options = [];
    const seen = new Set();
    for (const a of shuffled) {
      if (!seen.has(a[field])) {
        seen.add(a[field]);
        options.push(a);
      }
      if (options.length === 3) break;
    }
    target = options[Math.floor(Math.random() * options.length)];
    sound.speak(promptFn(target));
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">${title}</div>
        <button id="ani-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${target.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 20px;">${promptFn(target)}</h3>

        <div class="train-choices">
          ${options
            .map(
              (o) => `
            <button class="choice-pill" data-name="${o.name}" style="font-size:1.45rem; padding:16px 22px;">
              ${o[field]}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#ani-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(promptFn(target));
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.name === target.name) {
          sound.playFanfare();
          sound.speak(successFn(target));
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            setup();
            render();
          }, 1450);
        } else {
          sound.playBoing();
          sound.speak('Try another one!');
        }
      });
    });
  }

  setup();
  render();
}

// 9. Animal Homes
export function renderAnimalHomes(container, ctx) {
  renderAnimalQuiz(container, ctx, {
    title: '🏡 Animal Homes',
    field: 'home',
    promptFn: (a) => `Where does the ${a.name} live?`,
    successFn: (a) => `Yes! The ${a.name} lives in the ${a.home.replace(/[^\w\s]/g, '')}!`
  });
}

// 10. Baby Animals (66+ examples)
export function renderAnimalBabies(container, { addStars, launchConfetti }) {
  const DECK = [...BABY_ANIMALS_DATA].sort(() => Math.random() - 0.5);
  let idx = 0;

  function getRound() {
    const target = DECK[idx % DECK.length];
    const distractors = [];
    const seen = new Set([target.baby]);
    const pool = [...DECK].sort(() => Math.random() - 0.5);
    for (const item of pool) {
      if (!seen.has(item.baby)) {
        seen.add(item.baby);
        distractors.push(item);
      }
      if (distractors.length === 2) break;
    }
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  }

  function render() {
    const { target, options } = getRound();
    sound.speak(`What do we call a baby ${target.name}?`);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🐣 Baby Animals <span style="font-size:0.85em; color:var(--purple);">(${(idx % DECK.length) + 1} / ${DECK.length})</span></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="baby-hear" class="btn-kid sunny">🔊 Hear Question</button>
          <button id="baby-next" class="btn-kid teal">⏭️ Next</button>
        </div>
      </div>

      <div class="train-track-wrap">
        <div style="font-size: 5.2rem; animation: bob 2.4s ease-in-out infinite;">${target.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:8px 0 20px;">What do we call a baby ${target.name}?</h3>

        <div class="train-choices">
          ${options
            .map(
              (o) => `
            <button class="choice-pill" data-baby="${o.baby}" style="font-size:1.45rem; padding:16px 22px;">
              ${o.baby}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#baby-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`What do we call a baby ${target.name}?`);
    });

    container.querySelector('#baby-next').addEventListener('click', () => {
      sound.playPop();
      idx++;
      render();
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.baby === target.baby) {
          sound.playFanfare();
          sound.speak(`Yes! A baby ${target.name} is called a ${target.baby}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            render();
          }, 1400);
        } else {
          sound.playBoing();
          sound.speak('Try another one!');
        }
      });
    });
  }

  render();
}

// 11. What Do Animals Eat?
export function renderAnimalFood(container, ctx) {
  renderAnimalQuiz(container, ctx, {
    title: '🥕 Feed the Animal',
    field: 'food',
    promptFn: (a) => `What does the ${a.name} love to eat?`,
    successFn: (a) => `Yum! The ${a.name} loves ${a.food.replace(/[^\w\s]/g, '')}!`
  });
}
