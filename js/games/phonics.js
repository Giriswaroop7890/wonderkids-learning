import { ALPHABET_DATA } from '../data.js';
import { sound } from '../audio.js';

export function renderPhonics(container, { addStars, launchConfetti }) {
  let selected = ALPHABET_DATA[0];
  let mode = 'learn'; // 'learn' | 'quiz'
  let quizTarget = null;
  let quizChoices = [];

  function pickQuizRound() {
    const shuffled = [...ALPHABET_DATA].sort(() => Math.random() - 0.5);
    quizChoices = shuffled.slice(0, 4);
    quizTarget = quizChoices[Math.floor(Math.random() * 4)];
    sound.speak(`Which letter says ${quizTarget.phonic.split('"')[1] || quizTarget.letter}? ${quizTarget.phonicSpeak}`);
  }

  function render() {
    if (mode === 'quiz' && !quizTarget) {
      pickQuizRound();
    }

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🗣️ Phonics Lab</div>
        <div class="case-toggle" role="group" aria-label="Phonics mode">
          <button data-mode="learn" class="${mode === 'learn' ? 'active' : ''}">🎵 Soundboard</button>
          <button data-mode="quiz" class="${mode === 'quiz' ? 'active' : ''}">🎯 Sound Quiz</button>
        </div>
      </div>
      ${mode === 'learn' ? renderLearnMode() : renderQuizMode()}
    `;

    container.querySelectorAll('.case-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        quizTarget = null;
        sound.playPop();
        render();
      });
    });

    if (mode === 'learn') {
      container.querySelector('#phonics-hear-btn').addEventListener('click', () => {
        sound.playChime();
        sound.speak(selected.phonicSpeak);
      });

      container.querySelectorAll('.az-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          selected = ALPHABET_DATA[Number(tile.dataset.idx)];
          sound.playPop();
          sound.speak(selected.phonicSpeak);
          addStars(1);
          render();
        });
      });
    } else {
      container.querySelector('#quiz-repeat-btn').addEventListener('click', () => {
        sound.playPop();
        sound.speak(quizTarget.phonicSpeak);
      });

      container.querySelectorAll('.safari-card').forEach((card) => {
        card.addEventListener('click', () => {
          const letter = card.dataset.letter;
          if (letter === quizTarget.letter) {
            sound.playFanfare();
            sound.speak(`Yay! ${quizTarget.letter} says ${quizTarget.phonic.split('"')[1]}!`);
            addStars(2);
            launchConfetti();
            setTimeout(() => {
              pickQuizRound();
              render();
            }, 1300);
          } else {
            sound.playBoing();
            sound.speak(`Oops, try again! Listen for ${quizTarget.phonic.split('"')[1]}.`);
          }
        });
      });
    }
  }

  function renderLearnMode() {
    return `
      <div class="phonics-stage">
        <div class="phonics-spotlight">
          <div class="big-letter-badge" style="background: ${selected.color};">
            ${selected.letter}${selected.lower}
          </div>
          <div>
            <div style="font-size: 4.4rem; animation: bob 2.6s ease-in-out infinite;">${selected.items[0].emoji}</div>
            <div class="phonics-sound-pill">${selected.letter} says ${selected.phonic}</div>
            <p style="font-size: 1.2rem; font-weight: 800; color: var(--text-muted); margin-bottom: 12px;">
              as in <span style="color: var(--coral);">${selected.items[0].word}</span>
            </p>
            <button id="phonics-hear-btn" class="btn-kid sunny">🔊 Hear Sound Again</button>
          </div>
        </div>
        <div class="az-grid">
          ${ALPHABET_DATA.map(
            (entry, idx) => `
            <button class="az-tile" data-idx="${idx}" style="background: ${entry.color}; ${entry.letter === selected.letter ? 'outline: 5px solid #FFD93D; transform: scale(1.04);' : ''}">
              <span class="az-letters">${entry.letter}${entry.lower}</span>
              <span style="font-size: 0.9rem; font-weight: 800; opacity: 0.95;">${entry.phonic.split(' ')[1]}</span>
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;
  }

  function renderQuizMode() {
    return `
      <div class="phonics-spotlight" style="flex-direction: column;">
        <h3 style="font-family: var(--font-display); font-size: 1.8rem;">
          Which letter makes the sound <span style="color: var(--purple);">${quizTarget.phonic}</span>?
        </h3>
        <button id="quiz-repeat-btn" class="btn-kid sunny">🔊 Hear Hint</button>
        <div class="safari-grid" style="width: 100%;">
          ${quizChoices
            .map(
              (c) => `
            <button class="safari-card" data-letter="${c.letter}" style="background: ${c.color}; color: #FFF;">
              <span style="font-family: var(--font-display); font-size: 3.8rem; font-weight: 700;">${c.letter}${c.lower}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  sound.speak(selected.phonicSpeak);
  render();
}
