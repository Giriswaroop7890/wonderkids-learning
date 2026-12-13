import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderBubblePop(container, { addStars, launchConfetti }) {
  let caseMode = 'both';
  let target = null;
  let roundLetters = [];
  let streak = 0;

  const formatChar = (entry) => {
    if (caseMode === 'upper') return entry.letter;
    if (caseMode === 'lower') return entry.lower;
    return `${entry.letter}${entry.lower}`;
  };

  function newRound() {
    const shuffled = [...ALPHABET_DATA].sort(() => Math.random() - 0.5);
    roundLetters = shuffled.slice(0, 6);
    target = roundLetters[Math.floor(Math.random() * roundLetters.length)];
    sound.speak(`Pop the letter ${target.letter}!`);
  }

  function render() {
    if (!target) newRound();

    // Non-overlapping grid-ish positions inside arena with gentle jitter
    const positions = [
      { left: '10%', top: '14%' },
      { left: '42%', top: '10%' },
      { left: '72%', top: '18%' },
      { left: '14%', top: '58%' },
      { left: '45%', top: '54%' },
      { left: '74%', top: '60%' }
    ];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">
          🫧 Pop the letter: <strong style="color:${target.color}; font-size:1.6em;">${formatChar(target)}</strong>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <div class="case-toggle">
            <button data-case="both" class="${caseMode === 'both' ? 'active' : ''}">Aa</button>
            <button data-case="upper" class="${caseMode === 'upper' ? 'active' : ''}">A</button>
            <button data-case="lower" class="${caseMode === 'lower' ? 'active' : ''}">a</button>
          </div>
          <button id="bubble-hear" class="btn-kid sunny">🔊 Hear Letter</button>
        </div>
      </div>

      <div class="bubble-arena">
        ${roundLetters
          .map((item, i) => {
            const pos = positions[i];
            return `
              <button class="bubble-btn" data-letter="${item.letter}"
                style="left:${pos.left}; top:${pos.top}; animation-delay:${i * 0.35}s; border-color:${item.color};">
                ${formatChar(item)}
              </button>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelector('#bubble-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Pop the letter ${target.letter}!`);
    });

    container.querySelectorAll('.case-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        caseMode = btn.dataset.case;
        sound.playPop();
        render();
      });
    });

    container.querySelectorAll('.bubble-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.letter;
        if (picked === target.letter) {
          btn.style.transform = 'scale(1.35)';
          btn.style.opacity = '0';
          sound.playPop();
          sound.playChime();
          streak++;
          addStars(1);
          if (streak % 3 === 0) launchConfetti();
          sound.speak(`Pop! You found ${target.letter}!`);
          setTimeout(() => {
            newRound();
            render();
          }, 950);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}! Find ${target.letter}!`);
        }
      });
    });
  }

  newRound();
  render();
}
