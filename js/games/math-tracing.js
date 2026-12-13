import { NUMBER_DATA, NUMBER_STROKES } from '../math-data.js';
import { sound } from '../audio.js';

export function renderMathTracing(container, { addStars, launchConfetti }) {
  const digits = NUMBER_DATA.slice(0, 10); // 0-9
  let currentIdx = 1; // Start on 1
  let demoAnimId = null;

  function stopDemo() {
    if (demoAnimId) {
      cancelAnimationFrame(demoAnimId);
      demoAnimId = null;
    }
  }

  function render() {
    stopDemo();
    const entry = digits[currentIdx];

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">✏️ Trace the Number <strong style="color:${entry.color}; font-size:1.5em;">${entry.num}</strong> (${entry.word})</div>
        <div style="font-size:1.8rem;">${entry.emoji}</div>
      </div>

      <div class="tracing-layout">
        <div class="tracing-letter-picker">
          ${digits
            .map(
              (item, idx) => `
            <button class="pick-btn ${idx === currentIdx ? 'active' : ''}" data-idx="${idx}">
              ${item.num}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="tracing-board-wrap">
          <canvas id="math-trace-canvas" class="tracing-canvas" width="420" height="420"></canvas>
          <div class="tracing-actions">
            <button id="btn-math-demo" class="btn-kid sunny">🪄 Watch Magic Pencil</button>
            <button id="btn-math-clear" class="btn-kid coral">🧽 Clear</button>
            <button id="btn-math-done" class="btn-kid mint">⭐ Great Job!</button>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#math-trace-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let lastPt = null;
    let pointsCount = 0;

    function drawGuide() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      [0.2, 0.5, 0.8].forEach((yRatio) => {
        ctx.beginPath();
        ctx.moveTo(20, canvas.height * yRatio);
        ctx.lineTo(canvas.width - 20, canvas.height * yRatio);
        ctx.stroke();
      });
      ctx.restore();

      ctx.save();
      ctx.font = '700 300px Fredoka, Arial Rounded MT Bold, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.20)';
      ctx.fillText(String(entry.num), canvas.width / 2, canvas.height / 2 + 12);

      ctx.strokeStyle = 'rgba(56, 182, 255, 0.50)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.strokeText(String(entry.num), canvas.width / 2, canvas.height / 2 + 12);
      ctx.restore();

      const strokes = NUMBER_STROKES[entry.num];
      if (strokes) {
        strokes.forEach((stroke, i) => {
          const [sx, sy] = stroke[0];
          const x = sx * canvas.width;
          const y = sy * canvas.height;
          ctx.save();
          ctx.fillStyle = '#FF6B6B';
          ctx.beginPath();
          ctx.arc(x, y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 15px Fredoka, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(i + 1), x, y + 1);
          ctx.restore();
        });
      }
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((cx - rect.left) / rect.width) * canvas.width,
        y: ((cy - rect.top) / rect.height) * canvas.height
      };
    }

    function startDraw(e) {
      e.preventDefault();
      stopDemo();
      drawing = true;
      lastPt = getPos(e);
    }

    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const pt = getPos(e);
      ctx.save();
      ctx.strokeStyle = entry.color;
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
      lastPt = pt;
      pointsCount++;
    }

    function endDraw() {
      if (drawing && pointsCount > 8) sound.playPop();
      drawing = false;
      lastPt = null;
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    canvas.addEventListener('touchend', endDraw);

    drawGuide();

    container.querySelector('#btn-math-demo').addEventListener('click', () => {
      stopDemo();
      drawGuide();
      const strokes = NUMBER_STROKES[entry.num];
      if (!strokes) return;
      sound.speak(`Watch how to write ${entry.word}!`);

      let sIdx = 0;
      let segIdx = 0;
      let t = 0;

      function step() {
        if (sIdx >= strokes.length) {
          sound.playChime();
          return;
        }
        const stroke = strokes[sIdx];
        const p1 = stroke[segIdx];
        const p2 = stroke[segIdx + 1];
        if (!p2) {
          sIdx++;
          segIdx = 0;
          t = 0;
          demoAnimId = requestAnimationFrame(step);
          return;
        }
        const x1 = p1[0] * canvas.width;
        const y1 = p1[1] * canvas.height;
        const x2 = p2[0] * canvas.width;
        const y2 = p2[1] * canvas.height;

        const curX = x1 + (x2 - x1) * t;
        const curY = y1 + (y2 - y1) * t;
        const nextT = Math.min(1, t + 0.045);
        const nxtX = x1 + (x2 - x1) * nextT;
        const nxtY = y1 + (y2 - y1) * nextT;

        ctx.save();
        ctx.strokeStyle = '#FFD93D';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(curX, curY);
        ctx.lineTo(nxtX, nxtY);
        ctx.stroke();
        ctx.restore();

        t = nextT;
        if (t >= 1) {
          segIdx++;
          t = 0;
        }
        demoAnimId = requestAnimationFrame(step);
      }

      demoAnimId = requestAnimationFrame(step);
    });

    container.querySelector('#btn-math-clear').addEventListener('click', () => {
      stopDemo();
      pointsCount = 0;
      sound.playPop();
      drawGuide();
    });

    container.querySelector('#btn-math-done').addEventListener('click', () => {
      sound.playFanfare();
      sound.speak(`Awesome! That is number ${entry.word}!`);
      addStars(2);
      launchConfetti();
    });

    container.querySelectorAll('.pick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentIdx = Number(btn.dataset.idx);
        const next = digits[currentIdx];
        sound.playPop();
        sound.speak(`Trace number ${next.word}!`);
        render();
      });
    });
  }

  sound.speak(`Let's trace number ${digits[currentIdx].word}!`);
  render();
  return () => stopDemo();
}
