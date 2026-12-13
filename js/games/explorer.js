import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderExplorer(container, { openModal, addStars }) {
  let caseMode = 'both'; // 'both' | 'upper' | 'lower'

  const formatLetter = (item) => {
    if (caseMode === 'upper') return item.letter;
    if (caseMode === 'lower') return item.lower;
    return `${item.letter}${item.lower}`;
  };

  function openLetterWindow(entry) {
    sound.playChime();
    sound.speak(`${entry.letter}! ${entry.letter} is for ${entry.items[0].word}!`);
    addStars(1);

    const html = `
      <div class="modal-letter-hero">
        <button id="modal-letter-speak" class="big-letter-badge" style="background: ${entry.color}; border: none;">
          ${formatLetter(entry)}
        </button>
        <div>
          <h2 id="modal-letter-title" style="font-family: var(--font-display); font-size: 2rem; color: var(--text-dark);">
            Letter ${entry.letter}
          </h2>
          <p style="font-size: 1.1rem; color: var(--text-muted); font-weight: 700;">
            Tap any picture to hear its name!
          </p>
        </div>
      </div>
      <div class="explorer-items-grid">
        ${entry.items
          .map(
            (it, idx) => `
          <button class="explorer-item-card" data-idx="${idx}">
            <div class="item-visual" style="animation-delay: ${idx * 0.18}s">${it.emoji}</div>
            <div class="item-word"><span class="first-char">${it.word[0]}</span>${it.word.slice(1)}</div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    const modalBody = openModal(html);

    modalBody.querySelector('#modal-letter-speak').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`${entry.letter}! ${entry.phonicSpeak}`);
    });

    modalBody.querySelectorAll('.explorer-item-card').forEach((card) => {
      card.addEventListener('click', () => {
        const item = entry.items[Number(card.dataset.idx)];
        card.classList.remove('speaking');
        void card.offsetWidth;
        card.classList.add('speaking');
        sound.playPop();
        sound.speak(item.sound);
      });
    });
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🔤 Tap any letter to explore!</div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <div class="case-toggle" role="group" aria-label="Letter case">
            <button data-case="both" class="${caseMode === 'both' ? 'active' : ''}">Aa</button>
            <button data-case="upper" class="${caseMode === 'upper' ? 'active' : ''}">A</button>
            <button data-case="lower" class="${caseMode === 'lower' ? 'active' : ''}">a</button>
          </div>
          <button id="btn-abc-song" class="btn-kid sunny">🎵 Hear A–Z</button>
        </div>
      </div>
      <div class="az-grid">
        ${ALPHABET_DATA.map(
          (entry, idx) => `
          <button class="az-tile" data-idx="${idx}" style="background: ${entry.color};">
            <span class="az-letters">${formatLetter(entry)}</span>
            <span class="az-mini-emoji">${entry.items[0].emoji}</span>
          </button>
        `
        ).join('')}
      </div>
    `;

    container.querySelectorAll('.case-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        caseMode = btn.dataset.case;
        sound.playPop();
        render();
      });
    });

    container.querySelector('#btn-abc-song').addEventListener('click', () => {
      sound.playChime();
      sound.speak('A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z!', { rate: 0.85 });
    });

    container.querySelectorAll('.az-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const entry = ALPHABET_DATA[Number(tile.dataset.idx)];
        openLetterWindow(entry);
      });
    });
  }

  sound.speak('Tap any letter to explore!');
  render();
}
