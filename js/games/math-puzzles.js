import { sound } from '../audio.js';

const THEMES = [
  ['🍎', 'Apple', '🍌', 'Banana', '🍇'],
  ['⭐', 'Star', '🌙', 'Moon', '☀️'],
  ['🐶', 'Dog', '🐱', 'Cat', '🐸'],
  ['🚗', 'Car', '🚌', 'Bus', '🚀'],
  ['🔴', 'Red', '🔵', 'Blue', '🟢'],
  ['🌸', 'Flower', '🦋', 'Butterfly', '🐝'],
  ['🦁', 'Lion', '🐯', 'Tiger', '🐻'],
  ['🍓', 'Strawberry', '🍉', 'Watermelon', '🍊'],
  ['🚂', 'Train', '✈️', 'Airplane', '⛵'],
  ['🐸', 'Frog', '🐢', 'Turtle', '🐠'],
  ['🧁', 'Cupcake', '🍩', 'Donut', '🍪'],
  ['⚽', 'Soccer ball', '🏀', 'Basketball', '🎾'],
  ['🌞', 'Sun', '☁️', 'Cloud', '🌈'],
  ['🦕', 'Dino', '🦖', 'T-Rex', '🐊'],
  ['🎈', 'Balloon', '🎁', 'Gift', '🎉'],
  ['🦉', 'Owl', '🐧', 'Penguin', '🦆'],
  ['🥕', 'Carrot', '🌽', 'Corn', '🥦'],
  ['🦊', 'Fox', '🐰', 'Rabbit', '🐼']
];

const NUM_EMOJIS = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

function buildPuzzles() {
  const list = [];

  // 18 themes * 4 pattern types = 72 visual pattern puzzles
  THEMES.forEach(([a, aName, b, bName, c]) => {
    // ABAB -> ? (B)
    list.push({
      seq: [a, b, a, '?'],
      answer: b,
      choices: [b, a, c],
      hint: `${aName}, ${bName}, ${aName}... what comes next?`
    });
    // AABAAB -> ? (B)
    list.push({
      seq: [a, a, b, a, a, '?'],
      answer: b,
      choices: [b, a, c],
      hint: `${aName}, ${aName}, ${bName}, ${aName}, ${aName}... what comes next?`
    });
    // ABBAB -> ? (B)
    list.push({
      seq: [a, b, b, a, b, '?'],
      answer: b,
      choices: [b, a, c],
      hint: `${aName}, ${bName}, ${bName}, ${aName}, ${bName}... what comes next?`
    });
    // ABCABC -> ? (C)
    list.push({
      seq: [a, b, c, a, b, '?'],
      answer: c,
      choices: [c, a, b],
      hint: `Look at the 3-item pattern! What comes next?`
    });
  });

  // 36 number & mixed sequence puzzles (total 108 puzzles)
  for (let start = 0; start <= 6; start++) {
    for (let rep = 0; rep < 5; rep++) {
      const answerNum = start + 3;
      const d1 = answerNum > 0 ? answerNum - 1 : 2;
      const d2 = answerNum < 10 ? answerNum + 1 : 0;
      list.push({
        seq: [NUM_EMOJIS[start], NUM_EMOJIS[start + 1], NUM_EMOJIS[start + 2], '?'],
        answer: NUM_EMOJIS[answerNum],
        choices: [NUM_EMOJIS[answerNum], NUM_EMOJIS[d1], NUM_EMOJIS[d2]],
        hint: `${start}, ${start + 1}, ${start + 2}... what number comes next?`
      });
    }
  }
  list.push({
    seq: ['🔺', '🟦', '🔺', '?'],
    answer: '🟦',
    choices: ['🟦', '🔺', '🟡'],
    hint: 'Triangle, Square, Triangle... what comes next?'
  });

  // Shuffle deterministically-ish on load so kids get fresh variety
  return list.sort(() => Math.random() - 0.5);
}

export function renderMathPuzzles(container, { addStars, launchConfetti }) {
  const PUZZLES = buildPuzzles();
  let idx = 0;
  let solved = false;

  function render() {
    const p = PUZZLES[idx % PUZZLES.length];
    const shuffledChoices = [...p.choices].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🧩 Pattern Puzzle <span style="font-size:0.85em; color:var(--purple);">(${(idx % PUZZLES.length) + 1} / ${PUZZLES.length})</span></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="puzzle-hear" class="btn-kid sunny">🔊 Hear Hint</button>
          <button id="puzzle-next" class="btn-kid teal">⏭️ Next</button>
        </div>
      </div>

      <div class="train-track-wrap">
        <div class="train-row" style="gap: 10px;">
          ${p.seq
            .map((item) => {
              const isBlank = item === '?' && !solved;
              return `
                <div class="train-car ${isBlank ? 'missing' : ''}" style="background: #F8FAFC; color: var(--text-dark); border: 4px solid ${isBlank ? 'var(--purple)' : '#E2E8F0'}; font-size: 2.5rem;">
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

    container.querySelector('#puzzle-next').addEventListener('click', () => {
      sound.playPop();
      idx++;
      solved = false;
      sound.speak(PUZZLES[idx % PUZZLES.length].hint);
      render();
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
          }, 1450);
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
