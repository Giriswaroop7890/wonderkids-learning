import { sound } from '../audio.js';

const EMOJIS = ['🍎', '🍓', '🎈', '🐥', '🧁', '🌟'];

export function renderMathAddition(container, { addStars, launchConfetti }) {
  let a = 1;
  let b = 2;
  let emoji = '🍎';
  let choices = [];

  function setupRound() {
    a = 1 + Math.floor(Math.random() * 4); // 1..4
    b = 1 + Math.floor(Math.random() * 4); // 1..4
    emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const sum = a + b;
    const d1 = sum > 2 ? sum - 1 : sum + 2;
    const d2 = sum + 1;
    choices = [sum, d1, d2].sort((x, y) => x - y);
    sound.speak(`What is ${a} plus ${b}? Count them all together!`);
  }

  function render() {
    const sum = a + b;

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">➕ Picture Addition!</div>
        <button id="add-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:18px; margin: 12px 0 24px;">
          <div style="background:#FFF3D1; padding:16px 22px; border-radius:22px; font-size:2.6rem;">
            ${emoji.repeat(a)}
            <div style="font-family:var(--font-display); font-size:1.5rem; color:#7A4E00;">${a}</div>
          </div>

          <div style="font-family:var(--font-display); font-size:3rem; color:var(--coral);">+</div>

          <div style="background:#E3F6FF; padding:16px 22px; border-radius:22px; font-size:2.6rem;">
            ${emoji.repeat(b)}
            <div style="font-family:var(--font-display); font-size:1.5rem; color:#0B4F6C;">${b}</div>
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
          ${choices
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
      sound.speak(`What is ${a} plus ${b}?`);
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.num);
        if (picked === sum) {
          sound.playFanfare();
          sound.speak(`Hooray! ${a} plus ${b} equals ${sum}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            setupRound();
            render();
          }, 1500);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}. Try counting all of them together!`);
        }
      });
    });
  }

  setupRound();
  render();
}
