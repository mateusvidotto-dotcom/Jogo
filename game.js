(() => {
  'use strict';

  const canvas = document.getElementById('world');
  const ctx = canvas.getContext('2d');
  const welcome = document.getElementById('welcome');
  const missionModal = document.getElementById('mission-modal');
  const endingModal = document.getElementById('ending-modal');
  const goodbyeModal = document.getElementById('goodbye-modal');
  const activityBoard = document.getElementById('activity-board');
  const missionTitle = document.getElementById('mission-title');
  const missionInstruction = document.getElementById('mission-instruction');
  const missionEmblem = document.getElementById('mission-emblem');
  const missionChapter = document.getElementById('mission-chapter');
  const narrationText = document.getElementById('narration-text');
  const missionContinue = document.getElementById('mission-continue');
  const worldHint = document.getElementById('world-hint');
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');
  const soundToggle = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  const WIDTH = 720;
  const HEIGHT = 900;
  const CHAR = new Image();
  CHAR.src = 'assets/characters.svg';
  let imageReady = false;
  CHAR.onload = () => { imageReady = true; };

  const places = {
    jesus: { x: 360, y: 238, markerX: 360, markerY: 145, title: 'O encontro com Jesus' },
    home: { x: 164, y: 665, markerX: 251, markerY: 634, title: 'Um gesto em casa' },
    family: { x: 548, y: 674, markerX: 600, markerY: 542, title: 'Brincar em família' }
  };

  const missions = {
    jesus: {
      chapter: 'UM ENCONTRO ESPECIAL',
      title: 'Jesus ama as crianças!',
      instruction: 'Toque nas flores para fazer um caminho de carinho.',
      emblem: '♡',
      prompt: 'Vamos abrir um caminho bonito até Jesus!',
      count: 3,
      tiles: ['flowerPink', 'flowerYellow', 'flowerLilac'],
      narration: 'Jesus ama as crianças. A Bíblia conta que ele as recebeu com carinho e mostrou que elas são importantes.',
      finish: 'Você fez um caminho de carinho! Jesus ensinou a acolher e amar as pessoas.'
    },
    home: {
      chapter: 'UM GESTO DE AMOR',
      title: 'Vamos ajudar em casa!',
      instruction: 'Toque nas coisas para preparar a mesa.',
      emblem: '⌂',
      prompt: 'Vamos colocar três coisas na mesa?',
      count: 3,
      tiles: ['apple', 'bread', 'juice'],
      narration: 'A Bíblia conta que Jesus respeitava Maria e José. Nós também podemos mostrar amor em casa, ajudando e falando com carinho.',
      finish: 'Muito bem! Ajudar e agradecer são jeitos bonitos de cuidar da família.'
    },
    family: {
      chapter: 'UMA ALEGRIA JUNTINHOS',
      title: 'Brincar em família!',
      instruction: 'Toque nas bolhas para brincar com todos.',
      emblem: '✧',
      prompt: 'Vamos estourar estas bolhas coloridas!',
      count: 4,
      tiles: ['bubbleBlue', 'bubblePink', 'bubbleGold', 'bubbleMint'],
      narration: 'Deus nos ensina a amar. Conversar, rir e brincar juntinhos é uma alegria!',
      finish: 'Que alegria! A família é um presente de Deus. Vamos cuidar uns dos outros com amor.'
    }
  };

  const prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const state = {
    started: false,
    sound: true,
    player: { x: 360, y: 817 },
    target: null,
    pendingMission: null,
    activeMission: null,
    tileCount: 0,
    completed: new Set(),
    lastTime: 0,
    walkPhase: 0,
    direction: 'down',
    ended: false
  };

  // Decorative positions are fixed so the same little world appears on every visit.
  const grassDots = Array.from({ length: 112 }, (_, i) => ({
    x: (i * 83 + 31) % WIDTH,
    y: (i * 137 + 57) % HEIGHT,
    r: 1.2 + (i % 3) * .55,
    a: .10 + (i % 4) * .025
  }));
  const flowers = [
    [44, 255, '#f4a6a7'], [91, 350, '#ffe08b'], [634, 318, '#f3a8ba'], [670, 457, '#fff0a9'],
    [68, 495, '#e8b1d0'], [250, 380, '#fff0a9'], [470, 390, '#f3a8ba'], [600, 565, '#f4a6a7'],
    [278, 758, '#f7d37d'], [380, 720, '#d9c4ef'], [635, 783, '#ffe08b'], [83, 790, '#f4a6a7'],
    [203, 478, '#f5bdc0'], [501, 265, '#f6d27b'], [45, 570, '#fff0a9'], [686, 600, '#e9b4d0']
  ];

  function roundedRect(c, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + radius, y);
    c.arcTo(x + w, y, x + w, y + h, radius);
    c.arcTo(x + w, y + h, x, y + h, radius);
    c.arcTo(x, y + h, x, y, radius);
    c.arcTo(x, y, x + w, y, radius);
    c.closePath();
  }

  function drawPerson(sprite, x, y, w = 78, h = 82, flip = false) {
    if (!imageReady) {
      ctx.fillStyle = '#fff0d5';
      ctx.beginPath(); ctx.arc(x, y - h * .35, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4cae9c'; roundedRect(ctx, x - 18, y - 30, 36, 43, 12); ctx.fill();
      return;
    }
    const sx = (sprite % 4) * 128;
    const sy = Math.floor(sprite / 4) * 128;
    ctx.save();
    if (flip) {
      ctx.translate(x * 2, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(CHAR, sx, sy, 128, 128, x - w / 2, y - h + 8, w, h);
    ctx.restore();
  }

  function drawTree(x, y, scale = 1, tone = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(57,91,57,.14)'; ctx.beginPath(); ctx.ellipse(0, 7, 53, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8c6445'; roundedRect(ctx, -12, -57, 24, 69, 10); ctx.fill();
    ctx.fillStyle = '#6f503c'; roundedRect(ctx, -5, -53, 9, 54, 5); ctx.fill();
    const greens = tone === 1 ? ['#8fbd7f', '#a4ca88', '#77ad79'] : ['#80b97d', '#9acb83', '#6eaa79'];
    const blobs = [[-24,-67,31], [12,-79,35], [34,-57,30], [-4,-43,34], [-37,-41,25]];
    blobs.forEach(([bx, by, r], i) => {
      ctx.fillStyle = greens[i % greens.length]; ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(bx - r * .25, by - r * .28, r * .4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawBush(x, y, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(61,97,57,.13)'; ctx.beginPath(); ctx.ellipse(0, 5, 37, 10, 0, 0, Math.PI * 2); ctx.fill();
    [[-17,-5,19], [4,-13,22], [24,-3,16], [0,1,18]].forEach((a, i) => {
      ctx.fillStyle = ['#6eac78','#80bd7d','#90c986','#72b27b'][i]; ctx.beginPath(); ctx.arc(a[0], a[1], a[2], 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawFlower(x, y, color, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#5d9b6b'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-1, 17); ctx.stroke();
    ctx.fillStyle = '#78b77b'; ctx.beginPath(); ctx.ellipse(-6, 10, 6, 3, -.45, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(Math.cos(a) * 7, Math.sin(a) * 7 - 1, 5.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f5c85d'; ctx.beginPath(); ctx.arc(0, -1, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawPond() {
    ctx.save();
    ctx.fillStyle = 'rgba(81,130,118,.13)'; ctx.beginPath(); ctx.ellipse(566, 129, 112, 76, -.18, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(486, 61, 652, 206); g.addColorStop(0, '#9ed8d7'); g.addColorStop(1, '#6db8bd');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(565, 119, 103, 67, -.18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(550, 105, 59, 24, -.18, .2, 2.7); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(592, 139, 34, 14, -.18, .1, 2.6); ctx.stroke();
    ctx.fillStyle = '#4d9e82'; ctx.beginPath(); ctx.ellipse(610, 93, 14, 7, -.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4c96a'; ctx.beginPath(); ctx.arc(610, 91, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5b9b77'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(480, 124); ctx.quadraticCurveTo(470, 92, 481, 75); ctx.moveTo(488, 126); ctx.quadraticCurveTo(496, 94, 509, 81); ctx.stroke();
    ctx.restore();
  }

  function drawHouse(x, y) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(79,95,63,.16)'; ctx.beginPath(); ctx.ellipse(8, 92, 91, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7dfb6'; roundedRect(ctx, -72, 10, 145, 83, 12); ctx.fill();
    ctx.fillStyle = '#e8c99e'; roundedRect(ctx, -65, 16, 132, 69, 8); ctx.fill();
    ctx.fillStyle = '#b96f62'; ctx.beginPath(); ctx.moveTo(-87, 19); ctx.lineTo(0, -51); ctx.lineTo(88, 19); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cf8572'; ctx.beginPath(); ctx.moveTo(-72, 16); ctx.lineTo(0, -40); ctx.lineTo(72, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a9a88'; roundedRect(ctx, -51, 37, 34, 31, 7); ctx.fill();
    ctx.fillStyle = '#d2f0e7'; roundedRect(ctx, -47, 41, 26, 23, 4); ctx.fill();
    ctx.strokeStyle = '#fff4d9'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-34, 42); ctx.lineTo(-34, 63); ctx.moveTo(-46, 52); ctx.lineTo(-22, 52); ctx.stroke();
    ctx.fillStyle = '#9c6551'; roundedRect(ctx, 14, 36, 35, 57, 8); ctx.fill();
    ctx.fillStyle = '#f3cc7e'; ctx.beginPath(); ctx.arc(41, 65, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff1d8'; roundedRect(ctx, -13, -5, 26, 15, 5); ctx.fill();
    ctx.restore();
  }

  function drawPicnic() {
    ctx.save(); ctx.translate(547, 674);
    ctx.fillStyle = 'rgba(78,95,65,.13)'; ctx.beginPath(); ctx.ellipse(0, 45, 98, 21, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e98d83'; roundedRect(ctx, -82, -7, 166, 80, 17); ctx.fill();
    ctx.fillStyle = '#f7c1a6';
    for (let x = -58; x < 75; x += 32) { roundedRect(ctx, x, -1, 14, 67, 6); ctx.fill(); }
    ctx.fillStyle = '#f9e4b6'; roundedRect(ctx, -14, 11, 32, 26, 7); ctx.fill();
    ctx.fillStyle = '#c7894e'; roundedRect(ctx, -58, -25, 45, 38, 10); ctx.fill();
    ctx.strokeStyle = '#f5d59a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-35, -24, 17, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#efbd57'; ctx.beginPath(); ctx.arc(31, -4, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e77a66'; ctx.beginPath(); ctx.arc(52, 4, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawBench(x, y) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#ab7851'; roundedRect(ctx, -45, -17, 90, 13, 5); ctx.fill();
    ctx.fillStyle = '#c99561'; roundedRect(ctx, -45, -32, 90, 12, 5); ctx.fill();
    ctx.fillStyle = '#916342'; roundedRect(ctx, -36, -4, 7, 28, 3); ctx.fill(); roundedRect(ctx, 29, -4, 7, 28, 3); ctx.fill();
    ctx.restore();
  }

  function drawZoneTag(x, y, text, fill, width = 134) {
    ctx.save();
    ctx.fillStyle = 'rgba(55,83,65,.12)'; roundedRect(ctx, x - width/2 + 2, y + 3, width, 29, 14); ctx.fill();
    ctx.fillStyle = fill; roundedRect(ctx, x - width/2, y, width, 28, 14); ctx.fill();
    ctx.font = '900 12px Nunito, Trebuchet MS, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#466251'; ctx.fillText(text, x, y + 14);
    ctx.restore();
  }

  function drawHotspot(x, y, color, icon, time) {
    const pulse = prefersReducedMotion ? .35 : (Math.sin(time / 450) + 1) / 2;
    ctx.save();
    ctx.strokeStyle = color; ctx.globalAlpha = .3 - pulse * .12; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 37 + pulse * 7, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 21px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(icon, x, y + 1);
    ctx.restore();
  }

  function drawMap(time) {
    const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT); bg.addColorStop(0, '#cce7aa'); bg.addColorStop(.55, '#bfe19a'); bg.addColorStop(1, '#b4dc91');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Soft patches of grass create depth without clutter.
    for (let i = 0; i < grassDots.length; i++) {
      const d = grassDots[i]; ctx.globalAlpha = d.a; ctx.fillStyle = i % 2 ? '#fff7cf' : '#6fae77';
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.ellipse(158, 311, 118, 90, -.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(520, 480, 150, 106, .4, 0, Math.PI * 2); ctx.fill();

    drawPond();

    // Broad winding paths: outline, warm sand, then a soft center highlight.
    const paths = [
      [[360, 825], [355, 680], [310, 590], [292, 520], [355, 455], [374, 356], [360, 272]],
      [[292, 520], [248, 550], [206, 601], [164, 658]],
      [[355, 455], [427, 493], [501, 563], [548, 674]]
    ];
    paths.forEach(([p0, p1, p2, p3, p4, p5, p6]) => {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(125,132,83,.18)'; ctx.lineWidth = 77; ctx.beginPath(); ctx.moveTo(...p0); ctx.bezierCurveTo(...p1, ...p2, ...p3); if (p4) ctx.bezierCurveTo(...p4, ...p5, ...p6); ctx.stroke();
      ctx.strokeStyle = '#e8d6aa'; ctx.lineWidth = 69; ctx.beginPath(); ctx.moveTo(...p0); ctx.bezierCurveTo(...p1, ...p2, ...p3); if (p4) ctx.bezierCurveTo(...p4, ...p5, ...p6); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,250,225,.55)'; ctx.lineWidth = 3; ctx.setLineDash([9, 17]); ctx.beginPath(); ctx.moveTo(...p0); ctx.bezierCurveTo(...p1, ...p2, ...p3); if (p4) ctx.bezierCurveTo(...p4, ...p5, ...p6); ctx.stroke(); ctx.setLineDash([]);
    });

    // Garden clusters and trees.
    drawTree(93, 198, 1.08, 1); drawTree(633, 283, .82); drawTree(75, 457, .72, 1); drawTree(648, 806, .86);
    drawTree(112, 825, .75); drawBush(245, 282, .9); drawBush(498, 317, .8); drawBush(422, 776, .85); drawBush(290, 847, .9);
    flowers.forEach(([x, y, c], i) => drawFlower(x, y, c, .7 + (i % 3) * .12));

    // Home corner.
    drawHouse(156, 662);
    drawFlower(72, 693, '#f4a6a7', 1); drawFlower(237, 724, '#f5d27d', .9);
    drawPerson(6, 118, 751, 69, 76, false); // mother
    drawPerson(7, 201, 755, 69, 76, false); // father
    drawZoneTag(160, 785, 'CASA', '#f5d9c9', 92);

    // Place for the story of Jesus: welcoming circle below a shade tree.
    ctx.fillStyle = 'rgba(255,246,208,.5)'; ctx.beginPath(); ctx.ellipse(359, 249, 139, 69, 0, 0, Math.PI * 2); ctx.fill();
    drawBench(358, 307);
    drawPerson(5, 359, 258, 85, 94, false); // Jesus from behind
    drawPerson(8, 282, 278, 64, 71, false);
    drawPerson(9, 437, 277, 64, 71, false);
    drawZoneTag(360, 337, 'JESUS TE AMA', '#f6e5ad', 137);

    // Family picnic spot.
    drawPicnic();
    drawPerson(6, 458, 637, 63, 70, false);
    drawPerson(7, 600, 637, 63, 70, false);
    drawPerson(11, 531, 616, 54, 61, false);
    drawPerson(10, 621, 720, 53, 55, false);
    drawZoneTag(547, 751, 'PIQUENIQUE', '#dce6f4', 130);

    // Player shadow and player animation.
    const walking = !!state.target;
    let sprite = 0;
    if (walking) {
      sprite = state.direction === 'up' ? 4 : (Math.floor(state.walkPhase / 130) % 2 ? 1 : 2);
    }
    if (walking && state.direction === 'left') {
      drawPerson(sprite === 4 ? 4 : sprite, state.player.x, state.player.y, 74, 82, true);
    } else {
      drawPerson(sprite, state.player.x, state.player.y, 74, 82, false);
    }

    // Places glow gently, not like an attention-grabbing reward.
    drawHotspot(places.jesus.markerX, places.jesus.markerY, '#d7a94f', '♡', time);
    drawHotspot(places.home.markerX, places.home.markerY, '#dc8e7a', '⌂', time + 120);
    drawHotspot(places.family.markerX, places.family.markerY, '#6f9ac7', '✧', time + 240);
  }

  function animate(time) {
    const dt = state.lastTime ? Math.min((time - state.lastTime) / 1000, .04) : 0;
    state.lastTime = time;
    if (state.target && state.started && !state.activeMission && !state.ended) {
      const dx = state.target.x - state.player.x;
      const dy = state.target.y - state.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 5) {
        state.player.x = state.target.x; state.player.y = state.target.y; state.target = null;
        if (state.pendingMission) {
          const next = state.pendingMission; state.pendingMission = null;
          startMission(next);
        } else {
          worldHint.textContent = 'Escolha um lugar para visitar!';
        }
      } else {
        state.direction = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
        if (!prefersReducedMotion) state.walkPhase += dt * 1000;
        const step = Math.min(dist, 148 * dt);
        state.player.x += dx / dist * step;
        state.player.y += dy / dist * step;
      }
    }
    drawMap(time || 0);
    requestAnimationFrame(animate);
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * WIDTH / rect.width, y: (event.clientY - rect.top) * HEIGHT / rect.height };
  }

  function goToPlace(id) {
    if (!state.started || state.ended || state.activeMission) return;
    const place = places[id];
    if (!place) return;
    state.target = { x: place.x, y: place.y + (id === 'jesus' ? 34 : 40) };
    state.pendingMission = id;
    worldHint.textContent = 'Vamos até lá…';
    if (Math.hypot(state.target.x - state.player.x, state.target.y - state.player.y) < 8) {
      state.target = null; state.pendingMission = null; startMission(id);
    }
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (!state.started || state.activeMission || state.ended) return;
    const point = canvasPoint(event);
    const hit = Object.entries(places).find(([id, p]) => Math.hypot(point.x - p.markerX, point.y - p.markerY) < 58 || Math.hypot(point.x - p.x, point.y - p.y) < 72);
    if (hit) {
      goToPlace(hit[0]);
      return;
    }
    const x = Math.max(38, Math.min(WIDTH - 38, point.x));
    const y = Math.max(95, Math.min(HEIGHT - 45, point.y));
    state.target = { x, y };
    state.pendingMission = null;
    worldHint.textContent = 'Siga pelo caminho!';
  });

  document.querySelectorAll('[data-go]').forEach((button) => {
    button.addEventListener('click', () => goToPlace(button.dataset.go));
  });

  function svgForTile(type, index) {
    const flowerColors = { flowerPink: '#ed9eb0', flowerYellow: '#f5ca61', flowerLilac: '#b9a8e7' };
    if (type.startsWith('flower')) {
      const petal = flowerColors[type];
      return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 39c-1 7-2 13-1 19" fill="none" stroke="#66a66f" stroke-width="4" stroke-linecap="round"/><path d="M30 49c-8-8-12-5-13-2 6 5 10 7 13 2Z" fill="#84c18b"/><g fill="${petal}"><ellipse cx="32" cy="14" rx="8" ry="12"/><ellipse cx="32" cy="14" rx="8" ry="12" transform="rotate(72 32 32)"/><ellipse cx="32" cy="14" rx="8" ry="12" transform="rotate(144 32 32)"/><ellipse cx="32" cy="14" rx="8" ry="12" transform="rotate(216 32 32)"/><ellipse cx="32" cy="14" rx="8" ry="12" transform="rotate(288 32 32)"/></g><circle cx="32" cy="32" r="7" fill="#f7d56f"/><circle cx="30" cy="30" r="2" fill="#fff5c9"/></svg>`;
    }
    if (type === 'apple') return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 19c-4-6-2-11 4-14" fill="none" stroke="#8b6540" stroke-width="4" stroke-linecap="round"/><path d="M35 10c8-7 16-3 16 3-7 4-13 3-16-3Z" fill="#85bd78"/><path d="M32 20c-15-12-27 0-23 17 3 14 12 21 23 16 11 5 20-2 23-16 4-17-8-29-23-17Z" fill="#e77f67"/><path d="M17 29c2-7 7-9 12-8" fill="none" stroke="#ffd1ab" stroke-width="4" stroke-linecap="round"/></svg>`;
    if (type === 'bread') return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 31c0-13 9-21 22-21s22 8 22 21v17c0 5-4 8-9 8H19c-5 0-9-3-9-8Z" fill="#d99b56"/><path d="M15 29c1-8 7-13 16-13s15 5 16 13" fill="none" stroke="#f8d49c" stroke-width="6" stroke-linecap="round"/><path d="M24 24l-3 6m16-7 3 7" stroke="#fff0cb" stroke-width="3" stroke-linecap="round"/></svg>`;
    if (type === 'juice') return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 19h30l-4 36H21Z" fill="#f4c75e" stroke="#bd934e" stroke-width="2.5"/><path d="M20 25h24l-2 25H23Z" fill="#f6e39b"/><path d="M37 19 42 6" fill="none" stroke="#df8f75" stroke-width="4" stroke-linecap="round"/><path d="M28 29c4 5 3 10-1 14" fill="none" stroke="#fff8d7" stroke-width="3" stroke-linecap="round"/></svg>`;
    const bubbles = { bubbleBlue: '#9ed5e8', bubblePink: '#f3b2c3', bubbleGold: '#f2d17d', bubbleMint: '#a9d9c2' };
    const color = bubbles[type] || '#a9d9c2';
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="30" r="21" fill="${color}" fill-opacity=".75" stroke="#fff" stroke-width="3"/><path d="M19 21c4-8 12-11 19-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="21" cy="34" r="3" fill="#fff" fill-opacity=".45"/><path d="M29 52l3 7 5-8" fill="${color}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }

  function setNarration(text, shouldSpeak = false) {
    narrationText.textContent = text;
    if (shouldSpeak) speak(text);
  }

  function speak(text) {
    if (!state.sound || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR'; utterance.rate = .91; utterance.pitch = 1.06; utterance.volume = .92;
    const voices = window.speechSynthesis.getVoices();
    const portugueseVoice = voices.find((voice) => /^pt-BR$/i.test(voice.lang)) || voices.find((voice) => /^pt/i.test(voice.lang));
    if (portugueseVoice) utterance.voice = portugueseVoice;
    window.speechSynthesis.speak(utterance);
  }

  function updateSoundButton() {
    soundToggle.setAttribute('aria-pressed', String(state.sound));
    soundToggle.setAttribute('aria-label', state.sound ? 'Desligar narração' : 'Ligar narração');
    soundIcon.textContent = state.sound ? '♫' : '♪';
    soundLabel.textContent = state.sound ? 'Som ligado' : 'Som desligado';
  }
  soundToggle.addEventListener('click', () => {
    state.sound = !state.sound;
    if (!state.sound && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    updateSoundButton();
    if (state.sound && state.activeMission) speak(narrationText.textContent);
  });
  document.getElementById('listen-again').addEventListener('click', () => speak(narrationText.textContent));

  function updateProgress() {
    const count = state.completed.size;
    progressText.textContent = `${count} de 3 histórias`;
    progressFill.style.width = `${(count / 3) * 100}%`;
    document.querySelectorAll('.progress-leaves i').forEach((leaf, index) => leaf.classList.toggle('filled', index < count));
    const ids = ['jesus', 'home', 'family'];
    ids.forEach((id) => {
      const card = document.querySelector(`[data-go="${id}"]`);
      if (card) card.classList.toggle('is-done', state.completed.has(id));
    });
  }

  function startMission(id) {
    const mission = missions[id];
    if (!mission || state.ended) return;
    state.activeMission = id;
    state.tileCount = 0;
    missionChapter.textContent = mission.chapter;
    missionTitle.textContent = mission.title;
    missionInstruction.textContent = mission.instruction;
    missionEmblem.textContent = mission.emblem;
    missionContinue.disabled = true;
    missionContinue.innerHTML = 'Continuar <span aria-hidden="true">→</span>';
    activityBoard.innerHTML = '';

    if (state.completed.has(id)) {
      const note = document.createElement('p');
      note.className = 'activity-prompt';
      note.textContent = 'Este pequeno passo já foi feito. Que bom caminhar com carinho!';
      activityBoard.appendChild(note);
      missionContinue.disabled = false;
      missionContinue.textContent = 'Voltar ao jardim';
      setNarration(mission.finish, true);
    } else {
      const prompt = document.createElement('p');
      prompt.className = 'activity-prompt';
      prompt.textContent = mission.prompt;
      activityBoard.appendChild(prompt);
      mission.tiles.forEach((tileType, index) => {
        const tile = document.createElement('button');
        tile.type = 'button'; tile.className = 'activity-tile'; tile.setAttribute('aria-label', `Desenho ${index + 1}`);
        tile.innerHTML = svgForTile(tileType, index);
        tile.addEventListener('click', () => {
          if (tile.disabled || state.activeMission !== id) return;
          tile.disabled = true; tile.classList.add('is-done');
          state.tileCount += 1;
          if (id === 'jesus') speak(state.tileCount === mission.count ? 'Você encontrou todas as flores!' : 'Que flor bonita!');
          if (id === 'home') speak(state.tileCount === mission.count ? 'A mesa está ficando linda!' : 'Vamos colocar mais uma coisa!');
          if (id === 'family') speak(state.tileCount === mission.count ? 'Que bolhas divertidas!' : 'Ploc!');
          if (state.tileCount >= mission.count) {
            missionInstruction.textContent = 'Muito bem! Você conseguiu!';
            setNarration(mission.finish, true);
            missionContinue.disabled = false;
            missionContinue.innerHTML = state.completed.size === 2 && !state.completed.has(id)
              ? 'Terminar passeio <span aria-hidden="true">♡</span>'
              : 'Voltar ao jardim <span aria-hidden="true">→</span>';
          }
        });
        activityBoard.appendChild(tile);
      });
      setNarration(mission.narration, true);
    }

    missionModal.classList.remove('hidden');
    document.getElementById('close-mission').focus();
    worldHint.textContent = 'Uma pequena atividade está acontecendo.';
  }

  function closeMission() {
    missionModal.classList.add('hidden');
    state.activeMission = null;
    state.tileCount = 0;
    worldHint.textContent = 'Escolha outro lugar para visitar!';
  }

  document.getElementById('close-mission').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    closeMission();
  });

  missionContinue.addEventListener('click', () => {
    const id = state.activeMission;
    if (!id) return;
    const mission = missions[id];
    if (!state.completed.has(id) && state.tileCount >= mission.count) {
      state.completed.add(id);
      updateProgress();
    }
    closeMission();
    if (state.completed.size === 3) {
      state.ended = true;
      endingModal.classList.remove('hidden');
      speak('Que passeio bonito! Jesus ensinou a amar. Agora você pode contar para sua família uma coisa bonita que aprendeu.');
      document.getElementById('finish-game').focus();
    }
  });

  document.getElementById('start-game').addEventListener('click', () => {
    state.started = true;
    welcome.classList.add('hidden');
    worldHint.textContent = 'Toque em um lugar para começar!';
    speak('Olá! Vamos passear pelo jardim, conhecer Jesus e fazer pequenos gestos de carinho.');
  });

  document.getElementById('finish-game').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    endingModal.classList.add('hidden');
    goodbyeModal.classList.remove('hidden');
  });

  // The end screen intentionally has no replay loop, score, timer, streak or collectible system.
  updateSoundButton();
  updateProgress();
  requestAnimationFrame(animate);

  // Keyboard support for testing and for children who use an external keyboard.
  const keys = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  window.addEventListener('keydown', (event) => {
    if (!state.started || state.activeMission || state.ended) return;
    const move = keys[event.key];
    if (!move) return;
    event.preventDefault();
    state.pendingMission = null;
    state.target = {
      x: Math.max(35, Math.min(WIDTH - 35, state.player.x + move[0] * 82)),
      y: Math.max(90, Math.min(HEIGHT - 40, state.player.y + move[1] * 82))
    };
  });

  // Keep the walk cycle and marker pulse still when the OS requests reduced motion.
  if (prefersReducedMotion) state.walkPhase = 0;
})();
