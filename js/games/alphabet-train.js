import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderAlphabetTrain(container, { addStars, launchConfetti }) {
  let startIdx = 0;
  let missingOffset = 2;
  let choices = [];
  let solved = false;

  function setupRound() {
    startIdx = Math.floor(Math.random() * (ALPHABET_DATA.length - 4));
    missingOffset = 1 + Math.floor(Math.random() * 2); // 1 or 2
    const answer = ALPHABET_DATA[startIdx + missingOffset];
    const distractors = ALPHABET_DATA.filter((d) => d.letter !== answer.letter)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    choices = [answer, ...distractors].sort(() => Math.random() - 0.5);
    solved = false;

    const seqNames = [0, 1, 2, 3].map((i) => (i === missingOffset ? 'blank' : ALPHABET_DATA[startIdx + i].letter));
    sound.speak(`Choo choo! Which letter goes in the empty train car? ${seqNames.join(', ')}`);
  }

  function render() {
    const cars = [0, 1, 2, 3].map((i) => ALPHABET_DATA[startIdx + i]);
    const answer = cars[missingOffset];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🚂 Complete the Alphabet Train!</div>
        <button id="train-hear" class="btn-kid sunny">🔊 Hear Sequence</button>
      </div>

      <div class="train-track-wrap">
        <div class="train-row">
          <div class="train-engine" aria-hidden="true">🚂</div>
          ${cars
            .map((car, i) => {
              const isMissing = i === missingOffset && !solved;
              return `
                <div class="train-car ${isMissing ? 'missing' : ''}" style="background:${car.color};">
                  ${isMissing ? '?' : `${car.letter}${car.lower}`}
                </div>
              `;
            })
            .join('')}
        </div>

        <p style="font-family:var(--font-display); font-size:1.3rem; color:var(--text-muted); margin-bottom:16px;">
          ${solved ? `🎉 Choo choo! ${answer.letter} completes the train!` : 'Tap the missing letter:'}
        </p>

        <div class="train-choices">
          ${choices
            .map(
              (c) => `
            <button class="choice-pill" data-letter="${c.letter}">
              ${c.letter}${c.lower}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#train-hear').addEventListener('click', () => {
      const seqNames = cars.map((c, i) => (i === missingOffset && !solved ? 'blank' : c.letter));
      sound.playPop();
      sound.speak(seqNames.join(', '));
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const picked = btn.dataset.letter;
        if (picked === answer.letter) {
          solved = true;
          sound.playTrainWhistle();
          addStars(2);
          launchConfetti();
          render();
          sound.speak(`Choo choo! ${cars.map((c) => c.letter).join(', ')}!`);
          setTimeout(() => {
            setupRound();
            render();
          }, 1800);
        } else {
          sound.playBoing();
          sound.speak(`That is ${picked}. Try another letter!`);
        }
      });
    });
  }

  setupRound();
  render();
}
