import { NUMBER_DATA } from '../math-data.js';
import { sound } from '../audio.js';

const COUNT_THEMES = [
  ['🍎', 'apples'], ['🦋', 'butterflies'], ['⭐', 'stars'], ['🐸', 'frogs'],
  ['🍓', 'strawberries'], ['🚗', 'cars'], ['🎈', 'balloons'], ['🐶', 'puppies'],
  ['🧁', 'cupcakes'], ['🦕', 'dinosaurs'], ['🚀', 'rockets'], ['🌸', 'flowers'],
  ['🐠', 'fish'], ['🐼', 'pandas'], ['🍌', 'bananas'], ['🐢', 'turtles'],
  ['🍪', 'cookies'], ['🐝', 'bees'], ['🎁', 'gifts'], ['🦉', 'owls']
];

function buildCountingPuzzles() {
  const list = [];
  // 20 themes * 5 counts = 100 unique counting puzzles (counts 1..10)
  COUNT_THEMES.forEach(([emoji, label], tIdx) => {
    for (let k = 0; k < 5; k++) {
      const count = ((tIdx + k * 2) % 10) + 1;
      const pool = NUMBER_DATA.slice(1, 11).map((d) => d.num);
      const distractors = pool
        .filter((n) => n !== count)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      list.push({
        count,
        emoji,
        label,
        choices: [count, ...distractors].sort((a, b) => a - b)
      });
    }
  });
  return list.sort(() => Math.random() - 0.5);
}

export function renderMathCounting(container, { addStars, launchConfetti }) {
  const PUZZLES = buildCountingPuzzles(); // 100 puzzles
  let idx = 0;
  let tappedSet = new Set();

  function loadRound() {
    tappedSet = new Set();
    const p = PUZZLES[idx % PUZZLES.length];
    sound.speak(`Tap to count the ${p.label}! How many do you see?`);
  }

  function render() {
    const p = PUZZLES[idx % PUZZLES.length];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🔢 Count the ${p.label}! <span style="font-size:0.85em; color:var(--purple);">(${(idx % PUZZLES.length) + 1} / ${PUZZLES.length})</span></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="count-hear" class="btn-kid sunny">🔊 Hear Question</button>
          <button id="count-next" class="btn-kid teal">⏭️ Next</button>
        </div>
      </div>

      <div class="train-track-wrap">
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:14px; margin: 12px 0 24px;">
          ${Array.from({ length: p.count }, (_, i) => {
            const isTapped = tappedSet.has(i);
            return `
              <button class="safari-card count-item" data-idx="${i}"
                style="padding: 14px 18px; min-width: 80px; background: ${isTapped ? '#FEF3C7' : '#FFFFFF'}; border-color: ${isTapped ? '#F59E0B' : '#E2E8F0'};">
                <span style="font-size: 3.4rem;">${p.emoji}</span>
                ${isTapped ? `<span style="font-family:var(--font-display); font-size:1.25rem; color:#D97706;">${[...tappedSet].indexOf(i) + 1}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <p style="font-family:var(--font-display); font-size:1.35rem; color:var(--text-dark); margin-bottom:14px;">
          How many ${p.label} are there?
        </p>

        <div class="train-choices">
          ${p.choices
            .map(
              (n) => `
            <button class="choice-pill" data-num="${n}">
              ${n}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#count-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Tap each picture to count the ${p.label}, then tap the right number!`);
    });

    container.querySelector('#count-next').addEventListener('click', () => {
      sound.playPop();
      idx++;
      loadRound();
      render();
    });

    container.querySelectorAll('.count-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const itemIdx = Number(btn.dataset.idx);
        if (!tappedSet.has(itemIdx)) {
          tappedSet.add(itemIdx);
          sound.playPop();
          sound.speak(String(tappedSet.size));
          render();
        }
      });
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.num);
        if (picked === p.count) {
          sound.playFanfare();
          sound.speak(`Yay! There are ${p.count} ${p.label}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            loadRound();
            render();
          }, 1400);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}. Count them again!`);
        }
      });
    });
  }

  loadRound();
  render();
}
