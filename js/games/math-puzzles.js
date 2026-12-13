import { sound } from '../audio.js';

const PUZZLES = [
  { seq: ['🍎', '🍌', '🍎', '?'], answer: '🍌', choices: ['🍌', '🍎', '🍇'], hint: 'Apple, Banana, Apple... what comes next?' },
  { seq: ['⭐', '🌙', '⭐', '?'], answer: '🌙', choices: ['🌙', '☀️', '⭐'], hint: 'Star, Moon, Star... what comes next?' },
  { seq: ['🐶', '🐶', '🐱', '🐶', '🐶', '?'], answer: '🐱', choices: ['🐱', '🐶', '🐸'], hint: 'Dog, Dog, Cat, Dog, Dog... what comes next?' },
  { seq: ['🚗', '🚌', '🚗', '?'], answer: '🚌', choices: ['🚌', '🚗', '🚀'], hint: 'Car, Bus, Car... what comes next?' },
  { seq: ['1️⃣', '2️⃣', '3️⃣', '?'], answer: '4️⃣', choices: ['4️⃣', '1️⃣', '5️⃣'], hint: 'One, Two, Three... what number comes next?' },
  { seq: ['🔴', '🔵', '🔴', '?'], answer: '🔵', choices: ['🔵', '🔴', '🟢'], hint: 'Red, Blue, Red... what color comes next?' },
  { seq: ['🌸', '🦋', '🌸', '?'], answer: '🦋', choices: ['🦋', '🌸', '🐝'], hint: 'Flower, Butterfly, Flower... what comes next?' },
  { seq: ['3️⃣', '4️⃣', '5️⃣', '?'], answer: '6️⃣', choices: ['6️⃣', '2️⃣', '3️⃣'], hint: 'Three, Four, Five... what number comes next?' }
];

export function renderMathPuzzles(container, { addStars, launchConfetti }) {
  let idx = 0;
  let solved = false;

  function render() {
    const p = PUZZLES[idx % PUZZLES.length];
    const shuffledChoices = [...p.choices].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🧩 Complete the Pattern Puzzle!</div>
        <button id="puzzle-hear" class="btn-kid sunny">🔊 Hear Hint</button>
      </div>

      <div class="train-track-wrap">
        <div class="train-row" style="gap: 10px;">
          ${p.seq
            .map((item) => {
              const isBlank = item === '?' && !solved;
              return `
                <div class="train-car ${isBlank ? 'missing' : ''}" style="background: #F8FAFC; color: var(--text-dark); border: 4px solid ${isBlank ? 'var(--purple)' : '#E2E8F0'}; font-size: 2.6rem;">
                  ${item === '?' && solved ? p.answer : item}
                </div>
              `;
            })
            .join('')}
        </div>

        <p style="font-family:var(--font-display); font-size:1.25rem; color:var(--text-muted); margin-bottom:18px;">
          ${solved ? '🎉 You solved the puzzle!' : p.hint}
        </p>

        <div class="train-choices">
          ${shuffledChoices
            .map(
              (c) => `
            <button class="choice-pill" data-val="${c}" style="font-size:2.6rem; min-width:100px;">
              ${c}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#puzzle-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(p.hint);
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        if (btn.dataset.val === p.answer) {
          solved = true;
          sound.playFanfare();
          sound.speak('Awesome! You solved the pattern!');
          addStars(2);
          launchConfetti();
          render();
          setTimeout(() => {
            idx++;
            solved = false;
            sound.speak(PUZZLES[idx % PUZZLES.length].hint);
            render();
          }, 1500);
        } else {
          sound.playBoing();
          sound.speak('Not quite! Try another piece!');
        }
      });
    });
  }

  sound.speak(PUZZLES[0].hint);
  render();
}
