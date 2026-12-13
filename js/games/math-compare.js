import { sound } from '../audio.js';

const ROUNDS = [
  { type: 'size', prompt: 'Tap the BIGGER elephant!', big: true, emoji: '🐘', bigFirst: true },
  { type: 'size', prompt: 'Tap the SMALLER duck!', big: false, emoji: '🦆', bigFirst: true },
  { type: 'qty', prompt: 'Which group has MORE apples?', emoji: '🍎', leftCount: 5, rightCount: 2, wantMore: true },
  { type: 'size', prompt: 'Tap the BIGGER rocket!', big: true, emoji: '🚀', bigFirst: false },
  { type: 'qty', prompt: 'Which group has FEWER stars?', emoji: '⭐', leftCount: 1, rightCount: 4, wantMore: false },
  { type: 'size', prompt: 'Tap the SMALLER frog!', big: false, emoji: '🐸', bigFirst: false }
];

export function renderMathCompare(container, { addStars, launchConfetti }) {
  let roundIdx = 0;

  function render() {
    const r = ROUNDS[roundIdx % ROUNDS.length];
    sound.speak(r.prompt);

    let cardsHtml = '';
    if (r.type === 'size') {
      const leftBig = r.bigFirst;
      const rightBig = !r.bigFirst;
      cardsHtml = `
        <button class="safari-card cmp-card" data-correct="${leftBig === r.big}">
          <div style="font-size: ${leftBig ? '6.2rem' : '2.8rem'}; line-height: 1.2;">${r.emoji}</div>
        </button>
        <button class="safari-card cmp-card" data-correct="${rightBig === r.big}">
          <div style="font-size: ${rightBig ? '6.2rem' : '2.8rem'}; line-height: 1.2;">${r.emoji}</div>
        </button>
      `;
    } else {
      const leftCorrect = r.wantMore ? r.leftCount > r.rightCount : r.leftCount < r.rightCount;
      cardsHtml = `
        <button class="safari-card cmp-card" data-correct="${leftCorrect}" style="min-height: 160px;">
          <div style="font-size: 2.5rem; display:flex; flex-wrap:wrap; justify-content:center; gap:6px;">
            ${r.emoji.repeat(r.leftCount)}
          </div>
        </button>
        <button class="safari-card cmp-card" data-correct="${!leftCorrect}" style="min-height: 160px;">
          <div style="font-size: 2.5rem; display:flex; flex-wrap:wrap; justify-content:center; gap:6px;">
            ${r.emoji.repeat(r.rightCount)}
          </div>
        </button>
      `;
    }

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">⚖️ ${r.prompt}</div>
        <button id="cmp-hear" class="btn-kid sunny">🔊 Hear Question</button>
      </div>

      <div class="safari-grid" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));">
        ${cardsHtml}
      </div>
    `;

    container.querySelector('#cmp-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(r.prompt);
    });

    container.querySelectorAll('.cmp-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.correct === 'true') {
          sound.playFanfare();
          sound.speak('Great job! You got it!');
          addStars(2);
          launchConfetti();
          setTimeout(() => {
            roundIdx++;
            render();
          }, 1350);
        } else {
          sound.playBoing();
          sound.speak('Try the other one!');
        }
      });
    });
  }

  render();
}
