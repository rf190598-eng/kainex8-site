/* Kainex8 — efeitos (fx.js)
   Tudo aqui é enfeite: se algo falhar, o site continua funcionando pelo site.js.
   - Nexus 3D (three.js; no celular roda numa versão leve; precisa de WebGL e sem "reduzir movimento")
   - títulos revelados palavra por palavra, barra de progresso
   - painéis que inclinam e acendem sob o mouse, botões magnéticos
   - celulares que se levantam na rolagem, anel 3D de apps, caminho que se desenha
   - entrada com o K8 em pontos (uma vez por visita), onda de pontos na cor do app ao abrir a página dele
   - mapa de pontos com o raio de 1 km no caso Lav.me
   - manifesto: palavras 3D feitas de pontos que se transformam na rolagem
   - faixa corrida que acelera com a rolagem, nome gigante do rodapé que se enche */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const visibleView = () => document.querySelector('.view:not([hidden])');

/* ---------- títulos palavra por palavra ---------- */
let pendingWords = [];
function checkWords(vh) {
  if (!pendingWords.length) return;
  pendingWords = pendingWords.filter(el => {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width && r.top < vh * 0.94 && r.bottom > 0) { el.classList.add('on'); return false; }
    return true;
  });
}
function splitWords() {
  $$('.reveal-words:not([data-split])').forEach(el => {
    el.dataset.split = '1';
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    if (reduce) el.classList.add('on'); else pendingWords.push(el);
  });
}

/* ---------- inclinação 3D + luz que segue o mouse ---------- */
function bindTilt() {
  if (!fine || reduce) return;
  $$('.tilt:not([data-tilt])').forEach(el => {
    el.dataset.tilt = '1';
    const max = el.classList.contains('soft') ? 4 : 7;
    let raf = 0;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transition = 'transform 120ms linear';
        el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) translateZ(0)`;
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.style.transition = '';
      el.style.transform = '';
    });
  });
}

/* ---------- no toque: o cartão afunda e inclina para o lado tocado ---------- */
function bindPress() {
  if (fine || reduce) return;
  $$('.tilt:not([data-press]), .app:not([data-press])').forEach(el => {
    el.dataset.press = '1';
    el.addEventListener('pointerdown', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform 160ms cubic-bezier(.23,1,.32,1)';
      el.dataset.base = el.dataset.base ?? (el.style.transform || '');
      el.style.transform = `${el.dataset.base} perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) scale(.98)`;
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    }, { passive: true });
    const up = () => { el.style.transition = 'transform 420ms cubic-bezier(.23,1,.32,1)'; el.style.transform = el.dataset.base || ''; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
  });
}

/* ---------- botões magnéticos ---------- */
function bindMagnet() {
  if (!fine || reduce) return;
  $$('[data-magnet]:not([data-mg])').forEach(b => {
    b.dataset.mg = '1';
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      b.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ---------- celular da página do app acompanha o mouse ---------- */
let followEl = null, fx = 0, fy = 0, tfx = 0, tfy = 0;
if (fine && !reduce) addEventListener('pointermove', e => {
  tfx = e.clientX / innerWidth - 0.5; tfy = e.clientY / innerHeight - 0.5;
}, { passive: true });

/* ---------- anel 3D de apps ---------- */
const ring = document.getElementById('ring');
const ringStage = document.getElementById('ringStage');
const ringNow = document.getElementById('ringNow');
let ringAngle = 0, ringTarget = 0, ringAuto = !reduce, ringDrag = null, ringMoved = 0, ringHover = false, ringN = 0, ringR = 430;
function layoutRing() {
  if (!ring) return;
  const cards = $$('.rc', ring); ringN = cards.length; if (!ringN) return;
  const w = ring.offsetWidth;
  ringR = Math.round((w / 2) / Math.tan(Math.PI / ringN) + 40);
  cards.forEach((c, i) => { c.style.transform = `rotateY(${i * 360 / ringN}deg) translateZ(${ringR}px)`; });
  ring.style.transformOrigin = `50% 50% ${-ringR}px`;
}
function ringFront() {
  const step = 360 / ringN;
  return ((Math.round(-ringAngle / step) % ringN) + ringN) % ringN;
}
function paintRing() {
  if (!ring || !ringN) return;
  ring.style.transform = `translateZ(${-ringR}px) rotateY(${ringAngle}deg)`;
  const step = 360 / ringN;
  $$('.rc', ring).forEach((c, i) => {
    let d = ((i * step + ringAngle) % 360 + 360) % 360; if (d > 180) d -= 360;
    const k = 1 - Math.min(1, Math.abs(d) / 150);
    c.style.filter = `brightness(${(0.35 + 0.65 * k).toFixed(3)})`;
    c.tabIndex = Math.abs(d) < step / 2 ? 0 : -1;
  });
  const f = ringFront(); const a = window.K8?.apps?.[f];
  if (a && ringNow && ringNow.dataset.f !== String(f)) { ringNow.dataset.f = f; ringNow.textContent = a.n; }
}
function ringStep(dir) {
  const step = 360 / ringN;
  ringTarget = Math.round(ringTarget / step) * step - dir * step;
  if (reduce) ringAngle = ringTarget;
}
if (ring) {
  document.getElementById('ringPrev')?.addEventListener('click', () => { ringAuto = false; ringStep(-1); });
  document.getElementById('ringNext')?.addEventListener('click', () => { ringAuto = false; ringStep(1); });
  ringStage.addEventListener('pointerdown', e => {
    ringDrag = { x: e.clientX, a: ringTarget }; ringMoved = 0; ringStage.classList.add('drag');
  });
  addEventListener('pointermove', e => {
    if (!ringDrag) return;
    const dx = e.clientX - ringDrag.x; ringMoved = Math.max(ringMoved, Math.abs(dx));
    if (ringMoved > 6) { ringAuto = false; ringTarget = ringDrag.a + dx * 0.25; if (reduce) ringAngle = ringTarget; }
  });
  addEventListener('pointerup', () => {
    if (!ringDrag) return; ringDrag = null; ringStage.classList.remove('drag');
    const step = 360 / ringN; ringTarget = Math.round(ringTarget / step) * step;
  });
  ring.addEventListener('click', e => { if (ringMoved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  ringStage.addEventListener('pointerenter', () => { ringHover = true; });
  ringStage.addEventListener('pointerleave', () => { ringHover = false; });
  ring.addEventListener('focusin', e => {
    const c = e.target.closest('.rc'); if (!c) return; ringAuto = false;
    const i = +c.dataset.i, step = 360 / ringN; ringTarget = -i * step; if (reduce) ringAngle = ringTarget;
  });
  ring.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ringStep(1); focusFront(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ringStep(-1); focusFront(); }
  });
}
function focusFront() { setTimeout(() => { const f = ((Math.round(-ringTarget / (360 / ringN)) % ringN) + ringN) % ringN; $$('.rc', ring)[f]?.focus({ preventScroll: true }); }, 30); }

/* ---------- laço de rolagem: tudo que depende da posição na página ---------- */
const prog = document.getElementById('progress');
const lift = document.getElementById('lift');
const inside = document.getElementById('por-dentro');
const insideItems = $$('#insideList li');
const rigEl = lift ? lift.querySelector('.rig') : null;
const insidePhones = lift ? [lift.querySelector('.ph.l'), lift.querySelector('.ph.c'), lift.querySelector('.ph.r')] : [];
let pinnedK = null;
insideItems.forEach((li, i) => {
  const b = li.querySelector('button');
  if (b) b.addEventListener('click', () => { pinnedK = pinnedK === i ? null : i; });
});
function spotInside(k, pinned) {
  insidePhones.forEach((ph, i) => ph && ph.classList.toggle('spot', pinned && i === k));
  if (rigEl) rigEl.classList.toggle('has-spot', pinned);
  insideItems.forEach((li, i) => { const b = li.querySelector('button'); if (b) b.setAttribute('aria-pressed', String(pinned && i === k)); });
}
const gFill = document.getElementById('gFill');
const mq = document.getElementById('marquee');
let lastY = scrollY, vel = 0, mqX = 0, inRing = false;

function onFrame(t) {
  const vh = innerHeight, y = scrollY;
  vel = lerp(vel, y - lastY, 0.15); lastY = y;
  const docH = document.documentElement.scrollHeight - vh;
  if (prog) prog.style.transform = `scaleX(${docH > 0 ? clamp(y / docH, 0, 1) : 0})`;
  const view = visibleView(); const home = view && view.id === 'v-inicio';
  checkWords(vh);

  if (home && inside && lift) {
    const r = inside.getBoundingClientRect();
    let p;
    if (inside.offsetHeight > vh * 1.4) p = clamp(-r.top / (inside.offsetHeight - vh), 0, 1);
    else p = clamp((vh - r.top) / (vh * 0.9), 0, 1);
    const up = reduce ? 1 : clamp(p / 0.5, 0, 1);
    const e = 1 - Math.pow(1 - up, 3);
    lift.style.setProperty('--lay', `${lerp(68, 0, e).toFixed(2)}deg`);
    lift.style.setProperty('--ly', `${lerp(120, 0, e).toFixed(1)}px`);
    lift.style.setProperty('--lo', lerp(0.15, 1, clamp(up * 1.6, 0, 1)).toFixed(3));
    const k = pinnedK ?? (p < 0.45 ? 0 : p < 0.72 ? 1 : 2);
    insideItems.forEach((li, i) => li.classList.toggle('on', i === k || (reduce && pinnedK === null)));
    spotInside(k, pinnedK !== null);
  }

  if (mq && home) {
    const speed = reduce ? 0 : 0.6 + Math.min(14, Math.abs(vel) * 0.5);
    mqX -= speed; const half = mq.scrollWidth / 2; if (half && -mqX > half) mqX += half;
    mq.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`;
  }

  if (ring && home && inRing) {
    if (ringAuto && !ringHover && !ringDrag) ringTarget -= 0.06;
    ringAngle = reduce ? ringTarget : lerp(ringAngle, ringTarget, 0.09);
    paintRing();
  }

  $$('.path', view || document).forEach(pa => {
    const r = pa.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    const pp = clamp((vh * 0.62 - r.top) / r.height, 0, 1);
    pa.style.setProperty('--pp', reduce ? 1 : pp.toFixed(3));
    $$('li', pa).forEach(li => { const lr = li.getBoundingClientRect(); li.classList.toggle('on', reduce || lr.top + 24 < vh * 0.62); });
  });

  if (gFill) {
    const r = gFill.getBoundingClientRect();
    const f = reduce ? 1 : clamp((vh - r.top) / (r.height + vh * 0.35), 0, 1);
    gFill.style.setProperty('--gf', f.toFixed(3));
  }

  if (followEl) {
    fx = lerp(fx, tfx, 0.08); fy = lerp(fy, tfy, 0.08);
    followEl.style.transform = `rotateY(${(fx * 16).toFixed(2)}deg) rotateX(${(-fy * 10).toFixed(2)}deg)`;
  }
  requestAnimationFrame(onFrame);
}

if (ringStage) new IntersectionObserver(es => { inRing = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(ringStage);

/* ---------- Nexus 3D ---------- */
async function nexus() {
  const box = document.querySelector('.nexus'); const canvas = document.getElementById('nexus');
  if (!box || !canvas || reduce) return;
  const small = innerWidth < 768;
  try { const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) return; } catch { return; }
  let THREE;
  try { THREE = await import('/vendor/three.module.min.js'); } catch { return; }
  const apps = window.K8?.apps || [];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.4, 9);

  const world = new THREE.Group(); scene.add(world);
  const rig = new THREE.Group(); world.add(rig);

  // textura de brilho feita no próprio navegador (sem imagem externa)
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,255,255,.55)'); gr.addColorStop(0.55, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = (color, size, opacity = 1) => {
    const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const s = new THREE.Sprite(m); s.scale.setScalar(size); return s;
  };

  // núcleo de cristal facetado
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 1),
    new THREE.MeshStandardMaterial({ color: 0x1B3FCC, emissive: 0x061A70, emissiveIntensity: 0.55, metalness: 0.75, roughness: 0.22, flatShading: true, transparent: true, opacity: 0.94 })
  );
  rig.add(core);
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.62, 1)), new THREE.LineBasicMaterial({ color: 0x9DB6FF, transparent: true, opacity: 0.22 }));
  rig.add(shell);
  const shell2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.25, 0)), new THREE.LineBasicMaterial({ color: 0x4C7BFF, transparent: true, opacity: 0.16 }));
  rig.add(shell2);
  const coreGlow = glow(0x3D6BFF, 7.5, 0.55); rig.add(coreGlow);
  const coreHot = glow(0xBFD0FF, 2.6, 0.5); rig.add(coreHot);

  // órbitas inclinadas
  const orbits = [
    { r: 2.9, tilt: [1.25, 0, 0.35], speed: 0.16 },
    { r: 3.6, tilt: [1.05, 0, -0.5], speed: -0.11 },
    { r: 4.3, tilt: [1.4, 0, 0.1], speed: 0.08 }
  ].map(o => {
    const g = new THREE.Group(); g.rotation.set(...o.tilt); rig.add(g);
    const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * o.r, Math.sin(a) * o.r, 0)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x6E8FFF, transparent: true, opacity: 0.14 })));
    return { ...o, g };
  });

  // os apps como luzes em órbita
  const nodes = apps.map((a, i) => {
    const o = orbits[i % 3]; const col = new THREE.Color(a.c);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(1.6) }));
    const h = glow(col, 1.1, 0.95); m.add(h);
    o.g.add(m);
    return { a, m, o, phase: (i / apps.length) * Math.PI * 2 + i * 0.35 };
  });

  // fios de luz do núcleo até cada app
  const linkPos = new Float32Array(nodes.length * 6);
  const linkCol = new Float32Array(nodes.length * 6);
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPos, 3));
  linkGeo.setAttribute('color', new THREE.BufferAttribute(linkCol, 3));
  nodes.forEach((n, i) => { const c = new THREE.Color(n.a.c); linkCol.set([0.35, 0.5, 1, c.r, c.g, c.b], i * 6); });
  const links = new THREE.LineSegments(linkGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  rig.add(links);

  // poeira estelar
  const N = small ? 520 : innerWidth > 1400 ? 1400 : 900; const sp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 3.5 + Math.random() * 9, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    sp.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.035, color: 0xA9BEFF, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  world.add(stars);

  // luzes
  scene.add(new THREE.AmbientLight(0x223366, 0.8));
  const key = new THREE.PointLight(0xA9C0FF, 90, 30); key.position.set(-4, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(0x6FE3FF, 70, 30); rim.position.set(4, -3, 2); scene.add(rim);
  const mouseLight = new THREE.PointLight(0x9DB6FF, 35, 20); mouseLight.position.set(0, 0, 4); scene.add(mouseLight);

  // etiquetas HTML presas às luzes
  const tags = $$('#nexusTags li');

  let textEdge = 0, textTop = 0, wideNow = true, W = 0, H = 0, mx = 0, my = 0, tmx = 0, tmy = 0, running = true, heroVisible = true;
  const hero = document.querySelector('.hero');
  function size() {
    W = box.clientWidth; H = box.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    const ht = document.querySelector('.hero-txt'), br = box.getBoundingClientRect();
    textEdge = ht ? ht.getBoundingClientRect().right - br.left + 10 : 0;
    textTop = ht ? ht.getBoundingClientRect().top - br.top : H;
    const ar = W / H, wide = ar > 1.0; wideNow = wide;
    // em pé (celular): o núcleo fica no alto da tela, acima do título
    const halfH = 9 * Math.tan(19 * Math.PI / 180);
    const topY = clamp(((textTop || H * 0.45) * 0.5) / H, 0.16, 0.3);
    world.position.x = wide ? Math.min(3.6, ar * 2.1) : 0;
    world.position.y = wide ? 0.25 : (0.5 - topY) * 2 * halfH;
    world.scale.setScalar(wide ? (ar < 1.35 ? 0.66 : 0.86) : clamp(ar * 0.82, 0.42, 0.6));
  }
  new ResizeObserver(size).observe(box); size();
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; touchT = performance.now(); }, { passive: true });
  // celular: inclinar o aparelho mexe a cena (Android libera direto; no iPhone fica o balanço automático)
  let gyro = false, touchT = -1e9;
  if (!fine && 'DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    addEventListener('deviceorientation', e => {
      if (e.gamma == null) return; gyro = true;
      tmx = clamp(e.gamma / 40, -0.6, 0.6); tmy = clamp((e.beta - 45) / 50, -0.5, 0.5);
    }, { passive: true });
  }
  new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }).observe(hero);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });

  const v = new THREE.Vector3(), cw = new THREE.Vector3(); const clock = new THREE.Clock();
  box.classList.add('live');
  function tick() {
    requestAnimationFrame(tick);
    const view = visibleView();
    if (!running || !heroVisible || !view || view.id !== 'v-inicio') return;
    const t = clock.getElapsedTime();
    if (!fine && !gyro && performance.now() - touchT > 2500) { tmx = Math.sin(t * 0.35) * 0.32; tmy = Math.cos(t * 0.27) * 0.16; }
    mx = lerp(mx, tmx, 0.05); my = lerp(my, tmy, 0.05);
    const s = clamp(scrollY / Math.max(1, hero.offsetHeight), 0, 1);

    core.rotation.y = t * 0.25; core.rotation.x = Math.sin(t * 0.4) * 0.25;
    shell.rotation.y = -t * 0.12; shell.rotation.z = t * 0.05;
    shell2.rotation.y = t * 0.07; shell2.rotation.x = -t * 0.04;
    const breathe = 1 + Math.sin(t * 1.6) * 0.04; core.scale.setScalar(breathe); coreGlow.material.opacity = 0.5 + Math.sin(t * 1.6) * 0.08;
    orbits.forEach(o => { o.g.rotation.z += o.speed * 0.01; });
    nodes.forEach(n => {
      const a = n.phase + t * n.o.speed * 0.9;
      n.m.position.set(Math.cos(a) * n.o.r, Math.sin(a) * n.o.r, 0);
    });
    nodes.forEach((n, i) => { n.m.getWorldPosition(v); rig.worldToLocal(v); linkPos.set([0, 0, 0, v.x, v.y, v.z], i * 6); });
    linkGeo.attributes.position.needsUpdate = true;
    links.material.opacity = 0.25 + Math.sin(t * 2.2) * 0.1;
    stars.rotation.y = t * 0.012;

    rig.rotation.y = mx * 0.6 + s * 0.9; rig.rotation.x = my * 0.35 - s * 0.25;
    camera.position.z = 9 - s * 2.2; camera.position.y = 0.4 + s * 0.6; if (wideNow) camera.lookAt(world.position.x * 0.35, world.position.y * 0.3, 0); else camera.lookAt(0, camera.position.y, 0);
    mouseLight.position.set(world.position.x + mx * 8, -my * 6, 4);
    renderer.render(scene, camera);

    // etiquetas
    nodes.forEach((n, i) => {
      const li = tags[i]; if (!li) return;
      n.m.getWorldPosition(v); core.getWorldPosition(cw);
      const behind = camera.position.distanceTo(v) > camera.position.distanceTo(cw) + 0.9;
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      li.style.transform = `translate3d(${(x + 14).toFixed(1)}px,${(y - 12).toFixed(1)}px,0)`;
      const overText = wideNow ? (x < textEdge && y > H * 0.15) : (y > textTop - 16);
      li.style.opacity = (behind || overText) ? '0' : (1 - s * 1.4).toFixed(2);
      const dim = overText ? 0.25 : 1; n.k = lerp(n.k ?? 1, dim, 0.12); n.m.scale.setScalar(0.55 + 0.45 * n.k); n.m.children[0].material.opacity = 0.95 * n.k;
    });
  }
  tick();
}

/* ---------- ligar tudo ---------- */
function scan() {
  splitWords(); bindTilt(); bindPress(); bindMagnet(); layoutRing();
  followEl = (fine && !reduce) ? document.querySelector('.view:not([hidden]) .tilt-follow') : null;
}
document.addEventListener('k8:view', () => setTimeout(scan, 0));
addEventListener('resize', () => layoutRing());
scan();
if (ring) { layoutRing(); paintRing(); }
requestAnimationFrame(onFrame);
nexus();


/* ---------- manifesto: palavras em 3D feitas de pontos, que se transformam na rolagem ---------- */
async function initManifesto() {
  const sec = document.getElementById('manifesto'), cv = document.getElementById('maniCv');
  if (!sec || !cv || reduce) return;
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
  let THREE;
  try { THREE = await import('/vendor/three.module.min.js'); } catch { return; }
  try { await document.fonts.load('800 200px Sora'); } catch { /* usa a fonte que tiver */ }

  const small = innerWidth < 768;
  const N = small ? 7000 : 16000;
  const WORDS = ['KAINOS', 'KAIRÓS', 'NEXUS', 'K8'];
  const items = $$('#maniList li');

  // desenha a palavra num canvas escondido e sorteia N pontos dentro das letras
  function sample(word) {
    const W = 1600, H = 520, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true });
    let size = word.length <= 2 ? 460 : 300;
    g.font = `800 ${size}px Sora, system-ui, sans-serif`;
    const mw = g.measureText(word).width; if (mw > W * 0.94) size *= (W * 0.94) / mw;
    g.font = `800 ${size}px Sora, system-ui, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(word, W / 2, H / 2 + size * 0.04);
    const d = g.getImageData(0, 0, W, H).data, inside = [];
    for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 3) if (d[(y * W + x) * 4 + 3] > 128) inside.push(x, y);
    const out = new Float32Array(N * 3), n = inside.length / 2;
    for (let i = 0; i < N; i++) {
      const k = n ? ((Math.random() * n) | 0) * 2 : 0;
      out[i * 3] = ((inside[k] + Math.random() * 3) / W - 0.5) * 10;
      out[i * 3 + 1] = -((inside[k + 1] + Math.random() * 3) / H - 0.5) * 10 * (H / W);
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.9;
    }
    return out;
  }
  const shapes = WORDS.map(sample);

  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); cam.position.z = 14;
  const geo = new THREE.BufferGeometry();
  const aFrom = new THREE.BufferAttribute(new Float32Array(shapes[0]), 3);
  const aTo = new THREE.BufferAttribute(new Float32Array(shapes[1]), 3);
  const rnd = new Float32Array(N * 3); for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();
  geo.setAttribute('position', aFrom); geo.setAttribute('aTo', aTo); geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(99, 99) }, uSize: { value: 1 }, uIn: { value: 0 } },
    vertexShader: `
      attribute vec3 aTo; attribute vec3 aRnd;
      uniform float uT, uTime, uSize, uIn; uniform vec2 uMouse;
      varying float vMix; varying float vA;
      void main(){
        float d = aRnd.x * 0.45;                                   // cada ponto parte num instante diferente
        float t = smoothstep(0.0, 1.0, clamp((uT - d) / 0.55, 0.0, 1.0));
        vec3 p = mix(position, aTo, t);
        float burst = sin(t * 3.14159);                            // no meio do caminho os pontos se espalham
        p += (aRnd - 0.5) * vec3(5.0, 3.2, 7.0) * burst;
        p.xy += vec2(sin(uTime * 0.9 + aRnd.y * 6.28), cos(uTime * 0.8 + aRnd.z * 6.28)) * 0.035;
        vec2 dm = p.xy - uMouse; float r = length(dm);             // o mouse empurra os pontos
        p.xy += normalize(dm + 0.0001) * 0.9 * exp(-r * r * 1.6);
        p.z += exp(-r * r * 1.6) * 1.2;
        p = mix((aRnd - 0.5) * vec3(26.0, 14.0, 18.0), p, uIn);    // entrada: vêm de longe
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (1.3 + aRnd.y * 1.9) * (14.0 / -mv.z);
        vMix = aRnd.z; vA = 0.35 + 0.65 * uIn;
      }`,
    fragmentShader: `
      varying float vMix; varying float vA;
      void main(){
        float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        vec3 c = mix(vec3(0.30, 0.48, 1.0), vec3(0.75, 0.82, 1.0), vMix);
        gl_FragColor = vec4(c, smoothstep(0.5, 0.05, r) * 0.85 * vA);
      }`
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);

  sec.classList.add('fx');
  let seg = 0, visible = false, running = !document.hidden, mx = 99, my = 99, tx = 0, ty = 0;
  function fit() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.position.z = cam.aspect < 0.9 ? 12.5 / (cam.aspect * 1.05) : 11.5;   // no celular a câmera recua para a palavra caber
    cam.updateProjectionMatrix();
    mat.uniforms.uSize.value = renderer.getPixelRatio() * (cam.aspect < 0.9 ? 1.6 : 1);
  }
  fit(); addEventListener('resize', fit);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '120px' }).observe(sec);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  if (fine) sec.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
    const hh = Math.tan((cam.fov * Math.PI) / 360) * cam.position.z; mx = nx * hh * cam.aspect; my = ny * hh; tx = nx; ty = ny;
  });
  sec.addEventListener('pointerleave', () => { mx = my = 99; tx = ty = 0; });

  const t0 = performance.now();
  (function loop(now) {
    requestAnimationFrame(loop);
    if (!visible || !running || sec.closest('[hidden]')) return;
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    const p = clamp(-r.top / (sec.offsetHeight - vh), 0, 0.9999);
    const enter = clamp((vh - r.top) / (vh * 0.9), 0, 1);
    const f = p * (WORDS.length - 1), s = Math.min(WORDS.length - 2, Math.floor(f));
    if (s !== seg) { seg = s; aFrom.array.set(shapes[s]); aTo.array.set(shapes[s + 1]); aFrom.needsUpdate = aTo.needsUpdate = true; }
    const local = f - s;
    mat.uniforms.uT.value = clamp((local - 0.3) / 0.6, 0, 1);        // segura a palavra, depois transforma
    mat.uniforms.uIn.value = 1 - Math.pow(1 - enter, 3);
    mat.uniforms.uTime.value = (now - t0) / 1000;
    mat.uniforms.uMouse.value.set(mx, my);
    pts.rotation.y = lerp(pts.rotation.y, tx * 0.28 + Math.sin((now - t0) / 4200) * 0.07, 0.06);
    pts.rotation.x = lerp(pts.rotation.x, -ty * 0.16, 0.06);
    const cur = local > 0.62 ? s + 1 : s;
    items.forEach((li, i) => li.classList.toggle('on', i === cur));
    renderer.render(scene, cam);
  })(t0);
}
initManifesto();


/* ---------- véu de pontos: entrada com o K8 e troca de página na cor do app ---------- */
const veil = (() => {
  if (reduce) return null;
  const cv = document.createElement('canvas'); cv.className = 'fx-veil'; cv.setAttribute('aria-hidden', 'true');
  const g = cv.getContext('2d'); if (!g) return null;
  let dpr = 1, W = 0, H = 0, raf = 0;
  function fit() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function start(draw, ms) {
    cancelAnimationFrame(raf); if (!cv.isConnected) document.body.appendChild(cv); fit();
    const t0 = performance.now(); let cut = 0;
    const skip = () => { if (!cut) cut = performance.now(); };
    const evs = ['pointerdown', 'wheel', 'keydown', 'touchstart'];
    evs.forEach(e => addEventListener(e, skip, { passive: true, once: true }));
    (function loop(now) {
      let t = (now - t0) / ms;
      if (cut) t = Math.max(t, 0.72 + (now - cut) / 260 * 0.28);        // quem toca ou rola pula para o fim
      if (t >= 1) { g.clearRect(0, 0, W, H); cv.remove(); evs.forEach(e => removeEventListener(e, skip)); return; }
      g.clearRect(0, 0, W, H); draw(g, t, W, H); raf = requestAnimationFrame(loop);
    })(t0);
  }
  return { start };
})();

async function introK8() {
  if (!veil || (location.hash && location.hash !== '#inicio')) return;
  try { if (sessionStorage.getItem('k8intro')) return; sessionStorage.setItem('k8intro', '1'); } catch { return; }
  try { await Promise.race([document.fonts.load('800 200px Sora'), new Promise(r => setTimeout(r, 500))]); } catch { /* segue */ }
  const W = innerWidth, H = innerHeight, size = Math.min(W * 0.5, H * 0.42, 420);
  const c = document.createElement('canvas'); c.width = Math.ceil(size * 1.8); c.height = Math.ceil(size * 1.2);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.font = `800 ${size}px Sora, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
  x.fillText('K8', c.width / 2, c.height / 2 + size * 0.04);
  const d = x.getImageData(0, 0, c.width, c.height).data, pts = [], step = W < 768 ? 5 : 4;
  for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) if (d[(yy * c.width + xx) * 4 + 3] > 128) {
    const tx = W / 2 - c.width / 2 + xx + (Math.random() - 0.5) * step, ty = H / 2 - c.height / 2 + yy + (Math.random() - 0.5) * step, a = Math.random() * 6.283, r = Math.max(W, H) * (0.55 + Math.random() * 0.5);
    pts.push({ tx, ty, sx: W / 2 + Math.cos(a) * r, sy: H / 2 + Math.sin(a) * r, a, k: Math.random(), s: 1.1 + Math.random() * 1.7 });
  }
  if (!pts.length) return;
  const ease = v => 1 - Math.pow(1 - v, 3);
  veil.start((g, t, w, h) => {
    const inn = ease(clamp(t / 0.5, 0, 1)), out = clamp((t - 0.72) / 0.28, 0, 1), o2 = out * out;
    g.fillStyle = `rgba(5,7,13,${(0.9 * clamp(t / 0.12, 0, 1) * (1 - out)).toFixed(3)})`; g.fillRect(0, 0, w, h);
    for (const p of pts) {
      const li = ease(clamp((inn - p.k * 0.35) / 0.65, 0, 1));
      let px = lerp(p.sx, p.tx, li), py = lerp(p.sy, p.ty, li);
      const far = Math.max(w, h) * 0.9 * o2 * (0.4 + p.k);
      px += Math.cos(p.a) * far; py += Math.sin(p.a) * far;
      g.fillStyle = p.k > 0.6 ? `rgba(191,208,255,${(1 - out).toFixed(3)})` : `rgba(76,123,255,${(1 - out).toFixed(3)})`;
      g.fillRect(px, py, p.s, p.s);
    }
  }, 2100);
}
introK8();

// ao abrir a página de um app, uma onda de pontos na cor dele atravessa a tela
let lastTap = { x: innerWidth / 2, y: innerHeight / 2 };
addEventListener('pointerdown', e => { lastTap = { x: e.clientX, y: e.clientY }; }, { passive: true });
let firstView = true;
document.addEventListener('k8:view', () => {
  if (firstView) { firstView = false; return; }
  if (!veil) return;
  const m = /^#app-(.+)$/.exec(location.hash); if (!m) return;
  const app = (window.K8?.apps || []).find(a => a.id === m[1]); if (!app) return;
  const n = innerWidth < 768 ? 420 : 900, ox = lastTap.x, oy = lastTap.y, R = Math.hypot(innerWidth, innerHeight);
  const ps = Array.from({ length: n }, () => ({ a: Math.random() * 6.283, v: 0.35 + Math.random() * 0.75, s: 1.4 + Math.random() * 3, k: Math.random() }));
  veil.start((g, t) => {
    const e = 1 - Math.pow(1 - t, 3);
    g.globalAlpha = (1 - t) * 0.9;
    for (const p of ps) {
      const r = R * e * p.v;
      g.fillStyle = p.k > 0.75 ? '#fff' : app.c;
      g.fillRect(ox + Math.cos(p.a) * r, oy + Math.sin(p.a) * r, p.s, p.s);
    }
    g.globalAlpha = 1;
  }, 750);
});

/* ---------- caso Lav.me: mapa de pontos com o raio de 1 km sendo analisado ---------- */
(function casoMapa() {
  const cv = document.getElementById('casoCv'), sec = document.getElementById('caso-lavme');
  if (!cv || !sec) return;
  const g = cv.getContext('2d'); if (!g) return;
  let W = 0, H = 0, dots = [], cx = 0, cy = 0, R = 0, visible = false;
  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
    cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W >= 900; cx = wide ? W * 0.72 : W * 0.5; cy = wide ? H * 0.5 : H * 0.74; R = Math.min(wide ? W * 0.24 : W * 0.46, H * 0.42);
    const gap = W < 768 ? 16 : 18; dots = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) {
      const d = Math.hypot(x - cx, y - cy), r = rnd();
      dots.push({ x, y, d, ang: Math.atan2(y - cy, x - cx), kind: d < R && r < 0.035 ? 1 : d < R && r < 0.09 ? 2 : 0, ph: rnd() * 6.283 });
    }
  }
  function draw(now) {
    g.clearRect(0, 0, W, H);
    const t = now / 1000, sweep = (t * 0.9) % 6.283, ring = (t * 0.35) % 1;
    for (const p of dots) {
      const inside = p.d < R;
      let diff = (sweep - p.ang) % 6.283; if (diff < 0) diff += 6.283;
      const glow = inside ? Math.max(0, 1 - diff / 1.6) : 0;
      const pulse = inside ? Math.max(0, 1 - Math.abs(p.d / R - ring) * 9) : 0;
      let a = 0.07 + (inside ? 0.1 : 0) + glow * 0.55 + pulse * 0.25, s = 1.4, col = '191,208,255';
      if (p.kind === 1) { col = '232,69,44'; a = 0.5 + glow * 0.5; s = 3.2; }
      else if (p.kind === 2) { col = '245,158,11'; a = 0.45 + glow * 0.5; s = 2.6; }
      else if (glow > 0.05) col = '252,211,77';
      g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`;
      g.beginPath(); g.arc(p.x, p.y, s * (1 + glow * 0.5), 0, 6.283); g.fill();
    }
    g.strokeStyle = 'rgba(252,211,77,.35)'; g.lineWidth = 1; g.setLineDash([4, 6]);
    g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#FCD34D'; g.beginPath(); g.arc(cx, cy, 5, 0, 6.283); g.fill();
    g.fillStyle = 'rgba(252,211,77,.25)'; g.beginPath(); g.arc(cx, cy, 5 + 9 * (0.5 + 0.5 * Math.sin(t * 2.4)), 0, 6.283); g.fill();
  }
  build(); addEventListener('resize', build);
  if (reduce) { draw(1500); return; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !W) build(); }, { rootMargin: '80px' }).observe(sec);
  (function loop(now) { requestAnimationFrame(loop); if (visible && !document.hidden && !sec.closest('[hidden]')) draw(now); })(0);
})();
