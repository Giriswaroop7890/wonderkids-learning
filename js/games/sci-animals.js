import { ANIMALS_DATA } from '../science-data.js';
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

// 10. Baby Animals
export function renderAnimalBabies(container, ctx) {
  renderAnimalQuiz(container, ctx, {
    title: '🐣 Baby Animals',
    field: 'baby',
    promptFn: (a) => `What do we call a baby ${a.name}?`,
    successFn: (a) => `Yes! A baby ${a.name} is called a ${a.baby.replace(/[^\w\s]/g, '')}!`
  });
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
