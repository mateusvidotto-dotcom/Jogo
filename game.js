(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const canvas = $('world');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const SPRITES = new Image();
  SPRITES.src = 'assets/characters.svg';
  const SAVE_KEY = 'pequenos-caminhos-v3';
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chapters = [
    {
      title: 'Jesus recebe as crianças', short: 'O caminho das flores', icon: '🌼', art: '🌸', color: '#f6e6c9',
      reference: 'Marcos 10:13–16', verse: '“Deixem vir a mim as crianças.”',
      story: 'Algumas pessoas levaram crianças até Jesus. Ele as recebeu com carinho e mostrou que elas são muito importantes.',
      narration: 'Jesus chamou as crianças para perto dele. Ele disse: Deixem vir a mim as crianças. Jesus ama e recebe os pequenos.',
      objective: 'Encontre as cinco flores para enfeitar o caminho.',
      finish: 'Jesus recebeu as crianças com carinho. Você também é muito importante!',
      type: 'flowers', character: 5,
      items: [
        { x: 112, y: 555, icon: '🌸', name: 'flor rosa' }, { x: 248, y: 455, icon: '🌼', name: 'flor amarela' },
        { x: 408, y: 565, icon: '🌷', name: 'tulipa' }, { x: 575, y: 450, icon: '🌻', name: 'girassol' },
        { x: 273, y: 690, icon: '🌺', name: 'flor vermelha' }
      ]
    },
    {
      title: 'O lanche compartilhado', short: 'A colina do piquenique', icon: '🍞', art: '🧺', color: '#f6e6d6',
      reference: 'João 6:1–13', verse: 'Jesus agradeceu e repartiu o alimento.',
      story: 'Um menino ofereceu seu lanche. Jesus agradeceu a Deus e repartiu os pães e peixes para que todos pudessem comer.',
      narration: 'Um menino tinha cinco pães e dois peixinhos. Jesus agradeceu a Deus e repartiu o alimento com todos. Que alegria compartilhar!',
      objective: 'Recolha os pães e peixes. Depois, toque na cesta para repartir.',
      finish: 'Compartilhar é uma maneira bonita de amar e cuidar das pessoas.',
      type: 'sharing', character: 5, finishZone: { x: 360, y: 650, icon: '🧺', label: 'cesta' },
      items: [
        { x: 120, y: 475, icon: '🍞', name: 'pão' }, { x: 285, y: 400, icon: '🐟', name: 'peixe' },
        { x: 500, y: 460, icon: '🍞', name: 'pão' }, { x: 600, y: 590, icon: '🐟', name: 'peixe' },
        { x: 205, y: 700, icon: '🍞', name: 'pão' }
      ]
    },
    {
      title: 'Jesus acalma a tempestade', short: 'O lago tranquilo', icon: '⛵', art: '🌊', color: '#e0f0ee',
      reference: 'Marcos 4:35–41', verse: 'Jesus falou, e o vento ficou calmo.',
      story: 'Os amigos de Jesus estavam em um barco quando o vento ficou muito forte. Jesus falou ao vento e ao mar, e tudo ficou calmo.',
      narration: 'Os amigos de Jesus ficaram com medo no barco. Jesus se levantou e falou ao vento e ao mar. Tudo ficou calmo. Jesus cuidou dos seus amigos.',
      objective: 'Toque nas quatro nuvens para o céu ficar tranquilo.',
      finish: 'Jesus cuidou dos amigos. Quando sentir medo, você pode conversar com Deus.',
      type: 'clouds', character: 5,
      items: [
        { x: 120, y: 220, icon: '☁️', name: 'nuvem' }, { x: 300, y: 290, icon: '🌧️', name: 'nuvem de chuva' },
        { x: 510, y: 195, icon: '☁️', name: 'nuvem' }, { x: 610, y: 340, icon: '🌧️', name: 'nuvem de chuva' }
      ]
    },
    {
      title: 'Um dia na casa de Nazaré', short: 'A casa de Nazaré', icon: '🏡', art: '🍎', color: '#f7e8d9',
      reference: 'Lucas 2:51–52', verse: 'Jesus crescia em sabedoria e bondade.',
      story: 'Jesus cresceu com Maria e José. A Bíblia conta que ele era obediente e crescia em sabedoria. Em casa, podemos ajudar com carinho.',
      narration: 'Jesus cresceu com Maria e José. A Bíblia conta que ele era obediente e crescia em sabedoria. Nós também podemos ajudar em casa com alegria.',
      objective: 'Toque nos quatro objetos para preparar a mesa.',
      finish: 'Pequenas ajudas mostram amor. Obrigado por preparar a mesa!',
      type: 'home', character: 6,
      items: [
        { x: 125, y: 545, icon: '🍎', name: 'fruta' }, { x: 285, y: 450, icon: '🍽️', name: 'prato' },
        { x: 485, y: 485, icon: '🥛', name: 'copo' }, { x: 585, y: 625, icon: '🍞', name: 'pão' }
      ]
    },
    {
      title: 'A história do bom samaritano', short: 'A trilha da bondade', icon: '💛', art: '🤝', color: '#f5ebd7',
      reference: 'Lucas 10:25–37', verse: '“Ame o seu próximo.”',
      story: 'Jesus contou a história de um homem que parou para ajudar alguém machucado. Ele ensinou que devemos cuidar das pessoas.',
      narration: 'Um samaritano encontrou alguém que precisava de ajuda. Ele parou, cuidou dele e ofereceu o que precisava. Jesus ensinou: ame o seu próximo.',
      objective: 'Encontre água, pão e uma manta. Depois, leve tudo ao viajante.',
      finish: 'Ser bondoso é perceber quem precisa de ajuda e fazer o bem.',
      type: 'kindness', character: 11, finishZone: { x: 500, y: 580, icon: '🤝', label: 'amigo' },
      items: [
        { x: 130, y: 465, icon: '🫗', name: 'água' }, { x: 285, y: 395, icon: '🍞', name: 'pão' },
        { x: 230, y: 690, icon: '🧣', name: 'manta' }
      ]
    },
    {
      title: 'Jesus ensina a orar', short: 'O jardim da oração', icon: '✨', art: '⭐', color: '#ece9f6',
      reference: 'Mateus 6:9–13', verse: 'Jesus ensinou seus amigos a orar.',
      story: 'Jesus ensinou seus amigos a conversar com Deus. Podemos agradecer, pedir ajuda e lembrar das pessoas que amamos.',
      narration: 'Jesus ensinou seus amigos a orar. Podemos conversar com Deus, agradecer por coisas boas e pedir ajuda para amar as pessoas.',
      objective: 'Toque nas quatro luzinhas para iluminar o jardim.',
      finish: 'Obrigado, Deus, pela vida, pela família e por tudo de bom. Amém!',
      type: 'prayer', character: 5,
      items: [
        { x: 130, y: 510, icon: '⭐', name: 'estrela' }, { x: 285, y: 400, icon: '💛', name: 'coração' },
        { x: 470, y: 430, icon: '🌟', name: 'estrela brilhante' }, { x: 585, y: 565, icon: '✨', name: 'luzinha' }
      ]
    }
  ];

  const nodes = [
    { x: 145, y: 755, lx: 235, ly: 752 },
    { x: 540, y: 625, lx: 420, ly: 642 },
    { x: 175, y: 485, lx: 270, ly: 500 },
    { x: 545, y: 345, lx: 420, ly: 366 },
    { x: 175, y: 205, lx: 280, ly: 222 },
    { x: 540, y: 88, lx: 420, ly: 108 }
  ];

  const ui = {
    welcome: $('welcome'), intro: $('chapter-intro'), complete: $('chapter-complete'), final: $('final-modal'), goodbye: $('goodbye-modal'),
    start: $('start-game'), enter: $('enter-chapter'), closeStory: $('close-story'), returnMap: $('return-map'),
    finish: $('finish-adventure'), goodbyeClose: $('goodbye-close'),
    sound: $('sound-toggle'), soundIcon: $('sound-icon'), soundLabel: $('sound-label'),
    listen: $('listen-button'), map: $('map-button'), list: $('chapter-list'),
    eyebrow: $('eyebrow'), mainTitle: $('main-title'), mainCopy: $('main-copy'), worldTag: $('world-tag-text'),
    worldHint: $('world-hint'), worldFooter: $('world-footer-text'), canvasTip: $('canvas-tip'),
    statusIcon: $('status-icon'), statusTitle: $('status-title'), statusDetail: $('status-detail'),
    progressText: $('progress-text'), progressFill: $('progress-fill'), progressTrack: document.querySelector('.progress-track'),
    storyChapter: $('story-chapter'), storyTitle: $('chapter-intro-title'), storyCopy: $('chapter-intro-copy'),
    storyVerse: $('chapter-verse'), storyArt: $('story-art'), storyArtIcon: $('story-art').querySelector('.story-art-icon'),
    completeEyebrow: $('complete-eyebrow'), completeTitle: $('complete-title'), completeCopy: $('complete-copy'), completeVerse: $('complete-verse')
  };

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
      if (Array.isArray(raw.done)) return new Set(raw.done.filter((n) => Number.isInteger(n) && n >= 0 && n < chapters.length));
    } catch (_) {}
    return new Set();
  }

  const state = {
    started: false, sound: true, scene: 'map', active: -1, completed: loadProgress(),
    items: [], finishZone: null, ready: false, pending: null,
    player: { x: 360, y: 825, tx: 360, ty: 825, moving: false },
    particles: [], time: 0, last: 0, completionTimer: 0
  };

  function saveProgress() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ done: Array.from(state.completed) })); } catch (_) {}
  }

  function roundRect(x, y, w, h, r, fill, stroke) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + rr, y); ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr); ctx.arcTo(x, y + h, x, y, rr); ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, color, rotation) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rotation || 0); ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  function emoji(text, x, y, size) {
    ctx.save(); ctx.font = size + 'px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y); ctx.restore();
  }

  function sprite(index, x, bottom, w, h, bob) {
    if (!SPRITES.complete || !SPRITES.naturalWidth) {
      ellipse(x, bottom - 15, 19, 14, '#42a98c');
      ellipse(x, bottom - 47, 14, 15, '#edbf99');
      return;
    }
    const sx = (index % 4) * 128;
    const sy = Math.floor(index / 4) * 128;
    ctx.drawImage(SPRITES, sx, sy, 128, 128, x - w / 2, bottom - h + (bob || 0), w, h);
  }

  function cloud(x, y, scale) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.fillStyle = 'rgba(255,255,255,.93)';
    ctx.beginPath(); ctx.arc(-25, 5, 22, 0, Math.PI * 2); ctx.arc(0, -6, 29, 0, Math.PI * 2); ctx.arc(27, 5, 21, 0, Math.PI * 2); ctx.fill();
    roundRect(-43, 0, 86, 25, 12, 'rgba(255,255,255,.93)'); ctx.restore();
  }

  function tree(x, y, scale, tone) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ellipse(0, 5, 47, 12, 'rgba(54,83,58,.15)');
    roundRect(-10, -65, 20, 70, 8, '#956d4c');
    const colors = tone === 1 ? ['#85bd7b','#a3ce87','#75ad75'] : ['#70b27c','#91c783','#7dbb7c'];
    [[-27,-65,31],[12,-85,35],[38,-54,29],[-4,-42,34],[-40,-39,23]].forEach((p,i) => {
      ctx.beginPath(); ctx.arc(p[0],p[1],p[2],0,Math.PI*2); ctx.fillStyle=colors[i%colors.length]; ctx.fill();
      ellipse(p[0]-p[2]*.2,p[1]-p[2]*.25,p[2]*.24,p[2]*.18,'rgba(255,255,255,.14)');
    });
    ctx.restore();
  }

  function flower(x, y, color, scale) {
    ctx.save(); ctx.translate(x,y); ctx.scale(scale || 1,scale || 1);
    ctx.strokeStyle='#609a69';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,2);ctx.lineTo(-1,19);ctx.stroke();
    ctx.fillStyle='#77b77b';ctx.beginPath();ctx.ellipse(-7,12,7,3,-.4,0,Math.PI*2);ctx.fill();
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ctx.beginPath();ctx.arc(Math.cos(a)*8,Math.sin(a)*8-2,6,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
    ctx.beginPath();ctx.arc(0,-2,4.5,0,Math.PI*2);ctx.fillStyle='#f6ca6c';ctx.fill();ctx.restore();
  }

  function drawMap(time) {
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#bfe4ed');sky.addColorStop(.45,'#e0efd8');sky.addColorStop(1,'#a1cf8a');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    cloud(120+Math.sin(time*.00025)*12,125,.72);cloud(360-Math.sin(time*.0002)*10,220,.55);
    ctx.fillStyle='#f6d47e';ctx.beginPath();ctx.arc(598,85,34,0,Math.PI*2);ctx.fill();
    for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.strokeStyle='#f1c76d';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(598+Math.cos(a)*44,85+Math.sin(a)*44);ctx.lineTo(598+Math.cos(a)*55,85+Math.sin(a)*55);ctx.stroke();}
    ellipse(100,355,310,200,'#b1d79a',-.12);ellipse(620,390,320,210,'#a0cf91',.12);
    ellipse(350,730,460,250,'#94c982',0);ellipse(20,820,260,155,'#a6d68e',-.1);
    ellipse(585,265,100,56,'#8dcbca',-.16);ellipse(585,258,86,43,'#b5e2da',-.16);
    tree(75,455,.84,0);tree(654,500,.73,1);tree(85,850,.62,1);tree(640,780,.65,0);
    // One winding path joins every place. Its broad edges remain visible on small screens.
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(nodes[0].x,nodes[0].y);
    ctx.bezierCurveTo(315,715,420,690,nodes[1].x,nodes[1].y);
    ctx.bezierCurveTo(430,560,310,530,nodes[2].x,nodes[2].y);
    ctx.bezierCurveTo(300,430,430,405,nodes[3].x,nodes[3].y);
    ctx.bezierCurveTo(425,285,300,260,nodes[4].x,nodes[4].y);
    ctx.bezierCurveTo(300,135,410,130,nodes[5].x,nodes[5].y);
    ctx.strokeStyle='rgba(125,102,69,.16)';ctx.lineWidth=72;ctx.stroke();
    ctx.strokeStyle='#f2ddb0';ctx.lineWidth=62;ctx.stroke();
    ctx.setLineDash([8,20]);ctx.strokeStyle='rgba(193,153,91,.36)';ctx.lineWidth=3;ctx.stroke();ctx.restore();
    drawMiniHouse(545,350,.65);drawMiniPicnic(520,625);drawMiniBoat(230,500,.65);
    for(let i=0;i<25;i++){const x=(i*137+27)%700+10;const y=300+(i*83)%570;flower(x,y,['#f5a5a6','#ffe29a','#d6bee9'][i%3],.42+(i%3)*.05);}
    nodes.forEach((n,i)=>drawNode(n,i,time));
    const next=nextOpen();
    const current=state.completed.size===6?5:Math.max(0,next);
    sprite(4,nodes[current].x-46,nodes[current].y+67,70,78,Math.sin(time*.003)*2);
    roundRect(22,22,320,63,17,'rgba(255,255,247,.89)');
    ctx.fillStyle='#819982';ctx.font='900 13px Nunito, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('SEIS LUGARES PARA CONHECER',40,34);
    ctx.fillStyle='#3b624c';ctx.font='900 20px Nunito, sans-serif';ctx.fillText(state.completed.size+' de 6 histórias descobertas',40,52);
  }

  function drawNode(n,index,time) {
    const done=state.completed.has(index);const open=index<=nextOpen();
    const bob=!done&&open&&!reducedMotion?Math.sin(time*.003+index)*3:0;
    ctx.save();ctx.translate(n.x,n.y+bob);
    ellipse(0,29,39,12,'rgba(54,83,59,.14)');
    ctx.beginPath();ctx.arc(0,0,42,0,Math.PI*2);ctx.fillStyle=done?'#7cbd8b':open?'#fff9e8':'#e5e9e1';ctx.fill();
    ctx.lineWidth=7;ctx.strokeStyle=done?'#4d9d78':open?'#edbf67':'#c7d0c3';ctx.stroke();
    ctx.fillStyle=done?'#fff':open?'#63876b':'#9aa79a';ctx.font='900 25px Nunito, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(done?'✓':String(index+1),0,1);
    if(open&&!done){ctx.strokeStyle='rgba(255,255,255,.88)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,51+Math.sin(time*.003)*2,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
    const label=chapters[index].short;ctx.save();ctx.font='850 15px Nunito, sans-serif';const width=Math.min(196,ctx.measureText(label).width+22);
    roundRect(n.lx-width/2,n.ly-17,width,34,12,done?'rgba(241,250,237,.97)':open?'rgba(255,252,235,.97)':'rgba(245,247,239,.9)','#fff');
    ctx.fillStyle=open?'#5c7863':'#99a398';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,n.lx,n.ly);ctx.restore();
  }

  function drawMiniHouse(x,y,s) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(0,51,62,12,'rgba(61,89,57,.14)');
    roundRect(-49,-2,98,58,9,'#f2ddb8');ctx.fillStyle='#bb7867';ctx.beginPath();ctx.moveTo(-60,3);ctx.lineTo(0,-46);ctx.lineTo(60,3);ctx.closePath();ctx.fill();
    roundRect(-12,20,24,36,5,'#91644f');roundRect(-37,13,22,22,5,'#9ed3d4');ctx.restore();
  }
  function drawMiniPicnic(x,y) {
    ctx.save();ctx.translate(x,y);roundRect(-50,-15,100,48,11,'#ed9a8c');
    ctx.strokeStyle='#fff0d7';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-20,-15);ctx.lineTo(-20,33);ctx.moveTo(20,-15);ctx.lineTo(20,33);ctx.stroke();
    emoji('🍎',0,3,27);ctx.restore();
  }
  function drawMiniBoat(x,y,s) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#ae7a55';ctx.beginPath();ctx.moveTo(-55,0);ctx.lineTo(55,0);ctx.lineTo(34,26);ctx.lineTo(-34,26);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#f8e5bd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-56);ctx.lineTo(0,0);ctx.stroke();
    ctx.fillStyle='#fff4db';ctx.beginPath();ctx.moveTo(0,-49);ctx.lineTo(40,-5);ctx.lineTo(0,-5);ctx.closePath();ctx.fill();ctx.restore();
  }

  function drawBackdrop(id,time) {
    const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe4ec');g.addColorStop(.55,'#e6efd9');g.addColorStop(1,'#9fce8a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    cloud(115+Math.sin(time*.0002)*10,130,.72);cloud(410,205,.55);
    ellipse(100,390,320,190,'#b0d69c',-.1);ellipse(640,415,330,185,'#a4d091',.1);ellipse(360,760,500,240,'#98c985',0);
    if(id===0){
      tree(80,540,1.05,0);tree(655,555,.88,1);
      ellipse(560,345,105,48,'#a1d7d2',-.1);drawFlower(70,735,'#f1aaa7',.9);drawFlower(650,745,'#f7d580',1);
      sprite(8,212,665,78,86,0);sprite(9,285,660,78,86,0);sprite(5,555,620,102,114,0);
    }else if(id===1){
      tree(78,460,.92,1);tree(650,460,.82,0);
      ellipse(355,685,180,48,'rgba(73,91,59,.15)',0);roundRect(205,560,310,122,28,'#ef9d8c');
      ctx.strokeStyle='#ffe9c9';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(280,562);ctx.lineTo(280,678);ctx.moveTo(435,562);ctx.lineTo(435,678);ctx.stroke();
      sprite(5,366,545,92,103,0);sprite(8,210,686,74,82,0);sprite(11,510,688,74,82,0);
    }else if(id===2){
      ctx.fillStyle='#83c6cf';ctx.beginPath();ctx.moveTo(0,460);ctx.quadraticCurveTo(170,420,350,478);ctx.quadraticCurveTo(545,530,720,455);ctx.lineTo(720,900);ctx.lineTo(0,900);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=5;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(15+i*145,565+(i%2)*35);ctx.quadraticCurveTo(75+i*130,540+(i%2)*35,140+i*120,565+(i%2)*35);ctx.stroke();}
      drawMiniBoat(440,590,1.45);sprite(5,435,610,88,98,0);
    }else if(id===3){
      roundRect(35,260,650,460,30,'#f2dfc3');ctx.fillStyle='#b97766';ctx.beginPath();ctx.moveTo(0,305);ctx.lineTo(360,90);ctx.lineTo(720,305);ctx.closePath();ctx.fill();
      roundRect(72,315,576,390,20,'#f8eacb');sprite(6,180,650,98,108,0);sprite(7,545,650,98,108,0);
      ellipse(360,675,164,24,'rgba(83,70,48,.14)',0);roundRect(220,575,280,76,17,'#b98560');roundRect(235,562,250,18,8,'#d5a276');
    }else if(id===4){
      ctx.fillStyle='#d9cda8';ctx.beginPath();ctx.moveTo(0,585);ctx.quadraticCurveTo(180,520,340,590);ctx.quadraticCurveTo(560,680,720,560);ctx.lineTo(720,900);ctx.lineTo(0,900);ctx.closePath();ctx.fill();
      tree(82,570,1.05,1);tree(645,545,.88,0);ctx.strokeStyle='#e8d5ac';ctx.lineWidth=64;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(30,740);ctx.bezierCurveTo(260,660,300,540,500,520);ctx.stroke();
      sprite(11,365,655,88,98,0);sprite(9,510,615,85,94,0);sprite(10,575,705,72,78,0);
    }else{
      const dusk=ctx.createLinearGradient(0,0,0,H);dusk.addColorStop(0,'#b9c5e2');dusk.addColorStop(.56,'#eaded8');dusk.addColorStop(1,'#9ec68f');ctx.fillStyle=dusk;ctx.fillRect(0,0,W,H);
      tree(75,550,1.05,1);tree(650,540,.9,0);ellipse(355,720,430,170,'#9bc88b',0);
      sprite(5,360,600,102,114,0);sprite(8,245,690,74,82,0);sprite(9,480,690,74,82,0);sprite(11,560,690,74,82,0);
    }
  }

  function drawSceneDecor(id,time) {
    if(id===0){for(let i=0;i<18;i++)flower((i*89+28)%690+12,360+(i*73)%380,['#f3a5a7','#ffe18a','#d3b6e7'][i%3],.35+(i%3)*.07);}
    if(id===2){
      if(state.items.every(it=>it.done)){ctx.save();ctx.lineWidth=12;ctx.lineCap='round';['#f5a19b','#edc56d','#a7ce91','#89cbd1','#b6a5da'].forEach((c,i)=>{ctx.strokeStyle=c;ctx.beginPath();ctx.arc(360,480,180-i*15,Math.PI,Math.PI*2);ctx.stroke();});ctx.restore();}
      else{for(let i=0;i<4;i++)cloud(100+i*175,450+(i%2)*28,.5);}
    }
    if(id===3){
      ctx.save();ctx.font='35px serif';ctx.textAlign='center';ctx.fillText('🍎',302,615);ctx.fillText('🍞',360,615);ctx.fillText('🥛',420,615);ctx.restore();
    }
    if(id===5){
      for(let i=0;i<5;i++){const x=120+i*120;const y=310+Math.sin(time*.001+i)*8;emoji('✦',x,y,22);}
    }
  }

  function drawTarget(item,index,time) {
    if(item.done){
      if(chapters[state.active].type==='clouds')return;
      ctx.save();ctx.globalAlpha=.7;ctx.fillStyle='#72b78b';ctx.beginPath();ctx.arc(item.x,item.y,27,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#fff';ctx.font='900 24px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✓',item.x,item.y);ctx.restore();return;
    }
    const bob=reducedMotion?0:Math.sin(time*.003+index)*4;
    ctx.save();ctx.translate(item.x,item.y+bob);ctx.fillStyle='rgba(53,84,62,.12)';ctx.beginPath();ctx.ellipse(0,27,31,9,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(255,255,248,.96)';ctx.beginPath();ctx.arc(0,0,36,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();emoji(item.icon,0,0,43);
    if(index===0){ctx.strokeStyle='#eac16e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,44+bob*.2,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
  }

  function drawFinish(zone,time) {
    const pulse=reducedMotion?0:Math.sin(time*.004)*3;
    ctx.save();ctx.translate(zone.x,zone.y);
    ctx.beginPath();ctx.arc(0,0,zone.r*.58+pulse,0,Math.PI*2);ctx.fillStyle='rgba(255,248,210,.35)';ctx.fill();
    ctx.strokeStyle='#fff0b5';ctx.lineWidth=7;ctx.stroke();
    ctx.beginPath();ctx.arc(0,0,zone.r*.42,0,Math.PI*2);ctx.fillStyle='#fff9e7';ctx.fill();
    emoji(zone.icon,0,0,55);ctx.fillStyle='#58765f';ctx.font='900 15px Nunito,sans-serif';ctx.textAlign='center';ctx.fillText(zone.label,0,zone.r*.78);ctx.restore();
  }

  function drawParticles() {
    state.particles=state.particles.filter(p=>p.life>0);
    state.particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.life--;p.vy+=.025;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;});
  }

  function burst(x,y) {
    for(let i=0;i<14;i++){const a=i*Math.PI*2/14;state.particles.push({x,y,vx:Math.cos(a)*(1.4+Math.random()*1.5),vy:Math.sin(a)*(1.4+Math.random()*1.5),life:36,max:36,size:3+Math.random()*3,color:['#fff1a9','#fff','#f6b0a6','#9ed7ad'][i%4]});}
  }

  function drawLevel(time) {
    const id=state.active;const ch=chapters[id];drawBackdrop(id,time);drawSceneDecor(id,time);
    roundRect(20,20,410,71,'rgba(255,255,248,.9)');
    ctx.fillStyle='#86a08a';ctx.font='900 12px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('CAPÍTULO '+(id+1)+' DE 6',40,33);
    ctx.fillStyle='#365b47';ctx.font='900 21px Nunito,sans-serif';ctx.fillText(ch.title,40,52);
    const found=state.items.filter(it=>it.done).length;
    const label=state.ready?'Agora falta só mais um passo!':found+' de '+state.items.length+' encontrados';
    roundRect(448,28,250,52,16,'rgba(255,255,248,.9)');ctx.fillStyle='#6e8874';ctx.font='850 12px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,573,54);
    state.items.forEach((item,index)=>drawTarget(item,index,time));
    if(state.ready&&state.finishZone)drawFinish(state.finishZone,time);
    const bob=state.player.moving&&!reducedMotion?Math.sin(time*.025)*3:Math.sin(time*.002)*1.3;
    sprite(4,state.player.x,state.player.y,88,97,bob);
    drawParticles();
  }

  function nextOpen() {
    for(let i=0;i<chapters.length;i++)if(!state.completed.has(i))return i;
    return chapters.length-1;
  }

  function setStatus(icon,title,detail) {
    ui.statusIcon.textContent=icon;ui.statusTitle.textContent=title;ui.statusDetail.textContent=detail;
  }

  function updateProgress() {
    const count=state.completed.size;ui.progressText.textContent=count+' de 6 capítulos';
    ui.progressFill.style.width=(count/6*100)+'%';ui.progressTrack.setAttribute('aria-valuenow',String(count));
    document.querySelectorAll('.progress-leaves i').forEach((leaf,i)=>leaf.classList.toggle('is-done',state.completed.has(i)));
    renderChapterCards();
  }

  function renderChapterCards() {
    const open=nextOpen();ui.list.innerHTML='';
    chapters.forEach((ch,i)=>{
      const done=state.completed.has(i);const available=i<=open;
      const button=document.createElement('button');button.type='button';button.className='chapter-card'+(done?' is-done':'')+(!done&&available?' is-next':'');
      button.disabled=!available;button.setAttribute('aria-label',ch.title+(done?', concluído':available?', disponível':', bloqueado'));
      button.innerHTML='<span class="chapter-art" style="--art-bg:'+ch.color+'">'+ch.icon+'</span><span class="chapter-copy"><strong>'+(i+1)+'. '+ch.title+'</strong><small>'+(done?'História descoberta':available?'Toque para visitar':'Continue o caminho para abrir')+'</small></span><span class="chapter-state" aria-hidden="true">'+(done?'✓':available?'›':'•')+'</span>';
      button.addEventListener('click',()=>selectChapter(i));ui.list.appendChild(button);
    });
  }

  function setMap() {
    state.scene='map';state.active=-1;state.pending=null;state.player.moving=false;
    ui.eyebrow.textContent='UMA AVENTURA PARA DESCOBRIR';ui.mainTitle.textContent='Vamos caminhar com Jesus?';
    ui.mainCopy.textContent='Explore o mapa, visite lugares especiais e descubra seis histórias da Bíblia.';
    ui.worldTag.textContent='Mapa da Galileia';ui.worldHint.textContent='Toque em uma parada para começar!';
    ui.worldFooter.textContent='Um caminho de histórias, descobertas e carinho.';
    ui.canvasTip.innerHTML='<span>👆</span> Toque em uma parada para visitar';ui.canvasTip.classList.remove('hidden');
    setStatus('🌼','Seu próximo caminho',state.completed.size===6?'Todas as histórias foram descobertas!':'Escolha a parada '+(nextOpen()+1)+' no mapa.');
    ui.map.classList.add('hidden');ui.listen.classList.remove('hidden');updateProgress();
  }

  function selectChapter(index) {
    const available=nextOpen();
    if(index>available){setStatus('🔒','Mais um pouquinho!','Vamos conhecer as paradas anteriores primeiro.');return;}
    state.active=index;const ch=chapters[index];
    ui.storyChapter.textContent='CAPÍTULO '+(index+1)+' DE 6';ui.storyTitle.textContent=ch.title;
    ui.storyCopy.textContent=ch.story;ui.storyVerse.textContent=ch.reference+' · '+ch.verse;
    ui.storyArtIcon.textContent=ch.art;ui.storyArt.style.background='linear-gradient(180deg,'+ch.color+',#eff2d8)';
    ui.intro.classList.remove('hidden');if(state.sound)speak(ch.narration);
  }

  function enterChapter() {
    const ch=chapters[state.active];if(!ch)return;
    stopVoice();ui.intro.classList.add('hidden');state.scene='level';
    state.items=ch.items.map(item=>Object.assign({},item,{done:false}));
    state.finishZone=ch.finishZone?Object.assign({},ch.finishZone):null;
    state.ready=false;state.pending=null;state.particles=[];state.completionTimer=0;
    state.player={x:360,y:825,tx:360,ty:825,moving:false};
    ui.eyebrow.textContent='CAPÍTULO '+(state.active+1)+' · '+ch.reference;
    ui.mainTitle.textContent=ch.title;ui.mainCopy.textContent=ch.objective;
    ui.worldTag.textContent=ch.short;ui.worldHint.textContent=ch.objective;
    ui.worldFooter.textContent='Toque nos desenhos. Seu personagem vai até eles!';
    ui.canvasTip.innerHTML='<span>✨</span> Toque nos objetos para interagir';ui.canvasTip.classList.remove('hidden');
    setStatus(ch.icon,ch.title,'0 de '+state.items.length+' encontrados');
    ui.map.classList.remove('hidden');ui.listen.classList.remove('hidden');
    if(state.sound)setTimeout(()=>speak(ch.narration),100);
  }

  function goMap() {
    stopVoice();setMap();window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'});
  }

  function speak(text) {
    if(!state.sound||!('speechSynthesis'in window))return;
    stopVoice();
    try {
      const utterance=new SpeechSynthesisUtterance(text);utterance.lang='pt-BR';
      utterance.rate=.9;utterance.pitch=1.04;utterance.volume=.92;
      const voices=window.speechSynthesis.getVoices();
      const voice=voices.find(v=>/^pt-BR$/i.test(v.lang))||voices.find(v=>/^pt/i.test(v.lang));
      if(voice)utterance.voice=voice;window.speechSynthesis.speak(utterance);
    } catch (_) {}
  }
  function stopVoice(){if('speechSynthesis'in window)window.speechSynthesis.cancel();}

  function updateSound() {
    ui.sound.setAttribute('aria-pressed',String(state.sound));
    ui.sound.setAttribute('aria-label',state.sound?'Desligar narração':'Ligar narração');
    ui.soundIcon.textContent=state.sound?'♫':'♪';ui.soundLabel.textContent=state.sound?'Som ligado':'Som desligado';
    if(!state.sound)stopVoice();
  }

  function pointFromEvent(event) {
    const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*W/rect.width,y:(event.clientY-rect.top)*H/rect.height};
  }

  function onCanvasTap(event) {
    if(!state.started||!ui.welcome.classList.contains('hidden')||!ui.intro.classList.contains('hidden')||!ui.complete.classList.contains('hidden')||!ui.final.classList.contains('hidden'))return;
    const p=pointFromEvent(event);if(state.scene==='map')tapMap(p.x,p.y);else tapLevel(p.x,p.y);
  }

  function tapMap(x,y) {
    let nearest=-1,dist=Infinity;nodes.forEach((n,i)=>{const d=Math.hypot(x-n.x,y-n.y);if(d<dist){dist=d;nearest=i;}});
    if(dist<73)selectChapter(nearest);
  }

  function tapLevel(x,y) {
    if(state.pending||state.completionTimer>0)return;
    if(state.ready&&state.finishZone){
      const z=state.finishZone;if(Math.hypot(x-z.x,y-z.y)<z.r+25){walkTo({x:z.x,y:z.y,kind:'finish'});return;}
    }
    let best=null,dist=Infinity;
    state.items.forEach(item=>{if(item.done)return;const d=Math.hypot(x-item.x,y-item.y);if(d<dist){dist=d;best=item;}});
    if(best&&dist<70)walkTo({x:best.x,y:best.y,kind:'item',item:best});
  }

  function walkTo(action) {
    state.pending=action;state.player.tx=action.x+(state.player.x<action.x?-24:24);
    state.player.ty=Math.min(805,Math.max(320,action.y+76));state.player.moving=true;
  }

  function afterWalk() {
    const action=state.pending;state.pending=null;state.player.moving=false;if(!action)return;
    if(action.kind==='finish'){completeChapter();return;}
    const item=action.item;if(!item||item.done)return;item.done=true;burst(item.x,item.y);
    const ch=chapters[state.active];const found=state.items.filter(it=>it.done).length;
    if(ch.type==='flowers')setStatus('🌼','Uma flor para Jesus!',found+' de '+state.items.length+' flores encontradas.');
    else if(ch.type==='sharing')setStatus('🍞','Que bom compartilhar!',found+' de '+state.items.length+' alimentos na cesta.');
    else if(ch.type==='clouds')setStatus('🌤️','O céu está ficando calmo!',found+' de '+state.items.length+' nuvens passearam.');
    else if(ch.type==='home')setStatus('🏡','A mesa está ficando bonita!',found+' de '+state.items.length+' objetos arrumados.');
    else if(ch.type==='kindness')setStatus('💛','Um gesto de carinho!',found+' de '+state.items.length+' itens preparados.');
    else setStatus('✨','Uma luz de gratidão!',found+' de '+state.items.length+' luzes acesas.');
    if(found===state.items.length){
      if(state.finishZone){state.ready=true;setStatus(ch.type==='sharing'?'🧺':'🤝','Só falta mais um passo!',ch.type==='sharing'?'Toque na cesta para repartir o lanche.':'Toque no viajante para entregar os cuidados.');if(state.sound)speak(ch.type==='sharing'?'Muito bem! Agora vamos compartilhar o lanche.':'Muito bem! Vamos levar os cuidados ao nosso amigo.');}
      else{state.completionTimer=reduceMotion?1:35;}
    }
  }

  function completeChapter() {
    const ch=chapters[state.active];if(!ch)return;
    if(!state.completed.has(state.active)){state.completed.add(state.active);saveProgress();}
    updateProgress();ui.completeEyebrow.textContent='CAPÍTULO '+(state.active+1)+' CONCLUÍDO';
    ui.completeTitle.textContent=state.active===5?'Você chegou ao fim do caminho!':'Muito bem, pequeno explorador!';
    ui.completeCopy.textContent=ch.finish;ui.completeVerse.textContent=ch.reference+' · '+ch.verse;
    ui.complete.classList.remove('hidden');setStatus('🌟','História descoberta!',state.completed.size+' de 6 capítulos concluídos.');
    if(state.sound)speak(ch.finish);
  }

  function finishAll() {
    ui.final.classList.remove('hidden');
    if(state.sound)speak('Que caminho bonito! Você conheceu histórias de Jesus sobre amor, cuidado, partilha e oração. Agora conte sua história favorita para alguém da sua família.');
  }

  function tick(time) {
    if(!state.last)state.last=time;const dt=Math.min(.045,(time-state.last)/1000);state.last=time;state.time=time;
    if(state.player.moving){
      const dx=state.player.tx-state.player.x,dy=state.player.ty-state.player.y,d=Math.hypot(dx,dy),speed=reducedMotion?190:430;
      if(d<Math.max(8,speed*dt)){state.player.x=state.player.tx;state.player.y=state.player.ty;afterWalk();}
      else{state.player.x+=dx/d*speed*dt;state.player.y+=dy/d*speed*dt;}
    }
    if(state.completionTimer>0){state.completionTimer--;if(state.completionTimer===0)completeChapter();}
    ctx.clearRect(0,0,W,H);if(state.scene==='map')drawMap(time);else drawLevel(time);
    requestAnimationFrame(tick);
  }

  canvas.addEventListener('pointerup',onCanvasTap);
  ui.start.addEventListener('click',()=>{
    state.started=true;ui.welcome.classList.add('hidden');setMap();
    if(state.sound)speak('Olá! Vamos caminhar por este mapa e conhecer seis histórias de Jesus.');
  });
  ui.enter.addEventListener('click',enterChapter);
  ui.closeStory.addEventListener('click',()=>{stopVoice();ui.intro.classList.add('hidden');});
  ui.returnMap.addEventListener('click',()=>{
    ui.complete.classList.add('hidden');setMap();
    if(state.completed.size===6)finishAll();
  });
  ui.finish.addEventListener('click',()=>{
    ui.final.classList.add('hidden');ui.goodbye.classList.remove('hidden');
    if(state.sound)speak('Foi muito bom caminhar com você. Agora conte sua história favorita para alguém da sua família.');
  });
  ui.goodbyeClose.addEventListener('click',()=>ui.goodbye.classList.add('hidden'));
  ui.sound.addEventListener('click',()=>{state.sound=!state.sound;updateSound();});
  ui.listen.addEventListener('click',()=>{
    if(state.scene==='level'&&state.active>=0)speak(chapters[state.active].narration);
    else speak('Toque em uma parada aberta do mapa para conhecer uma história da Bíblia.');
  });
  ui.map.addEventListener('click',goMap);
  window.addEventListener('keydown',(event)=>{
    if(event.key==='Escape'){
      if(!ui.intro.classList.contains('hidden')){stopVoice();ui.intro.classList.add('hidden');}
      else if(state.scene==='level'&&ui.complete.classList.contains('hidden'))goMap();
    }
  });

  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();});
  updateSound();updateProgress();setMap();requestAnimationFrame(tick);
})();