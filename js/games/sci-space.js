import { PLANETS_DATA, ROCKETS_DATA } from '../science-data.js';
import { sound } from '../audio.js';

// 1. Solar System Explorer + Interactive 3D Solar System View
export function renderSpaceSolar(container, { addStars }) {
  let viewMode = 'cards'; // 'cards' | '3d'
  let selected = PLANETS_DATA[3]; // Earth
  let animId = null;

  function stop3D() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function render() {
    stop3D();
    if (viewMode === '3d') {
      render3DView();
    } else {
      renderCardsView();
    }
  }

  function renderCardsView() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🪐 Tap any planet to explore Space!</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="btn-open-3d" class="btn-kid" style="background:#4F46E5; box-shadow:0 5px 0 #3730A3;">🌌 Open 3D Solar System</button>
          <button id="solar-hear" class="btn-kid sunny">🔊 Hear Fact</button>
        </div>
      </div>

      <div style="background: linear-gradient(135deg, #0F172A, #1E1B4B); color:#FFF; border-radius:28px; padding:24px; text-align:center; margin-bottom:18px; box-shadow:var(--shadow-soft);">
        <div style="font-size: 5rem; animation: bob 2.6s ease-in-out infinite;">${selected.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:2rem; color:${selected.color}; margin:6px 0;">${selected.name}</h3>
        <p style="font-size:1.1rem; font-weight:700; margin-bottom:10px;">${selected.speak}</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; text-align:left; margin-top:14px;">
          <div style="background:rgba(255,255,255,0.1); padding:12px; border-radius:16px;">
            <strong style="color:#FFD93D;">🧱 Made of:</strong><br/>${selected.madeOf}
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:12px; border-radius:16px;">
            <strong style="color:#4ECDC4;">✨ How it formed:</strong><br/>${selected.howMade}
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:12px; border-radius:16px;">
            <strong style="color:#FF7EB6;">💡 Fun Fact:</strong><br/>${selected.funFact}
          </div>
        </div>
      </div>

      <div class="safari-grid">
        ${PLANETS_DATA.map(
          (p, idx) => `
          <button class="safari-card" data-idx="${idx}" style="background:#1E293B; color:#FFF; border-color:${p.name === selected.name ? '#FFD93D' : '#334155'};">
            <div style="font-size:3.2rem; animation: bob 2.8s ease-in-out infinite; animation-delay:${idx * 0.15}s">${p.emoji}</div>
            <div style="font-family:var(--font-display); font-size:1.25rem; margin-top:6px;">${p.name}</div>
          </button>
        `
        ).join('')}
      </div>
    `;

    container.querySelector('#btn-open-3d').addEventListener('click', () => {
      sound.playChime();
      viewMode = '3d';
      render();
    });

    container.querySelector('#solar-hear').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`${selected.speak} It is made of ${selected.madeOf}`);
    });

    container.querySelectorAll('.safari-card').forEach((card) => {
      card.addEventListener('click', () => {
        selected = PLANETS_DATA[Number(card.dataset.idx)];
        sound.playChime();
        sound.speak(selected.speak);
        addStars(1);
        render();
      });
    });
  }

  function render3DView() {
    let zoom = 1.0;
    let tilt = 0.55; // 3D pitch angle
    let yaw = 0;
    let time = 0;
    let infoTarget = selected; // planet or { name: 'Stars', ... }
    let screenBodies = [];

    const stars3D = Array.from({ length: 75 }, () => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 600,
      z: (Math.random() - 0.5) * 600,
      r: 1.2 + Math.random() * 2.2
    }));

    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🌌 3D Solar System (Drag to Rotate, Click Planets or Stars!)</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="z-in" class="btn-kid sunny">🔍+ Zoom In</button>
          <button id="z-out" class="btn-kid teal">🔍- Zoom Out</button>
          <button id="z-back" class="btn-kid coral">⬅️ Cards View</button>
        </div>
      </div>

      <div style="position:relative; border-radius:28px; overflow:hidden; box-shadow:var(--shadow-soft); border:4px solid #334155; background:#050816;">
        <canvas id="solar-3d-canvas" width="900" height="440" style="width:100%; height:auto; display:block; cursor:grab; touch-action:none;"></canvas>
      </div>

      <div id="solar-3d-info" style="margin-top:16px; background:#0F172A; color:#FFF; border-radius:24px; padding:20px; box-shadow:var(--shadow-soft);"></div>
    `;

    const canvas = container.querySelector('#solar-3d-canvas');
    const ctx = canvas.getContext('2d');
    const infoBox = container.querySelector('#solar-3d-info');

    function updateInfoBox() {
      infoBox.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:3rem;">${infoTarget.emoji}</span>
            <div>
              <h3 style="font-family:var(--font-display); font-size:1.7rem; color:${infoTarget.color};">${infoTarget.name}</h3>
              <p style="font-weight:700; opacity:0.9;">${infoTarget.speak}</p>
            </div>
          </div>
          <button id="info-hear" class="btn-kid sunny">🔊 Hear All</button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-top:12px;">
          <div style="background:rgba(255,255,255,0.08); padding:10px 14px; border-radius:14px;">
            <strong style="color:#FFD93D;">🧱 What it is made of:</strong> ${infoTarget.madeOf}
          </div>
          <div style="background:rgba(255,255,255,0.08); padding:10px 14px; border-radius:14px;">
            <strong style="color:#4ECDC4;">✨ How it was made:</strong> ${infoTarget.howMade}
          </div>
          <div style="background:rgba(255,255,255,0.08); padding:10px 14px; border-radius:14px;">
            <strong style="color:#FF7EB6;">💡 Interesting Fact:</strong> ${infoTarget.funFact}
          </div>
        </div>
      `;
      infoBox.querySelector('#info-hear').addEventListener('click', () => {
        sound.playPop();
        sound.speak(`${infoTarget.name}! ${infoTarget.madeOf} ${infoTarget.howMade} ${infoTarget.funFact}`);
      });
    }

    function project(x, y, z) {
      // Rotate around Y (yaw) and X (tilt)
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 560 * zoom;
      const dist = fov / Math.max(120, 560 + z2);
      return {
        sx: canvas.width / 2 + x1 * dist,
        sy: canvas.height / 2 + y2 * dist,
        scale: dist,
        depth: z2
      };
    }

    function drawFrame() {
      time += 0.6;
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 3D Stars
      stars3D.forEach((st, idx) => {
        const p = project(st.x, st.y, st.z);
        const alpha = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.04 + idx));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, st.r * Math.min(1.8, p.scale), 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Orbit Rings
      PLANETS_DATA.forEach((pl) => {
        if (pl.orbit === 0) return;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const ang = (a / 64) * Math.PI * 2;
          const pt = project(Math.cos(ang) * pl.orbit, 0, Math.sin(ang) * pl.orbit);
          if (a === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      });

      // Compute 3D planet positions and depth-sort
      const projected = PLANETS_DATA.map((pl, i) => {
        const ang = time * pl.speed + i * 0.9;
        const wx = Math.cos(ang) * pl.orbit;
        const wz = Math.sin(ang) * pl.orbit;
        const pt = project(wx, 0, wz);
        return { pl, pt };
      }).sort((a, b) => b.pt.depth - a.pt.depth);

      screenBodies = [];
      projected.forEach(({ pl, pt }) => {
        const r = Math.max(4, pl.radius * pt.scale);
        screenBodies.push({ pl, sx: pt.sx, sy: pt.sy, r: Math.max(16, r + 6) });

        // Sun glow
        if (pl.orbit === 0) {
          const grad = ctx.createRadialGradient(pt.sx, pt.sy, r * 0.2, pt.sx, pt.sy, r * 2.2);
          grad.addColorStop(0, '#FEF08A');
          grad.addColorStop(0.5, '#F59E0B');
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Planet sphere with 3D shading
        const sGrad = ctx.createRadialGradient(pt.sx - r * 0.3, pt.sy - r * 0.3, r * 0.15, pt.sx, pt.sy, r);
        sGrad.addColorStop(0, '#FFFFFF');
        sGrad.addColorStop(0.35, pl.color);
        sGrad.addColorStop(1, '#0F172A');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (pl.hasRings) {
          ctx.save();
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
          ctx.lineWidth = Math.max(2, r * 0.22);
          ctx.beginPath();
          ctx.ellipse(pt.sx, pt.sy, r * 1.8, r * 0.55, -0.25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        if (infoTarget.name === pl.name) {
          ctx.strokeStyle = '#FFD93D';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r + 5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '700 13px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pl.name, pt.sx, pt.sy + r + 15);
      });

      animId = requestAnimationFrame(drawFrame);
    }

    // Drag to rotate & click to inspect
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      yaw += dx * 0.008;
      tilt = Math.max(0.1, Math.min(1.4, tilt + dy * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      dragging = false;
    });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom = Math.max(0.55, Math.min(2.4, zoom + (e.deltaY < 0 ? 0.12 : -0.12)));
    }, { passive: false });

    canvas.addEventListener('click', (e) => {
      if (moved) return;
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;

      const hit = screenBodies.find((b) => Math.hypot(cx - b.sx, cy - b.sy) <= b.r);
      if (hit) {
        infoTarget = hit.pl;
        sound.playChime();
        sound.speak(`${infoTarget.name}! ${infoTarget.madeOf}`);
        addStars(1);
        updateInfoBox();
      } else {
        // Clicked background stars!
        infoTarget = {
          name: 'Distant Stars',
          emoji: '✨',
          color: '#FDE047',
          speak: 'Twinkling stars are giant suns far, far away in space!',
          madeOf: 'Super hot glowing hydrogen and helium gas.',
          howMade: 'Born inside giant clouds of space dust and gas called Nebulae!',
          funFact: 'There are billions of stars in our Milky Way galaxy!'
        };
        sound.playPop();
        sound.speak(infoTarget.speak);
        updateInfoBox();
      }
    });

    container.querySelector('#z-in').addEventListener('click', () => {
      zoom = Math.min(2.4, zoom + 0.25);
      sound.playPop();
    });
    container.querySelector('#z-out').addEventListener('click', () => {
      zoom = Math.max(0.55, zoom - 0.25);
      sound.playPop();
    });
    container.querySelector('#z-back').addEventListener('click', () => {
      sound.playPop();
      viewMode = 'cards';
      render();
    });

    updateInfoBox();
    drawFrame();
  }

  sound.speak('Explore the Solar System or open the 3D Solar System!');
  render();
  return () => stop3D();
}

// 2. Rocket Lab (Types, Stage-by-Stage Launch GIF, Moon/Mars Trajectory, Fuels)
export function renderSpaceRocket(container, { addStars, launchConfetti }) {
  let tab = 'types'; // 'types' | 'stages' | 'mission' | 'fuel'
  let selectedRocket = ROCKETS_DATA[0];
  let launchStage = 0; // 0..3
  let missionDest = 'moon'; // 'moon' | 'mars'
  let missionLaunched = false;

  const STAGES_INFO = [
    { title: '1. Ignition & Liftoff!', desc: 'Huge Stage 1 engines roar to push the rocket off Earth!', speak: 'Stage one ignition! Liftoff!' },
    { title: '2. Stage 1 Booster Drops!', desc: 'When Stage 1 runs out of fuel, it separates and drops away to make the rocket lighter!', speak: 'Stage one separates and drops away!' },
    { title: '3. Stage 2 Engine Burn!', desc: 'Stage 2 ignites high in space and speeds toward orbit!', speak: 'Stage two engine ignites in space!' },
    { title: '4. Payload Deployed!', desc: 'The nose fairing opens and releases the satellite or astronaut capsule!', speak: 'Payload deployed into orbit! Hooray!' }
  ];

  function render() {
    container.innerHTML = `
      <div class="game-toolbar">
        <div class="game-prompt">🚀 Rocket Lab</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-kid ${tab === 'types' ? '' : 'sunny'}" data-tab="types">🚀 Rocket Types</button>
          <button class="btn-kid ${tab === 'stages' ? '' : 'coral'}" data-tab="stages">🔥 Stage-by-Stage</button>
          <button class="btn-kid ${tab === 'mission' ? '' : 'teal'}" data-tab="mission">🌍→🌙 Moon & Mars</button>
          <button class="btn-kid ${tab === 'fuel' ? '' : 'mint'}" data-tab="fuel">⛽ Rocket Fuels</button>
        </div>
      </div>
      <div id="rocket-tab-body"></div>
    `;

    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.tab;
        sound.playPop();
        render();
      });
    });

    const body = container.querySelector('#rocket-tab-body');
    if (tab === 'types') renderTypes(body);
    if (tab === 'stages') renderStages(body);
    if (tab === 'mission') renderMission(body);
    if (tab === 'fuel') renderFuel(body);
  }

  function renderTypes(body) {
    body.innerHTML = `
      <div style="background:linear-gradient(135deg,#0F172A,#312E81); color:#FFF; border-radius:26px; padding:22px; text-align:center; margin-bottom:18px;">
        <div style="font-size:4.5rem; animation:bob 2.2s ease-in-out infinite;">${selectedRocket.emoji}</div>
        <h3 style="font-family:var(--font-display); font-size:1.9rem; color:#FFD93D;">${selectedRocket.name} — ${selectedRocket.role}</h3>
        <p style="font-weight:700; margin:6px 0;">📏 Height: ${selectedRocket.height}</p>
        <p style="font-weight:700; color:#7DD3FC;">⛽ Fuel: ${selectedRocket.fuel}</p>
      </div>
      <div class="safari-grid">
        ${ROCKETS_DATA.map(
          (r, i) => `
          <button class="safari-card" data-r="${i}" style="border-color:${r.name === selectedRocket.name ? 'var(--purple)' : '#FFF'};">
            <div style="font-size:3.2rem;">${r.emoji}</div>
            <div style="font-family:var(--font-display); font-size:1.3rem;">${r.name}</div>
            <div style="font-size:0.9rem; color:var(--text-muted); font-weight:700;">${r.role}</div>
          </button>
        `
        ).join('')}
      </div>
    `;
    body.querySelectorAll('[data-r]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRocket = ROCKETS_DATA[Number(btn.dataset.r)];
        sound.playChime();
        sound.speak(selectedRocket.speak);
        addStars(1);
        render();
      });
    });
  }

  function renderStages(body) {
    const st = STAGES_INFO[launchStage];
    body.innerHTML = `
      <div class="train-track-wrap" style="background:linear-gradient(180deg, #050816 0%, #1E1B4B 100%); color:#FFF;">
        <h3 style="font-family:var(--font-display); font-size:1.6rem; color:#FFD93D;">${st.title}</h3>
        <p style="font-weight:700; margin:6px 0 16px; opacity:0.92;">${st.desc}</p>

        <svg viewBox="0 0 320 200" style="width:100%; max-width:360px; height:auto; background:rgba(255,255,255,0.05); border-radius:20px;">
          <!-- Stage 1 Booster -->
          <g style="transition: transform 0.8s ease, opacity 0.8s ease; transform: ${launchStage >= 1 ? 'translate(-45px, 65px) rotate(-22deg)' : 'translate(0,0)'}; opacity:${launchStage >= 2 ? 0.25 : 1};">
            <rect x="142" y="112" width="36" height="58" rx="4" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
            <polygon points="142,170 132,184 142,176" fill="#EF4444"/>
            <polygon points="178,170 188,184 178,176" fill="#EF4444"/>
            ${launchStage === 0 ? '<polygon points="148,170 160,198 172,170" fill="#F59E0B"/>' : ''}
          </g>
          <!-- Stage 2 Upper -->
          <g style="transition: transform 0.8s ease; transform: ${launchStage >= 2 ? 'translateY(-18px)' : 'translateY(0)'};">
            <rect x="145" y="70" width="30" height="42" rx="4" fill="#3B82F6" stroke="#FFF" stroke-width="2"/>
            ${launchStage === 2 ? '<polygon points="150,112 160,138 170,112" fill="#38BDF8"/>' : ''}
            <!-- Fairing / Payload -->
            <polygon points="145,70 160,36 175,70" fill="${launchStage === 3 ? 'rgba(255,255,255,0.2)' : '#FFD93D'}" stroke="#FFF" stroke-width="2"/>
            ${launchStage === 3 ? '<circle cx="160" cy="24" r="12" fill="#22C55E"/><text x="160" y="29" text-anchor="middle" font-size="14">🛰️</text>' : ''}
          </g>
        </svg>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button id="stage-next" class="btn-kid coral">${launchStage < 3 ? '➡️ Next Stage' : '🔄 Replay Launch'}</button>
        </div>
      </div>
    `;
    body.querySelector('#stage-next').addEventListener('click', () => {
      launchStage = (launchStage + 1) % 4;
      sound.playChime();
      sound.speak(STAGES_INFO[launchStage].speak);
      if (launchStage === 3) {
        addStars(2);
        launchConfetti();
      }
      render();
    });
  }

  function renderMission(body) {
    const isMoon = missionDest === 'moon';
    body.innerHTML = `
      <div class="train-track-wrap" style="background:linear-gradient(180deg, #050816 0%, #0F172A 100%); color:#FFF;">
        <div style="display:flex; justify-content:center; gap:10px; margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn-kid ${isMoon ? 'sunny' : 'teal'}" id="m-moon">🌍 → 🌙 Earth to Moon (3 Days)</button>
          <button class="btn-kid ${!isMoon ? 'coral' : 'teal'}" id="m-mars">🌍 → 🔴 Earth to Mars (7 Months)</button>
        </div>

        <svg viewBox="0 0 360 170" style="width:100%; max-width:440px; height:auto;">
          <path d="M54 118 Q180 20 302 68" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6 6"/>
          <circle cx="54" cy="118" r="24" fill="#3B82F6"/>
          <text x="54" y="125" text-anchor="middle" font-size="24">🌍</text>
          <circle cx="302" cy="68" r="${isMoon ? 18 : 22}" fill="${isMoon ? '#CBD5E1' : '#EF4444'}"/>
          <text x="302" y="75" text-anchor="middle" font-size="22">${isMoon ? '🌙' : '🔴'}</text>
          <text x="${missionLaunched ? 286 : 64}" y="${missionLaunched ? 54 : 104}" font-size="26" style="transition: all 1.4s ease;">🚀</text>
        </svg>

        <div style="margin-top:14px;">
          <button id="m-launch" class="btn-kid mint">${missionLaunched ? '🔄 Reset Mission' : `🚀 Launch to ${isMoon ? 'Moon' : 'Mars'}!`}</button>
        </div>
      </div>
    `;
    body.querySelector('#m-moon').addEventListener('click', () => {
      missionDest = 'moon';
      missionLaunched = false;
      sound.playPop();
      render();
    });
    body.querySelector('#m-mars').addEventListener('click', () => {
      missionDest = 'mars';
      missionLaunched = false;
      sound.playPop();
      render();
    });
    body.querySelector('#m-launch').addEventListener('click', () => {
      missionLaunched = !missionLaunched;
      if (missionLaunched) {
        sound.playFanfare();
        sound.speak(isMoon ? 'Flying from Earth to the Moon! It takes three days!' : 'Flying from Earth to Mars! It takes seven months!');
        addStars(2);
        launchConfetti();
      } else {
        sound.playPop();
      }
      render();
    });
  }

  function renderFuel(body) {
    const FUELS = [
      { emoji: '❄️', name: 'Liquid Hydrogen + Oxygen', desc: 'Super cold and super powerful! Burns clean water vapor!', color: '#38BDF8' },
      { emoji: '🛢️', name: 'RP-1 Kerosene + Oxygen', desc: 'Dense rocket fuel used for heavy Stage 1 liftoffs!', color: '#F59E0B' },
      { emoji: '🔥', name: 'Solid Rocket Fuel', desc: 'Packed like a giant firework! Gives huge extra push at launch!', color: '#EF4444' }
    ];
    body.innerHTML = `
      <div class="safari-grid">
        ${FUELS.map(
          (f, i) => `
          <button class="safari-card" data-f="${i}" style="border-color:${f.color};">
            <div style="font-size:3.6rem;">${f.emoji}</div>
            <div style="font-family:var(--font-display); font-size:1.3rem; color:${f.color}; margin:6px 0;">${f.name}</div>
            <div style="font-size:0.95rem; font-weight:700; color:var(--text-muted);">${f.desc}</div>
          </button>
        `
        ).join('')}
      </div>
    `;
    body.querySelectorAll('[data-f]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = FUELS[Number(btn.dataset.f)];
        sound.playPop();
        sound.speak(`${f.name}! ${f.desc}`);
      });
    });
  }

  sound.speak('Welcome to Rocket Lab! Explore rocket types, launch stages, Moon and Mars missions, and rocket fuel!');
  render();
}
