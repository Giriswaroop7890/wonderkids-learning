import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderSoundSafari(container, { addStars, launchConfetti }) {
  let targetEntry = null;
  let targetItem = null;
  let options = [];

  function setupRound() {
    const picked = [...ALPHABET_DATA].sort(() => Math.random() - 0.5).slice(0, 4);
    targetEntry = picked[0];
    targetItem = targetEntry.items[Math.floor(Math.random() * targetEntry.items.length)];
    options = picked
      .map((entry) => {
        const it = entry.letter === targetEntry.letter
          ? targetItem
          : entry.items[Math.floor(Math.random() * entry.items.length)];
        return { entry, item: it };
      })
      .sort(() => Math.random() - 0.5);

    sound.speak(`Safari time! Find the picture that starts with ${targetEntry.letter}!`);
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">
          🦁 Find what starts with <strong style="color:${targetEntry.color}; font-size:1.6em;">${targetEntry.letter}${targetEntry.lower}</strong>
        </div>
        <button id="safari-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="safari-grid">
        ${options
          .map(
            (opt, idx) => `
          <button class="safari-card" data-idx="${idx}">
            <div class="safari-emoji" style="animation-delay:${idx * 0.2}s">${opt.item.emoji}</div>
            <div style="font-family:var(--font-display); font-size:1.35rem; font-weight:700; color:var(--text-dark);">
              ${opt.item.word}
            </div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    container.querySelector('#safari-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Find the picture that starts with ${targetEntry.letter}!`);
    });

    container.querySelectorAll('.safari-card').forEach((card) => {
      card.addEventListener('click', () => {
        const chosen = options[Number(card.dataset.idx)];
        if (chosen.entry.letter === targetEntry.letter) {
          sound.playFanfare();
          sound.speak(`Roar! Yes! ${chosen.item.word} starts with ${targetEntry.letter}!`);
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            setupRound();
            render();
          }, 1500);
        } else {
          sound.playBoing();
          sound.speak(`That is ${chosen.item.word}, which starts with ${chosen.entry.letter}. Find ${targetEntry.letter}!`);
        }
      });
    });
  }

  setupRound();
  render();
}
