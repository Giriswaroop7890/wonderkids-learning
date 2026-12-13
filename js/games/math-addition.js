import { sound } from '../audio.js';

const ADD_THEMES = [
  '🍎', '🍓', '🎈', '🐥', '🧁', '🌟', '🐸', '🚗', '🍌', '🍪',
  '🦋', '🚀', '🐶', '🐢', '🌸', '⚽', '🎁', '🐼', '🐠', '🍇'
];

function buildAdditionPuzzles() {
  const list = [];
  // 20 themes * 5 pairs = 100 addition puzzles (sums from 2 to 10)
  let themeIdx = 0;
  for (let a = 1; a <= 5; a++) {
    for (let b = 1; b <= 5; b++) {
      for (let rep = 0; rep < 4; rep++) {
        const emoji = ADD_THEMES[themeIdx % ADD_THEMES.length];
        themeIdx++;
        const sum = a + b;
        const d1 = sum > 2 ? sum - 1 : sum + 2;
        const d2 = sum + 1;
        list.push({
          a,
          b,
          sum,
          emoji,
          choices: [sum, d1, d2].sort((x, y) => x - y)
        });
      }
    }
  }
  return list.sort(() => Math.random() - 0.5);
}

export function renderMathAddition(container, { addStars, launchConfetti }) {
  const PUZZLES = buildAdditionPuzzles(); // 100 puzzles
  let idx = 0;

  function speakCurrent() {
    const p = PUZZLES[idx % PUZZLES.length];
    sound.speak(`What is ${p.a} plus ${p.b}? Count them all together!`);
  }

  function render() {
    const p = PUZZLES[idx % PUZZLES.length];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">➕ Picture Addition <span style="font-size:0.85em; color:var(--purple);">(${(idx % PUZZLES.length) + 1} / ${PUZZLES.length})</span></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="add-hear" class="btn-kid sunny">🔊 Hear Question</button>
          <button id="add-next" class="btn-kid teal">⏭️ Next</button>
        </div>
      </div>

      <div class="train-track-wrap">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:18px; margin: 12px 0 24px;">
          <div style="background:#FFF3D1; padding:16px 22px; border-radius:22px; font-size:2.4rem;">
            ${p.emoji.repeat(p.a)}
            <div style="font-family:var(--font-display); font-size:1.5rem; color:#7A4E00;">${p.a}</div>
          </div>

          <div style="font-family:var(--font-display); font-size:3rem; color:var(--coral);">+</div>

          <div style="background:#E3F6FF; padding:16px 22px; border-radius:22px; font-size:2.4rem;">
            ${p.emoji.repeat(p.b)}
            <div style="font-family:var(--font-display); font-size:1.5rem; color:#0B4F6C;">${p.b}</div>
          </div>

          <div style="font-family:var(--font-display); font-size:3rem; color:var(--purple);">=</div>

          <div style="background:#F1F5F9; border:4px dashed var(--purple); padding:16px 28px; border-radius:22px; font-family:var(--font-display); font-size:2.6rem; color:var(--purple);">
            ?
          </div>
        </div>

        <p style="font-family:var(--font-display); font-size:1.3rem; color:var(--text-muted); margin-bottom:16px;">
          Tap the total number:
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

    container.querySelector('#add-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`What is ${p.a} plus ${p.b}?`);
    });

    container.querySelector('#add-next').addEventListener('click', () => {
      sound.playPop();
      idx++;
      speakCurrent();
      render();
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.num);
        if (picked === p.sum) {
          sound.playFanfare();
          sound.speak(`Hooray! ${p.a} plus ${p.b} equals ${p.sum}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            idx++;
            speakCurrent();
            render();
          }, 1450);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}. Try counting all of them together!`);
        }
      });
    });
  }

  speakCurrent();
  render();
}
