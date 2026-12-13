import { NUMBER_DATA } from '../math-data.js';
import { sound } from '../audio.js';

export function renderMathCounting(container, { addStars, launchConfetti }) {
  let targetCount = 3;
  let emoji = '🍎';
  let tappedSet = new Set();
  let choices = [];

  const EMOJIS = ['🍎', '🦋', '⭐', '🐸', '🍓', '🚗', '🎈', '🐶'];

  function setupRound() {
    targetCount = 1 + Math.floor(Math.random() * 9); // 1 to 9
    emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    tappedSet = new Set();

    const pool = NUMBER_DATA.slice(1, 10).map((d) => d.num);
    const distractors = pool
      .filter((n) => n !== targetCount)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    choices = [targetCount, ...distractors].sort((a, b) => a - b);

    sound.speak(`Tap to count! How many do you see?`);
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🔢 Count the items! Tap each one!</div>
        <button id="count-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="train-track-wrap">
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:16px; margin: 12px 0 24px;">
          ${Array.from({ length: targetCount }, (_, i) => {
            const isTapped = tappedSet.has(i);
            return `
              <button class="safari-card count-item" data-idx="${i}"
                style="padding: 16px 20px; min-width: 84px; background: ${isTapped ? '#FEF3C7' : '#FFFFFF'}; border-color: ${isTapped ? '#F59E0B' : '#E2E8F0'};">
                <span style="font-size: 3.6rem;">${emoji}</span>
                ${isTapped ? `<span style="font-family:var(--font-display); font-size:1.3rem; color:#D97706;">${[...tappedSet].indexOf(i) + 1}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <p style="font-family:var(--font-display); font-size:1.35rem; color:var(--text-dark); margin-bottom:14px;">
          How many are there?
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

    container.querySelector('#count-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak('Tap each picture to count, then tap the right number!');
    });

    container.querySelectorAll('.count-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (!tappedSet.has(idx)) {
          tappedSet.add(idx);
          sound.playPop();
          sound.speak(String(tappedSet.size));
          render();
        }
      });
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.num);
        if (picked === targetCount) {
          sound.playFanfare();
          sound.speak(`Yay! There are ${targetCount}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            setupRound();
            render();
          }, 1400);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}. Count them again!`);
        }
      });
    });
  }

  setupRound();
  render();
}
