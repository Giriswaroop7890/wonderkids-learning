import { SHAPES_DATA } from '../shapes-scenes.js';
import { sound } from '../audio.js';

export function renderMathShapes(container, { openModal, addStars, launchConfetti }) {
  let mode = 'explore'; // 'explore' | 'quiz'
  let target = null;
  let quizOptions = [];

  function setupQuiz() {
    const shuffled = [...SHAPES_DATA].sort(() => Math.random() - 0.5);
    quizOptions = shuffled.slice(0, 4);
    target = quizOptions[Math.floor(Math.random() * 4)];
    sound.speak(`Find the ${target.name}!`);
  }

  function openShapeWindow(shape) {
    sound.playChime();
    sound.speak(shape.speak);
    addStars(1);

    const html = `
      <div class="modal-letter-hero">
        <div class="big-letter-badge" style="background: #FFFDF7; border: 4px solid ${shape.color}; padding: 14px;">
          <svg viewBox="0 0 120 120" width="90" height="90">
            ${shape.svg}
          </svg>
        </div>
        <div>
          <h2 id="modal-letter-title" style="font-family: var(--font-display); font-size: 2rem; color: var(--text-dark);">
            ${shape.name}
          </h2>
          <p style="font-size: 1.05rem; color: var(--text-muted); font-weight: 700;">
            Where do we see a ${shape.name}? Tap a picture!
          </p>
        </div>
      </div>
      <div class="shape-scenes-grid">
        ${shape.scenes
          .map(
            (sc, i) => `
          <button class="shape-scene-card" data-sc="${i}">
            ${sc.svg}
            <div style="font-family:var(--font-display); font-size:1.25rem; font-weight:700; color:var(--text-dark); margin-top:10px;">
              ${sc.title}
            </div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    const modalBody = openModal(html);
    modalBody.querySelectorAll('.shape-scene-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = shape.scenes[Number(btn.dataset.sc)];
        sound.playPop();
        sound.speak(sc.speak);
      });
    });
  }

  function render() {
    if (mode === 'quiz' && !target) setupQuiz();

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🔷 ${mode === 'explore' ? `Tap any of the ${SHAPES_DATA.length} Shapes!` : `Find the <strong style="color:${target.color};">${target.name}</strong>!`}</div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <div class="case-toggle">
            <button data-mode="explore" class="${mode === 'explore' ? 'active' : ''}">🎨 Explore (${SHAPES_DATA.length})</button>
            <button data-mode="quiz" class="${mode === 'quiz' ? 'active' : ''}">🎯 Find Shape</button>
          </div>
          ${mode === 'quiz' ? '<button id="shape-hear" class="btn-kid sunny">🔊 Hear Shape</button>' : ''}
        </div>
      </div>

      ${mode === 'explore' ? renderExplore() : renderQuiz()}
    `;

    container.querySelectorAll('.case-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        target = null;
        sound.playPop();
        render();
      });
    });

    if (mode === 'explore') {
      container.querySelectorAll('.safari-card').forEach((card) => {
        card.addEventListener('click', () => {
          const shape = SHAPES_DATA[Number(card.dataset.idx)];
          openShapeWindow(shape);
        });
      });
    } else {
      container.querySelector('#shape-hear').addEventListener('click', () => {
        sound.playPop();
        sound.speak(`Tap the ${target.name}!`);
      });

      container.querySelectorAll('.safari-card').forEach((card) => {
        card.addEventListener('click', () => {
          const id = card.dataset.id;
          if (id === target.id) {
            sound.playFanfare();
            sound.speak(`Yay! That is the ${target.name}!`);
            addStars(2);
            launchConfetti();
            setTimeout(() => {
              setupQuiz();
              render();
            }, 1300);
          } else {
            const wrong = SHAPES_DATA.find((s) => s.id === id);
            sound.playBoing();
            sound.speak(`That is a ${wrong.name}. Try to find the ${target.name}!`);
          }
        });
      });
    }
  }

  function renderExplore() {
    return `
      <div class="safari-grid">
        ${SHAPES_DATA.map(
          (s, idx) => `
          <button class="safari-card" data-idx="${idx}">
            <svg viewBox="0 0 120 120" width="90" height="90" style="animation: bob 2.8s ease-in-out infinite; animation-delay:${(idx % 6) * 0.15}s">
              ${s.svg}
            </svg>
            <div style="font-family:var(--font-display); font-size:1.35rem; font-weight:700; color:var(--text-dark); margin-top:8px;">
              ${s.name}
            </div>
            <div style="font-size:0.9rem; font-weight:700; color:var(--text-muted); margin-top:4px;">
              ${s.realWorld}
            </div>
          </button>
        `
        ).join('')}
      </div>
    `;
  }

  function renderQuiz() {
    return `
      <div class="safari-grid">
        ${quizOptions
          .map(
            (s, idx) => `
          <button class="safari-card" data-id="${s.id}">
            <svg viewBox="0 0 120 120" width="110" height="110" style="animation: bob 2.6s ease-in-out infinite; animation-delay:${idx * 0.2}s">
              ${s.svg}
            </svg>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  sound.speak('Tap any shape to see where it is used!');
  render();
}
