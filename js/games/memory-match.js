import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderMemoryMatch(container, { addStars, launchConfetti }) {
  let matchMode = 'picture'; // 'picture' | 'case'
  let cards = [];
  let flipped = [];
  let locked = false;

  function setupDeck() {
    const picks = [...ALPHABET_DATA].sort(() => Math.random() - 0.5).slice(0, 4);
    const deck = [];
    picks.forEach((entry) => {
      deck.push({
        id: `${entry.letter}-1`,
        key: entry.letter,
        label: entry.letter,
        sub: '',
        color: entry.color,
        speak: entry.letter,
        matched: false
      });
      if (matchMode === 'picture') {
        deck.push({
          id: `${entry.letter}-2`,
          key: entry.letter,
          label: entry.items[0].emoji,
          sub: entry.items[0].word,
          color: entry.color,
          speak: entry.items[0].word,
          matched: false
        });
      } else {
        deck.push({
          id: `${entry.letter}-2`,
          key: entry.letter,
          label: entry.lower,
          sub: 'little ' + entry.lower,
          color: entry.color,
          speak: entry.letter,
          matched: false
        });
      }
    });
    cards = deck.sort(() => Math.random() - 0.5);
    flipped = [];
    locked = false;
  }

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🃏 Match the pairs!</div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <div class="case-toggle">
            <button data-mode="picture" class="${matchMode === 'picture' ? 'active' : ''}">A ↔ 🍎</button>
            <button data-mode="case" class="${matchMode === 'case' ? 'active' : ''}">A ↔ a</button>
          </div>
          <button id="mem-reset" class="btn-kid sunny">🔄 New Cards</button>
        </div>
      </div>

      <div class="memory-grid">
        ${cards
          .map((c, idx) => {
            const isFlipped = flipped.includes(idx) || c.matched;
            return `
              <div class="mem-card ${isFlipped ? 'flipped' : ''} ${c.matched ? 'matched' : ''}" data-idx="${idx}">
                <div class="mem-card-inner">
                  <div class="mem-face mem-front">⭐</div>
                  <div class="mem-face mem-back" style="color:${c.color};">
                    <span>${c.label}</span>
                    ${c.sub ? `<span style="font-size:0.85rem; color:var(--text-muted); margin-top:4px;">${c.sub}</span>` : ''}
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelectorAll('.case-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        matchMode = btn.dataset.mode;
        sound.playPop();
        setupDeck();
        render();
      });
    });

    container.querySelector('#mem-reset').addEventListener('click', () => {
      sound.playPop();
      setupDeck();
      render();
    });

    container.querySelectorAll('.mem-card').forEach((el) => {
      el.addEventListener('click', () => {
        if (locked) return;
        const idx = Number(el.dataset.idx);
        const card = cards[idx];
        if (card.matched || flipped.includes(idx)) return;

        sound.playPop();
        sound.speak(card.speak);
        flipped.push(idx);
        render();

        if (flipped.length === 2) {
          locked = true;
          const [i1, i2] = flipped;
          if (cards[i1].key === cards[i2].key) {
            cards[i1].matched = true;
            cards[i2].matched = true;
            flipped = [];
            locked = false;
            sound.playChime();
            addStars(2);
            render();

            if (cards.every((c) => c.matched)) {
              setTimeout(() => {
                sound.playFanfare();
                sound.speak('Hooray! You matched all the pairs!');
                launchConfetti();
              }, 350);
            }
          } else {
            setTimeout(() => {
              sound.playBoing();
              flipped = [];
              locked = false;
              render();
            }, 950);
          }
        }
      });
    });
  }

  setupDeck();
  sound.speak('Flip two cards to find a match!');
  render();
}
