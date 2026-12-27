/* Page logic: start page, category pages, demos and downloads. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];
const letters = t => `<span class="sr">${t}</span>` + t.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(l => `<span>${l}</span>`).join('')}</span>`).join('');

/* ---------- Sound, off until someone turns it on ---------- */
let ac = null, loud = false;
function boom(size = 1, delay = 0) {
  if (!loud) return;
  const t = ac.currentTime + delay, len = .35 + size * .5, b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(110, t + len); g.gain.value = .22 * Math.min(1.6, size);
  s.connect(f).connect(g).connect(ac.destination); s.start(t);
}
function blip(freq = 520, len = .07, vol = .05) {
  if (!loud) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 1.35, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
$('snd').addEventListener('click', () => {
  loud = !loud;
  if (loud) { ac ??= new AudioContext(); ac.resume(); blip(440, .16, .08); }
  $('snd').setAttribute('aria-pressed', loud);
});

/* ---------- Static parts ---------- */
$('nav').innerHTML = `<i class="pill"></i><a href="#start" data-i="0" aria-label="Fiete_YTX, zum Anfang"><span class="long">Fiete_YTX</span><span class="short">F_</span></a>` +
  CATS.map((c, i) => `<a href="#${c.id}" data-i="${i + 1}">${c.tiny ? `<span class="long">${c.nav}</span><span class="short">${c.tiny}</span>` : c.nav}</a>`).join('') +
  `<a href="#socials" data-i="${CATS.length + 1}" aria-label="Socials"><span class="long">Socials</span><span class="short">@</span></a>`;
$('foot-name').innerHTML = letters('Fiete_YTX');
$('foot').innerHTML = CATS.map(c => `<a href="#${c.id}">${c.nav}</a>`).join('') + '<a href="#hinweise">Hinweise und Datenschutz</a><button type="button" id="trophies"></button><a href="#start">Nach oben</a>';
const icon = s => `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="${s.d}"/></svg>`;
$('foot-soc').innerHTML = SOCIALS.map(s => s.url ? `<a href="${s.url}" target="_blank" rel="noopener me" aria-label="${s.name}: ${s.user}">${icon(s)}</a>` : `<a href="#socials" aria-label="${s.name}: ${s.user}">${icon(s)}</a>`).join('');
/* A link can carry data-pose: point at it and the cloud turns into that figure */
const links = c => c.links.map(([label, url, pose]) => `<a class="btn" href="${url}"${url[0] === '#' ? '' : ' target="_blank" rel="noopener"'}${pose ? ` data-pose="${pose}"` : ''}>${label}</a>`).join('');
$('dock').innerHTML = CATS.filter(c => c.id !== 'videos').flatMap(c => c.links.map(([label, url, pose]) => `<a class="ghost" href="${url}"${url[0] === '#' ? '' : ' target="_blank" rel="noopener"'} data-pose="${pose || c.id}" style="--a:${c.a};--on:${c.on}">${label}</a>`)).join('');
$('scenes').outerHTML = CATS.map((c, i) => `
  <section class="scene" style="--accent:${c.a};--onaccent:${c.on}"><div><div class="txt">
    <h2 class="big">${letters(c.name)}</h2><p>${c.short}</p><div class="row">${links(c)}<a class="ghost" href="#${c.id}" aria-label="Mehr über ${c.name}">Mehr dazu</a></div>
  </div></div></section>`).join('') + `
  <section class="scene last" id="soc-scene"><div><div class="txt">
    <h2 class="big">${letters('Socials')}</h2><p>Hier findest du mich.</p>
    <div class="soc">${SOCIALS.map((s, i) => {
      const inner = `${icon(s)}<b>${s.name}</b><span>${s.user}</span>`, look = `data-soc="${i}" style="--c:${s.a};--o:${s.on}"`;
      return s.url ? `<a ${look} href="${s.url}" target="_blank" rel="noopener me">${inner}</a>` : `<button ${look} type="button" data-copy="${s.user}" aria-label="${s.name}: ${s.user}, Namen kopieren">${inner}</button>`;
    }).join('')}</div>
  </div></div></section>`;

/* ---------- Socials: the cloud turns into the logo of the account you point at ---------- */
const SOC = CATS.length + 1;                            /* scene number */
let soc = 0, socHeld = false, socNext = 0;
function showSoc(i) {
  if (i === soc) return;
  soc = i;
  if (FX) FX.order[SOC] = SOCIALS[i].id;
  if (marked === SOC) mark(SOC, true);
}
{
  const box = document.querySelector('.soc'), hit = e => e.target.closest?.('[data-soc]');
  for (const n of ['pointerover', 'focusin']) box.addEventListener(n, e => { const b = hit(e); if (b) { socHeld = true; if (+b.dataset.soc !== soc) blip(420 + b.dataset.soc * 90); showSoc(+b.dataset.soc); } });
  for (const n of ['pointerleave', 'focusout']) box.addEventListener(n, () => { socHeld = false; socNext = performance.now() + 4500; });
  box.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const out = b.querySelector('span'), ok = await copy(b.dataset.copy);
    out.textContent = ok ? 'Name kopiert' : 'Kopieren geht hier nicht';
    if (ok) blip(760);
    setTimeout(() => out.textContent = b.dataset.copy, 1800);
  });
}

/* ---------- Figures on demand ---------- */
let held = 0, backTimer = 0;                            /* until then the cloud keeps the figure somebody asked for */
function pose(shape, ms = 7000, center = false) {
  if (!FX) return;
  clearTimeout(backTimer);
  held = performance.now() + ms;
  FX.view.center = center;
  FX.morph(shape);
  backTimer = setTimeout(unpose, ms);
}
function unpose() {
  clearTimeout(backTimer);
  if (!held) return;
  held = 0;
  if (current && !current.info) FX.morph(current.id);
}
{
  const hit = e => e.target.closest?.('[data-pose]');
  for (const n of ['pointerover', 'focusin']) document.addEventListener(n, e => {
    const a = hit(e);
    if (!a || e.pointerType === 'touch' || (e.relatedTarget && a.contains(e.relatedTarget))) return;
    pose(a.dataset.pose, 60000, !!a.closest('.hero'));
    blip(480);
  });
  for (const n of ['pointerout', 'focusout']) document.addEventListener(n, e => {
    const a = hit(e);
    if (!a || a.contains(e.relatedTarget)) return;
    clearTimeout(backTimer);
    backTimer = setTimeout(unpose, 500);
  });
}

/* Write a sentence letter by letter; returns a function that stops it */
function type(out, text) {
  if (calm) { out.textContent = text; return () => {}; }
  let i = 0;
  out.textContent = '';
  const timer = setInterval(() => {
    out.textContent = text.slice(0, ++i);
    if (text[i - 1] !== ' ') { FX?.talk(.3); if (i % 2) blip(300 + Math.random() * 160, .05, .035); }
    if (i >= text.length) clearInterval(timer);
  }, 26);
  return () => clearInterval(timer);
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    /* no clipboard permission: copy through a hidden field */
    const t = document.createElement('textarea'), was = document.activeElement;
    t.value = text; t.style.cssText = 'position:fixed;opacity:0'; t.readOnly = true;
    document.body.append(t); t.select();
    const ok = document.execCommand('copy');
    t.remove(); was?.focus({preventScroll: true});
    return ok;
  }
}

/* ---------- Trophies: kept only until the page is closed ---------- */
const TROPHIES = {
  boom: ['Alles kaputt', 'Klick mitten in den Namen auf der Startseite.'],
  hud: ['Innenarchitekt', 'Verschieb eine Anzeige im HUD-Baukasten.'],
  big: ['Größter Knall', 'Zünde bei den Spielen eine Batterie.'],
  hacker: ['Fritten-Hacker', 'Ernte eine Hacker-Fritte.'],
  rule: ['Bürgermeister', 'Würfle fünf neue Regeln für die Stadt.'],
  talk: ['Quasselstrippe', 'Stell dem kleinen Jarvis drei Fragen.'],
  deep: ['Grundstein', 'Scroll auf der Startseite bis ganz nach unten.'],
  goose: ['Gans geheim', 'Frag Jarvis nach einem bestimmten Tier.']
};
const won = new Set();
let toastTimer = 0;
function toast(title, text) {
  $('toast').innerHTML = `<b>${title}</b><span>${text}</span>`;
  $('toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('on'), 4200);
}
const countTrophies = () => $('trophies').textContent = `Fortschritte: ${won.size} von ${Object.keys(TROPHIES).length}`;
function win(id) {
  if (won.has(id)) return;
  won.add(id);
  countTrophies();
  toast('Fortschritt erzielt!', TROPHIES[id][0]);
  blip(660, .12, .08); setTimeout(() => blip(990, .25, .08), 130);
}
countTrophies();
$('trophies').addEventListener('click', () => {
  $('shelf-list').innerHTML = Object.entries(TROPHIES).map(([id, [name, how]]) => `<li${won.has(id) ? ' class="won"' : ''}><b>${name}</b><span>${how}</span></li>`).join('');
  $('shelf').showModal();
});

/* ---------- Demos ---------- */
let stopDemo = null;
const DEMOS = {
  jarvis: {
    inHead: true,
    html: `<div class="row">${['Hey Jarvis', 'Wie spät ist es?', 'Bau mir ein Haus', 'Clip das'].map((t, i) => `<button class="ghost" type="button" data-say="${i}">${t}</button>`).join('')}</div>
      <div id="say" class="glass" aria-live="polite"><b>Klick auf einen Satz</b><span></span></div>
      <p class="note">Demo mit festen Antworten. Der echte Jarvis läuft auf meinem PC.</p>`,
    run(el) {
      let stop = () => {};
      const answer = [
        () => ['Hallo Fiete. Was kann ich für dich tun?', 'jarvis'],
        () => { const d = new Date(); return [`Es ist ${d.getHours()} Uhr${d.getMinutes() ? ' ' + d.getMinutes() : ''}.`, 'clock']; },
        () => ['Klar. Ein Haus mit rotem Dach, zwei Fenstern und Schornstein.', 'house'],
        () => ['Gemacht. Die letzten 60 Sekunden sind gespeichert.', 'jarvis']];
      const click = e => {
        const b = e.target.closest('[data-say]');
        if (!b) return;
        stop();
        const [text, shape] = answer[b.dataset.say]();
        const [you, out] = $('say').children;
        you.textContent = `Du: ${b.textContent}`;
        pose(shape);
        if (b.dataset.say === '3') FX?.shock(innerWidth * .72, innerHeight * .5, 1.4);
        stop = type(out, text);
      };
      el.addEventListener('click', click);
      return () => stop();
    }
  },

  'minecraft-mod': {
    title: 'Bau dir dein HUD', text: 'Schalte Anzeigen an und aus, zieh sie an eine andere Stelle und such dir eine Farbe aus. Das ist ein Nachbau im Browser, nicht das echte Spiel.',
    html: `<div class="game"><canvas></canvas></div><div class="tools" id="tog"></div><div class="tools" id="col" role="group" aria-label="Farbe der Anzeigen"></div>`,
    run(el) {
      const game = el.querySelector('.game'), cv = game.querySelector('canvas'), g = cv.getContext('2d');
      let walk = 0, watch = 0, run = false, fps = 60, raf = 0, last = performance.now(), seen = true;
      const tick = (id, html) => { const n = $('h-' + id)?.firstElementChild; if (n && n.innerHTML !== html) n.innerHTML = html; };
      const two = n => String(n).padStart(2, '0');
      const HUDS = [
        ['pos', 'Koordinaten', 1, 3, 5, '<div></div>'],
        ['time', 'Uhrzeit', 1, 80, 5, '<div></div>'],
        ['gear', 'Werkzeug', 1, 3, 62, '<div></div>'],
        ['list', 'Checkliste', 1, 72, 48, `<div>${['Eisen holen', 'Farm bauen', 'Netherportal'].map((t, i) => `<button type="button" data-todo aria-pressed="${!i}">${i ? '☐' : '☑'} ${t}</button>`).join('')}</div>`],
        ['watch', 'Stoppuhr', 0, 42, 5, '<div></div>'],
        ['fps', 'Leistung', 0, 3, 32, '<div></div>']];
      if (innerWidth < 760) { HUDS[1][3] = 68; HUDS[3][3] = 55; HUDS[3][4] = 28; HUDS[4][3] = 34; HUDS[4][4] = 16; }
      const COLS = [['#ffffff', 'Weiß'], ['#59ffcf', 'Türkis'], ['#ffe14d', 'Gelb'], ['#ff8fc0', 'Rosa'], ['#9db4ff', 'Blau']];
      $('tog').innerHTML = HUDS.map(h => `<button class="ghost" type="button" data-hud="${h[0]}" aria-pressed="${!!h[2]}">${h[1]}</button>`).join('');
      $('col').innerHTML = COLS.map((c, i) => `<button class="sw" type="button" style="--c:${c[0]}" data-col="${c[0]}" aria-pressed="${!i}" aria-label="${c[1]}"></button>`).join('');
      for (const h of HUDS) game.insertAdjacentHTML('beforeend', `<div class="hud" id="h-${h[0]}" tabindex="0" role="group" aria-label="${h[1]}, mit Pfeiltasten verschieben" style="left:${h[3]}%;top:${h[4]}%"${h[2] ? '' : ' hidden'}>${h[5]}</div>`);

      const move = (n, x, y) => {
        const G = game.getBoundingClientRect();
        n.style.left = Math.max(0, Math.min(G.width - n.offsetWidth, x)) / G.width * 100 + '%';
        n.style.top = Math.max(0, Math.min(G.height - n.offsetHeight, y)) / G.height * 100 + '%';
      };
      let grab = null, dragged = false; /* the click that ends a drag must not press anything */
      game.addEventListener('pointerdown', e => {
        const n = e.target.closest('.hud');
        dragged = false;
        if (n) grab = {n, x: e.clientX - n.offsetLeft, y: e.clientY - n.offsetTop, sx: e.clientX, sy: e.clientY, moved: false, id: e.pointerId};
      });
      game.addEventListener('pointermove', e => {
        if (!grab || grab.id !== e.pointerId) return;
        if (!grab.moved && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 4) { grab.moved = true; game.setPointerCapture(e.pointerId); win('hud'); }
        if (grab.moved) move(grab.n, e.clientX - grab.x, e.clientY - grab.y);
      });
      const drop = () => { dragged = !!grab?.moved; grab = null; };
      game.addEventListener('pointerup', drop);
      game.addEventListener('pointercancel', drop);
      game.addEventListener('keydown', e => {
        if (e.target.id === 'h-watch' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return e.target.click(); }
        const d = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12]}[e.key];
        if (!d || !e.target.matches('.hud')) return;
        e.preventDefault();
        move(e.target, e.target.offsetLeft + d[0], e.target.offsetTop + d[1]);
        win('hud');
      });
      el.addEventListener('click', e => {
        if (dragged && game.contains(e.target)) return void (dragged = false);
        const t = e.target.closest('[data-hud]'), c = e.target.closest('[data-col]'), todo = e.target.closest('[data-todo]');
        if (t) { const n = $('h-' + t.dataset.hud), on = n.hidden; n.hidden = !on; t.setAttribute('aria-pressed', on); blip(on ? 620 : 360); }
        if (c) { game.style.setProperty('--hud', c.dataset.col); el.querySelectorAll('[data-col]').forEach(x => x.setAttribute('aria-pressed', x === c)); blip(700); }
        if (todo) { const on = todo.getAttribute('aria-pressed') !== 'true'; todo.setAttribute('aria-pressed', on); todo.textContent = (on ? '☑' : '☐') + todo.textContent.slice(1); blip(on ? 820 : 420); }
        if (e.target.closest('#h-watch')) { run = !run; blip(run ? 760 : 500); }
      });

      const tall = i => Math.round(4.2 + 1.7 * Math.sin(i * .33) + 1.3 * Math.sin(i * .12 + 1));
      function paint() {
        const B = 9, H = 126, W = Math.round(H * game.clientWidth / Math.max(1, game.clientHeight));
        if (cv.width !== W) { cv.width = W; cv.height = H; }
        const box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
        ['#3f9fe8', '#5cb4f0', '#7fc8f6', '#a5dbfa', '#cdeefc'].forEach((c, i) => box(0, i * 20, W, 46, c));
        box(W * .72, 14, 16, 16, '#fff6c2');
        for (let i = 0; i < 6; i++) { const x = ((i * 67 - walk * .25) % (W + 70) + W + 70) % (W + 70) - 40; box(x, 14 + i % 3 * 13, 30, 6, '#ffffff'); box(x + 6, 10 + i % 3 * 13, 16, 4, '#ffffff'); }
        for (let x = -1; x < W / 14 + 2; x++) { const i = x + Math.floor(walk * .4 / 14), h = 34 + 12 * Math.sin(i * .5) + 8 * Math.sin(i * .21); box(x * 14 - walk * .4 % 14, H - h, 14, h, '#5fa9a0'); }
        const s = Math.floor(walk / B), o = walk % B;
        for (let x = -3; x < W / B + 3; x++) {
          const i = x + s, h = tall(i), X = x * B - o, top = H - h * B;
          for (let y = 0; y < h; y++) { const c = y === 0 ? '#58b947' : y < 3 ? '#8a5a35' : '#7d8290'; box(X, top + y * B, B, B, c); box(X + (i * 5 + y * 3) % 6, top + y * B + 2 + (i + y) % 4, 2, 2, y === 0 ? '#74d45d' : y < 3 ? '#74492a' : '#696e7c'); }
          if (((i % 11) + 11) % 11 === 4) { box(X + 2, top - 26, 5, 26, '#6b4526'); box(X - 12, top - 44, 33, 20, '#2f8f3a'); box(X - 6, top - 52, 21, 9, '#3da546'); }
        }
        const tx = W * .5, ty = H - tall(s + Math.round(tx / B)) * B, hop = Math.floor(walk / 4) % 2;
        box(tx - 9, ty - 11 - hop, 18, 8, '#2f8f3a'); box(tx - 6, ty - 14 - hop, 12, 4, '#46b545'); box(tx + 8, ty - 11 - hop, 8, 7, '#8be36a'); box(tx + 13, ty - 9 - hop, 2, 2, '#10201a'); box(tx - 8, ty - 3, 4, 3, '#8be36a'); box(tx + 4, ty - 3, 4, 3, '#8be36a');
        const hx = W / 2 - 58;
        box(hx - 1, H - 15, 119, 14, 'rgba(0,0,0,.6)');
        for (let i = 0; i < 9; i++) { box(hx + 1 + i * 13, H - 13, 11, 10, i === 2 ? '#d7dbe6' : '#7f8696'); box(hx + 4 + i * 13, H - 10, 5, 4, ['#c98a4b', '#e9e9f2', '#7de3e8', '#58b947', '#ff6a5a', '#ffd34d', '#8a5a35', '#b48bff', '#4a4f5e'][i]); }
      }
      function loop(now) {
        raf = requestAnimationFrame(loop);
        const real = (now - last) / 1000, dt = Math.min(.1, real);
        last = now;
        if (dt) fps += (1 / dt - fps) * .05;
        if (run) watch += real;
        if (!seen) return;
        if (!calm) walk += dt * 13;
        paint();
        const s = Math.floor(walk / 9), d = new Date(), left = Math.max(2, Math.round(16 - walk / 13 * .5 % 14));
        tick('pos', `X ${128 + s}<br>Y ${60 + tall(s)}<br>Z -64`);
        tick('time', `${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`);
        tick('watch', `${two(Math.floor(watch / 60))}:${two(Math.floor(watch % 60))},${Math.floor(watch * 10 % 10)}<br>${run ? 'Klick: Stopp' : 'Klick: Start'}`);
        tick('fps', `${Math.round(fps)} FPS`);
        tick('gear', `Helm 82 %<span class="bar"><i style="width:82%"></i></span>Spitzhacke ${left} %<span class="bar"><i class="${left < 10 ? 'low' : ''}" style="width:${left}%"></i></span>${left < 10 ? 'Fast kaputt!' : ''}`);
      }
      const io = new IntersectionObserver(e => seen = e[0].isIntersecting);
      io.observe(game);
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); io.disconnect(); };
    }
  },

  spiele: {
    title: 'Zünd selbst was an', text: 'Klick in den Himmel. Jeder Knall bringt Geld, und damit werden größere Böller frei, so wie in KRAWUMM!',
    html: `<div class="sky" id="sky" tabindex="0" role="button" aria-label="Böller zünden"><output id="cash">1 $<small>Noch nichts gezündet</small></output></div><div class="tools" id="kind"></div>`,
    after: CATS[2].links[0],
    run() {
      const KIND = [['Knallerbse', 0, 1], ['Böller', 12, 4], ['Rakete', 60, 12], ['Batterie', 220, 50]];
      let cash = 1, shots = 0, now = 0, open = 1;
      const draw = () => {
        $('cash').innerHTML = `${cash.toLocaleString('de-DE')} $<small>${shots ? `${shots} Mal gezündet` : 'Noch nichts gezündet'}</small>`;
        $('kind').innerHTML = KIND.map((k, i) => `<button class="ghost" type="button" data-kind="${i}" aria-pressed="${i === now}"${i < open ? '' : ' disabled'}>${k[0]}${i < open ? '' : ` ab ${k[1]} $`}</button>`).join('');
      };
      const fire = (cx, cy) => {
        const [x, y] = FX ? FX.world(cx, cy) : [0, 0], vis = FX ? 1 : 0;
        shots++; cash += KIND[now][2];
        if (now === 3) win('big');
        const was = open;
        while (open < KIND.length && cash >= KIND[open][1]) open++;
        if (open > was) { now = open - 1; blip(660, .3, .08); }
        if (vis) {
          if (now === 0 || KIND[now][2] === 1) { FX.burst(x, y, 90, 13); boom(.3); }
          else if (now === 1) { FX.burst(x, y, 260, 24); FX.burst(x, y, 90, 9); boom(.8); }
          else if (now === 2) { FX.rise(x, y); FX.burst(x, y, 520, 30, .75); boom(1.2, .75); }
          else for (let i = 0; i < 6; i++) { const X = x + (i - 2.5) * 4.2, Y = y + Math.sin(i * 2.1) * 3; FX.rise(X, Y, i * .17); FX.burst(X, Y, 300, 24, .75 + i * .17); boom(1, .75 + i * .17); }
        }
        draw();
      };
      $('sky').addEventListener('pointerdown', e => fire(e.clientX, e.clientY));
      $('sky').addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        const b = $('sky').getBoundingClientRect();
        fire(b.left + b.width * (.2 + Math.random() * .6), b.top + b.height * (.2 + Math.random() * .4));
      });
      $('kind').addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (b) { now = +b.dataset.kind; draw(); blip(560); } });
      draw();
    },
    more: {
      title: 'Fritten-Garten', text: 'Pflanzen, kurz warten, ernten. Mit gedrückter Maus gehen mehrere Beete auf einmal. Im echten Papa Frita gibt es 19 Sorten und Pets.',
      html: `<div class="glass garden"><output id="purse"></output><div class="tools" id="seeds"></div><div class="beds" id="beds"></div></div>`,
      after: CATS[2].links[1],
      run(el) {
        /* name, price, yield, seconds, colours of the bag and of the fries */
        const SEEDS = [['Papa Frita', 1, 3, 3, '#e8283c', '#ffd24a', '#f0a820'], ['Ice', 8, 22, 5, '#2f7fd6', '#d2f6ff', '#7fd4f5'], ['Lava', 40, 110, 7, '#47120c', '#ff8a2b', '#e0301a'], ['Hacker', 200, 600, 9, '#0c2b18', '#5dff7a', '#12a344']];
        const beds = [...Array(12)].map(() => ({kind: -1, t: 0, shown: ''}));
        let cash = 3, now = 0, open = 1;
        $('beds').innerHTML = beds.map((_, i) => `<button type="button" data-bed="${i}"><canvas width="16" height="16"></canvas></button>`).join('');
        const nodes = [...$('beds').children];
        const draw = () => {
          while (open < SEEDS.length && cash >= SEEDS[open][1]) open++;
          $('purse').innerHTML = `${cash.toLocaleString('de-DE')} $`;
          $('seeds').innerHTML = SEEDS.map((s, i) => `<button class="ghost" type="button" data-seed="${i}" aria-pressed="${i === now}"${i < open ? '' : ' disabled'}>${s[0]}, ${s[1]} $</button>`).join('');
        };
        const paint = () => beds.forEach((b, i) => {
          const s = SEEDS[b.kind], p = s ? Math.min(1, (performance.now() - b.t) / 1000 / s[3]) : 0, step = s ? p >= 1 ? 'ripe' : Math.floor(p * 5) : 'empty';
          if (b.shown === b.kind + ':' + step) return;
          b.shown = b.kind + ':' + step;
          const g = nodes[i].firstChild.getContext('2d'), box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
          g.clearRect(0, 0, 16, 16);
          box(0, 12, 16, 4, '#6b4427'); box(0, 12, 16, 1, '#8a5a35'); box(3, 14, 2, 1, '#4d2f1a'); box(10, 13, 3, 1, '#4d2f1a');
          if (step === 'ripe') {
            [[4, 4], [5, 2], [7, 3], [8, 1], [10, 3], [11, 5]].forEach(([x, y], n) => box(x, y, 1, 8, s[5 + n % 2]));
            box(6, 5, 1, 4, s[6]); box(9, 4, 1, 4, s[5]);
            box(3, 7, 10, 6, s[4]); box(5, 9, 6, 2, '#ffffff'); box(4, 13, 8, 1, s[4]);
          } else if (s) {
            const h = 2 + step * 1.6 | 0;
            box(7, 12 - h, 2, h, '#3f9b3a'); box(5, 13 - h, 2, 1, '#74d45d'); box(9, 12 - h, 2, 1, '#74d45d');
            if (step > 2) { box(4, 10, 3, 1, '#58b947'); box(9, 9, 3, 1, '#58b947'); }
          }
          nodes[i].classList.toggle('ripe', step === 'ripe');
          nodes[i].setAttribute('aria-label', `Beet ${i + 1}: ${step === 'ripe' ? s[0] + ' ernten' : s ? s[0] + ' wächst' : 'leer, pflanzen'}`);
        });
        const work = node => {
          const i = +node.dataset.bed, b = beds[i], s = SEEDS[b.kind];
          if (s && performance.now() - b.t >= s[3] * 1000) {
            cash += s[2]; b.kind = -1;
            blip(620 + i * 25);
            if (s[0] === 'Hacker') win('hacker');
            if (FX) { const r = node.getBoundingClientRect(), hex = n => [1, 3, 5].map(k => parseInt(s[n].slice(k, k + 2), 16) / 255); FX.burst(...FX.world(r.left + r.width / 2, r.top + r.height / 2), 60, 9, 0, [hex(5), hex(6)]); }
          } else if (!s && cash >= SEEDS[now][1]) { cash -= SEEDS[now][1]; b.kind = now; b.t = performance.now(); blip(300 + i * 12); }
          else return;
          draw(); paint();
        };
        let swept = false; /* a sweep has done the work already, the click after it does nothing */
        $('beds').addEventListener('pointerover', e => { const n = e.target.closest('[data-bed]'); if (n && e.buttons === 1 && !n.contains(e.relatedTarget)) { swept = true; work(n); } });
        $('beds').addEventListener('pointerdown', e => { const n = e.target.closest('[data-bed]'); swept = false; if (n && e.pointerType === 'mouse' && e.button === 0) { swept = true; work(n); } });
        $('beds').addEventListener('click', e => { const n = e.target.closest('[data-bed]'); if (n && !swept) work(n); swept = false; });
        $('seeds').addEventListener('click', e => { const n = e.target.closest('[data-seed]'); if (n) { now = +n.dataset.seed; draw(); blip(560); $('seeds').children[now].focus({preventScroll: true}); } });
        draw(); paint();
        const timer = setInterval(paint, 200);
        return () => clearInterval(timer);
      }
    }
  },

  videos: {
    title: 'Regel-Maschine', text: 'Würfelt neue Regeln für „In this town“. Klick auf einen Teil, um nur ihn zu tauschen.',
    html: `<div class="glass rule"><p lang="en">In this town, <button type="button" data-r="0"></button> <button type="button" data-r="1"></button> <button type="button" data-r="2"></button>.</p>
      <div class="tools"><button class="btn" type="button" id="roll">Neue Regel</button><button class="ghost" type="button" id="copy">Kopieren</button></div></div>`,
    run(el) {
      const REEL = [
        ['every excuse', 'every lie', 'your homework', 'every goose', 'the last person awake', 'whoever sneezes first', 'your shadow', 'every birthday wish', 'the loudest neighbor', 'every lost sock', 'your reflection', 'the school bell'],
        ['becomes true', 'turns into a goose', 'has to be said twice', 'belongs to the mayor', 'gets a driving license', 'costs one memory', 'votes for the mayor', 'moves next door', 'starts to sing', 'has to go to school', 'is arrested', 'gets a birthday party'],
        ['the next day', 'at midnight', 'every Monday', 'until someone laughs', 'before breakfast', 'when it rains', 'after three lies', 'for exactly one hour']];
      const now = ['', '', ''], timers = [];
      let rolls = 0;
      const spin = i => {
        const n = el.querySelector(`[data-r="${i}"]`);
        let t = pick(REEL[i]);
        while (t === now[i]) t = pick(REEL[i]);
        now[i] = t;
        clearInterval(timers[i]);
        if (calm) return void (n.textContent = t);
        let k = 0;
        timers[i] = setInterval(() => {
          k += .9 + i * .1;
          n.textContent = [...t].map((c, j) => j < k - 6 || c === ' ' ? c : 'abcdefghijklmnoprstuvwz'[Math.floor(Math.random() * 23)]).join('').slice(0, Math.ceil(k * 1.6));
          if (Math.floor(k) % 3 === 0) blip(260 + k * 22, .03, .025);
          if (k - 6 >= t.length) { n.textContent = t; clearInterval(timers[i]); }
        }, 28);
      };
      el.querySelector('.rule>p').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) spin(+b.dataset.r); });
      $('roll').addEventListener('click', () => { if (++rolls === 5) win('rule'); [0, 1, 2].forEach(spin); FX?.shock(innerWidth * .5, innerHeight * .5, .8); });
      $('copy').addEventListener('click', async () => {
        $('copy').textContent = await copy(`In this town, ${now.join(' ')}.`) ? 'Kopiert' : 'Kopieren geht hier nicht';
        setTimeout(() => { if ($('copy')) $('copy').textContent = 'Kopieren'; }, 1800);
      });
      [0, 1, 2].forEach(i => { now[i] = REEL[i][0]; el.querySelector(`[data-r="${i}"]`).textContent = now[i]; });
      return () => timers.forEach(clearInterval);
    }
  },

  zuruf: {
    title: 'Zupf an der Schnur', text: 'Zuruf sieht aus wie ein Dosentelefon. Im Anruf schwingt die Schnur mit euren Stimmen, hier, wenn du daran ziehst. Ist der Ton an, hörst du sie auch.',
    html: `<div class="glass"><canvas id="string" tabindex="0" role="button" aria-label="An der Schnur zupfen" style="display:block;width:100%;height:280px;border-radius:28px;cursor:grab;touch-action:pan-y"></canvas></div>`,
    run() {
      const cv = $('string'), g = cv.getContext('2d'), n = 60, y = new Float32Array(n), v = new Float32Array(n);
      let raf = 0, held = false, last = performance.now();
      const pull = (i, h) => { v.fill(0); for (let k = 0; k < n; k++) y[k] = h * (k < i ? k / i : (n - 1 - k) / (n - 1 - i)); };
      const at = e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - 90) / (r.width - 180); pull(Math.max(3, Math.min(n - 4, Math.round(x * n))), Math.max(-110, Math.min(110, e.clientY - r.top - r.height / 2))); };
      const free = () => { if (!held) return; held = false; blip(180 + Math.max(...y.map(Math.abs)) * 4, .5, .12); };
      cv.addEventListener('pointerdown', e => { held = true; cv.setPointerCapture(e.pointerId); at(e); });
      cv.addEventListener('pointermove', e => { if (held) at(e); });
      cv.addEventListener('pointerup', free);
      cv.addEventListener('pointercancel', free);
      cv.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); held = true; pull(20, 80); free(); });
      const can = (x, side) => {
        g.fillStyle = '#1f5a67'; g.beginPath(); g.roundRect(x - 26, -38, 52, 76, 8); g.fill();
        g.fillStyle = '#ffc145'; g.fillRect(x - 12, -38, 24, 76);
        g.fillStyle = '#e8f1f2'; g.beginPath(); g.roundRect(x + side * 26 - 5, -44, 10, 88, 5); g.fill();
      };
      (function loop(now) {
        raf = requestAnimationFrame(loop);
        const px = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
        if (cv.width !== Math.round(W * px)) { cv.width = Math.round(W * px); cv.height = Math.round(H * px); }
        for (let s = Math.min(24, Math.round((now - last) / 2)); s > 0 && !held; s--) {
          for (let k = 1; k < n - 1; k++) v[k] = (v[k] + (y[k - 1] + y[k + 1] - 2 * y[k]) * .12) * .9985;
          for (let k = 1; k < n - 1; k++) y[k] += v[k];
        }
        last = now;
        g.setTransform(px, 0, 0, px, 0, H / 2 * px);
        g.clearRect(0, -H / 2, W, H);
        g.strokeStyle = '#ffc145'; g.lineWidth = 4; g.lineJoin = g.lineCap = 'round';
        g.beginPath();
        for (let k = 0; k < n; k++) g.lineTo(80 + k / (n - 1) * (W - 160), y[k]);
        g.stroke();
        can(54, -1); can(W - 54, 1);
      })(last);
      if (!calm) pull(20, 70);
      return () => cancelAnimationFrame(raf);
    }
  }
};

/* ---------- Pages ---------- */
let current = null, homeScroll = 0, first = true, turn = 0;
async function route() {
  const [id, part] = location.hash.slice(1).split('/'), cat = [...CATS, NOTES].find(c => c.id === id) || null, my = ++turn;
  const spot = () => location.hash === '#socials' ? $('soc-scene').offsetTop : 0;
  if (cat === current && !first) return part ? toFiles() : scrollTo({top: cat ? 0 : spot(), behavior: calm ? 'auto' : 'smooth'});
  if (cat && !current) homeScroll = first ? 0 : scrollY;
  if (!first && !calm) {
    FX?.shock(innerWidth / 2, innerHeight / 2, 1.6);
    document.documentElement.classList.add('swap');
    await new Promise(r => setTimeout(r, 240));
    if (my !== turn) return;
  }
  const was = current, start = first;
  current = cat;
  first = false;
  stopDemo?.();
  stopDemo = null;
  clearTimeout(backTimer);
  held = 0;
  if (FX) FX.view.center = false;
  $('home').hidden = !!cat;
  $('view').hidden = !cat;
  const facts = c => `<dl class="facts">${c.facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`;
  if (cat?.info) {
    $('view').innerHTML = `
      <div class="head notes"><div><h1 class="big" tabindex="-1" style="outline:0">${letters(cat.name)}</h1><p class="lead">${cat.lead}</p></div></div>
      <div class="block">${cat.parts.map(p => `<section class="part text"><h2>${p[0]}</h2><div>${p[1].map(x => `<p>${x}</p>`).join('')}</div></section>`).join('')}</div>`;
    scrollTo(0, 0);
    if (!start) $('view').querySelector('h1').focus({preventScroll: true});
    if (FX) { FX.view.detail = true; FX.view.scatter = 1; }
  } else if (cat) {
    const demo = DEMOS[cat.id], blocks = demo.inHead ? [] : [demo, demo.more].filter(Boolean);
    $('view').innerHTML = `
      <div class="head"><div>
        <h1 class="big" tabindex="-1" style="outline:0">${letters(cat.name)}</h1>
        <p class="lead">${cat.lead}</p>
        <div class="row">${links(cat)}</div>
        ${demo.inHead ? `<div data-try>${demo.html}</div>` : facts(cat)}
      </div></div>
      ${blocks.map(b => `<section class="block" data-try><h2>${b.title}</h2><p>${b.text}</p>${b.html}${b.after ? `<p class="after"><a class="btn" href="${b.after[1]}" target="_blank" rel="noopener">${b.after[0]}</a></p>` : ''}</section>`).join('')}
      <div class="block">${demo.inHead ? facts(cat) : ''}${cat.parts.map(p => `
        <section class="part"><h2>${p[0]}</h2><ul>${p[1].map(i => `<li><b>${i[0]}</b><span>${i[1]}${i[3] ? `<a href="${i[3]}" target="_blank" rel="noopener">${i[2]}</a>` : ''}</span></li>`).join('')}</ul></section>`).join('')}</div>
      <section class="block" id="dl"><div class="files glass">
        <div class="bar"><h2 tabindex="-1" style="outline:0">Download</h2><button class="btn" type="button" data-add>Datei hinzufügen</button></div>
        <div id="list"></div>
      </div></section>`;
    drawFiles();
    scrollTo(0, 0);
    const places = $('view').querySelectorAll('[data-try]'), stops = (demo.inHead ? [demo] : blocks).map((b, i) => b.run(places[i]));
    stopDemo = () => stops.forEach(s => s?.());
    if (part) toFiles(true);
    else if (!start) $('view').querySelector('h1').focus({preventScroll: true});
    if (FX) { FX.view.detail = true; start ? FX.set(cat.id, cat.id, 0) : FX.morph(cat.id); }
  } else {
    $('view').innerHTML = '';
    scrollTo(0, spot() || (was ? homeScroll : 0));
    if (FX) { FX.view.detail = false; FX.view.scatter = 0; }
  }
  measure();
  mark(cat ? cat.info ? -1 : CATS.indexOf(cat) + 1 : spot() ? SOC : 0, true);
  document.documentElement.classList.remove('swap');
}

function toFiles(now) {
  if (!$('dl')) return;
  $('dl').scrollIntoView({behavior: now || calm ? 'auto' : 'smooth'});
  $('dl').querySelector('h2').focus({preventScroll: true});
}

/* Navigation pill and accent colour follow the category in view */
let marked = -2;
function mark(i, force) {
  if (i === marked && !force) return;
  marked = i;
  const c = i === SOC ? SOCIALS[soc] : CATS[i - 1], root = document.documentElement.style;
  root.setProperty('--a', c ? c.a : '#ffffff');
  root.setProperty('--on', c ? c.on : '#0a0a2a');
  if (i < 0) $('nav').querySelector('.pill').style.width = 0;
  $('nav').querySelectorAll('a').forEach(a => {
    const on = +a.dataset.i === i;
    a.classList.toggle('act', on);
    current && on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (on) { const p = $('nav').querySelector('.pill').style; p.width = a.offsetWidth + 'px'; p.transform = `translateX(${a.offsetLeft}px)`; }
  });
}

let tops = [];
function measure() { tops = [...document.querySelectorAll('.scene')].map(s => s.offsetTop); }

/* ---------- Every frame ---------- */
const ptr = {x: -999, y: -999, cx: -999, cy: -999, s: 1};
addEventListener('pointermove', e => {
  ptr.x = e.clientX; ptr.y = e.clientY;
  const li = e.target.closest?.('.part li'), b = e.target.closest?.('.btn');
  if (li) { const r = li.getBoundingClientRect(); li.style.setProperty('--mx', e.clientX - r.left + 'px'); li.style.setProperty('--my', e.clientY - r.top + 'px'); }
  if (e.pointerType === 'mouse') {
    $('cur').style.opacity = 1;
    $('cur').classList.toggle('on', !!e.target.closest?.('a,button,.hud,.sky'));
    if (b && !calm) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px`; }
  }
}, {passive: true});
document.addEventListener('pointerout', e => { const b = e.target.closest?.('.btn'); if (b && !b.contains(e.relatedTarget)) b.style.translate = ''; });
document.documentElement.addEventListener('pointerleave', () => $('cur').style.opacity = 0);

let glide = 0;
window.onFrame = (now, dt) => {
  if (FX) {
    if (held && !FX.view.center) FX.view.scatter = 0;     /* a figure somebody asked for shows up anywhere on the page */
    else if (current) FX.view.scatter = current.info ? 1 : FX.smooth(innerHeight * .25, innerHeight * .95, scrollY);
    else if (tops.length) {
      let i = 0;
      while (i < tops.length - 1 && scrollY >= tops[i + 1]) i++;
      const f = i < tops.length - 1 ? (scrollY - tops[i]) / (tops[i + 1] - tops[i]) : 0;
      const want = i + FX.smooth(.22, .95, f);
      glide += (want - glide) * (1 - Math.exp(-dt * 7));
      if (Math.abs(want - glide) < .0005) glide = want;
      const a = Math.min(FX.order.length - 1, Math.floor(glide)), b = Math.min(FX.order.length - 1, a + 1), v = FX.view, shown = v.m > .5 ? v.b : v.a;
      if (FX.busy() || held) glide = want;
      else if (shown !== FX.order[a] && shown !== FX.order[b]) { glide = want; FX.morph(FX.order[Math.round(want)]); }
      else { FX.view.center = false; FX.set(FX.order[a], FX.order[b], glide - a); }
      mark(Math.min(SOC, i + (f > .62 ? 1 : 0)));
      /* the logo falls apart before the footer text slides over it */
      if (scrollY + innerHeight > document.documentElement.scrollHeight - 30 && scrollY > innerHeight) win('deep');
      const [from, to] = innerWidth < 760 ? [.04, .3] : [.2, .52];
      if (!held) FX.view.scatter = FX.smooth(innerHeight * from, innerHeight * to, scrollY - tops[tops.length - 1]);
      /* nobody pointing at an account: walk through the logos */
      if (want < SOC - .02 || socHeld || calm) socNext = now + 4500;
      else if (now > socNext) { socNext = now + 4500; showSoc((soc + 1) % SOCIALS.length); }
    }
  }
  if (calm) return;
  const k = 1 - Math.exp(-dt * 16);
  ptr.cx += (ptr.x - ptr.cx) * k; ptr.cy += (ptr.y - ptr.cy) * k;
  ptr.s += (($('cur').classList.contains('on') ? 1.7 : 1) - ptr.s) * k;
  $('cur').style.transform = `translate(${ptr.cx}px,${ptr.cy}px) scale(${ptr.s})`;
  /* letters near the pointer get heavier, the rest thin out */
  const jobs = [];
  for (const t of document.querySelectorAll('.big')) {
    const r = t.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    for (const s of t.querySelectorAll('.w span')) { const q = s.getBoundingClientRect(); jobs.push([s, Math.hypot(ptr.cx - q.left - q.width / 2, ptr.cy - q.top - q.height / 2), q.height]); }
  }
  for (const [s, d, h] of jobs) {
    const w = FX?.touch ? 800 : Math.round((390 + 500 * Math.exp(-((d / (h * 1.5)) ** 2)) + 20 * Math.sin(now / 700 + d / 90)) / 10) * 10;
    if (s._w !== w) s.style.fontWeight = s._w = w;
  }
};

document.addEventListener('pointerdown', e => {
  if (!marked && !current && !e.target.closest('a,button,dialog') && Math.abs(e.clientY - innerHeight * .43) < innerHeight * .18) win('boom');
});

/* A click on the background: sparks in the colour of the category, real fireworks for the games */
window.onShock = (cx, cy, x, y) => {
  if (document.elementFromPoint(cx, cy)?.closest('.sky')) return;
  const c = marked === SOC ? SOCIALS[soc] : CATS[marked - 1], hex = c ? c.a : '#ff5a6e', n = parseInt(hex.slice(1), 16), col = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  if (c?.id === 'spiele') { FX.burst(x, y, 260, 24); boom(.8); } else { FX.burst(x, y, 70, 13, 0, [col, [1, 1, 1]]); blip(300, .12, .05); }
};

/* ---------- Downloads: rows live in the page's database ---------- */
let db = null, assets = null, files = DOWNLOADS, state = 'wait';
const size = b => b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
const slot = (t, s) => `<div class="slot"><div><b>${t}</b><p>${s}</p></div></div>`;

const card = f => `<article class="load">
  <div>
    <header><h3>${f.name}</h3><p>${f.version} vom ${f.date}, ${size(f.size)}</p></header>
    <div class="get"><a class="btn" href="${f.link}" data-get="${f.cat}"${window.claude ? ' target="_blank" rel="noopener"' : ` download="${f.file}"`}>${f.button}</a>
      <p>Download und Benutzung auf eigene Verantwortung. <a href="#hinweise">Alle Hinweise</a></p>
      <dl class="needs">${f.needs.map(n => `<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl>
      <div class="sum"><p>Prüfsumme (SHA-256)</p><code>${f.sha}</code><button class="plain" type="button" data-sum="${f.sha}">Prüfsumme kopieren</button></div></div>
  </div>
  <div>
    <section class="warn"><h3>${f.warn[0]}</h3><ul>${f.warn[1].map(x => `<li>${x}</li>`).join('')}</ul></section>
    <section class="steps"><h3>Installieren</h3><ol>${f.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol></section>
  </div>
</article>`;

function drawFiles() {
  const box = $('list');
  if (!box || !current) return;
  const mine = files.filter(f => f.cat === current.id && !f.sha), cards = DOWNLOADS.filter(f => f.cat === current.id).map(card).join('');
  const mineToEdit = state === 'ok';
  $('dl').hidden = state === 'public' && !cards;
  document.querySelector('[data-add]').hidden = !mineToEdit;
  if (cards && !mine.length) box.innerHTML = cards;
  else if (state === 'wait') box.innerHTML = slot('Downloads werden geladen', 'Das dauert nur einen Moment.');
  else if (state === 'off') box.innerHTML = slot('Downloads sind hier nicht erreichbar', 'Öffne die Seite in Claude und melde dich an.');
  else if (!mine.length) box.innerHTML = mineToEdit ? slot('Noch keine Datei', 'Mit „Datei hinzufügen“ kommt die erste Version hierher.') : slot('Bald verfügbar', 'Hier gibt es noch keinen Download.');
  else box.innerHTML = cards + mine.map(f => {
    const ok = f.asset ? /^[\w-]+$/.test(f.asset) : /^https:\/\//.test(f.link || '');
    const href = f.asset ? '/_blob/' + f.asset : f.link;
    const meta = [f.version, f.size ? size(+f.size) : '', new Date(+f.created || 0).toLocaleDateString('de-DE')].filter(Boolean).join(', ');
    return `<div class="file"><div><b>${esc(f.name)}</b><p>${esc(meta)}</p>${f.note ? `<p>${esc(f.note)}</p>` : ''}</div>
      ${ok ? `<a class="btn" href="${esc(href)}" target="_blank" rel="noopener">${f.asset ? 'Öffnen' : 'Herunterladen'}</a>` : ''}
      ${mineToEdit ? `<button class="plain" type="button" data-del="${esc(f.id)}">Löschen</button>` : ''}</div>`;
  }).join('');
}

(async () => {
  if (!window.claude) { state = 'public'; return drawFiles(); }
  const use = n => window.claude?.use ? window.claude.use(n).catch(() => null) : null;
  const timer = setTimeout(() => { if (state === 'wait') { state = 'off'; drawFiles(); } }, 10000);
  const off = () => { clearTimeout(timer); state = 'off'; drawFiles(); };
  use('assets')?.then(a => assets = a);
  db = await use('db');
  if (!db) return off();
  db.collection('files').orderBy('created', 'desc').limit(500).onSnapshot(s => {
    files = s.docs.map(d => ({...d.data(), id: d.id}));
    if (s.metadata.fromCache && s.empty) return;
    clearTimeout(timer);
    state = 'ok';
    drawFiles();
  }, off);
})();

const TYPES = {txt: 'text/plain', md: 'text/markdown', csv: 'text/csv', json: 'application/json'};
const say = t => { $('msg').textContent = t; $('msg').hidden = !t; };
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('f-name').value.trim(), link = $('f-link').value.trim(), file = $('f-file').files[0];
  if (!name) { say('Gib der Datei einen Namen.'); return $('f-name').focus(); }
  if (!file && !link) return say('Trag einen Link ein oder wähl eine Datei aus.');
  if (!file && !/^https:\/\/\S+\.\S+/.test(link)) return say('Der Link muss mit https:// anfangen.');
  if (file && file.size > 32 * 1048576) return say('Die Datei ist größer als 32 MB. Leg sie woanders ab und trag den Link ein.');
  if (file && !assets) return say('Hochladen geht hier gerade nicht. Trag stattdessen einen Link ein.');
  say('');
  $('save').disabled = true;
  $('save').textContent = file ? 'Lädt hoch' : 'Speichert';
  try {
    const row = {cat: $('add').dataset.cat, name, version: $('f-version').value.trim(), note: $('f-note').value.trim(), created: Date.now()};
    if (file) {
      const type = TYPES[file.name.split('.').pop().toLowerCase()];
      const up = await assets.upload(file, type ? {type} : undefined);
      row.asset = up.id;
      row.size = up.sizeBytes;
    } else row.link = link;
    await db.collection('files').add(row);
    $('form').reset();
    $('add').close();
  } catch (err) {
    say(err?.message || 'Das hat nicht geklappt. Versuch es noch einmal.');
  }
  $('save').disabled = false;
  $('save').textContent = 'Hinzufügen';
});
$('cancel').addEventListener('click', () => $('add').close());

document.addEventListener('click', async e => {
  const here = current && e.target.closest('a[href$="/download"]');
  if (here && here.hash.startsWith('#' + current.id + '/')) { e.preventDefault(); history.replaceState(null, '', here.hash); return toFiles(); }
  const get = e.target.closest('[data-get]');
  if (get) { pose(get.dataset.get, 5000); FX?.shock(innerWidth * .7, innerHeight * .5, 1.5); return toast('Download gestartet', 'Lies vorher die Hinweise daneben.'); }
  const sum = e.target.closest('[data-sum]');
  if (sum) { sum.textContent = await copy(sum.dataset.sum) ? 'Prüfsumme kopiert' : 'Kopieren geht hier nicht'; return setTimeout(() => sum.textContent = 'Prüfsumme kopieren', 1800); }
  const shut = e.target.closest('[data-close]');
  if (shut) return shut.closest('dialog').close();
  if (e.target.closest('[data-add]')) { $('add').dataset.cat = current.id; say(''); return $('add').showModal(); }
  const near = !current && e.target.closest('a[href="#start"],a[href="#socials"]');
  if (near) { e.preventDefault(); return scrollTo({top: near.hash === '#socials' ? $('soc-scene').offsetTop : 0, behavior: calm ? 'auto' : 'smooth'}); }
  if (e.target.closest('a[href="#start"]')) homeScroll = 0;     /* a click on the name or "Nach oben" means the very top */
  const del = e.target.closest('[data-del]');
  if (!del) return;
  if (!del.dataset.sure) {
    del.dataset.sure = 1;
    del.textContent = 'Wirklich löschen?';
    return setTimeout(() => { delete del.dataset.sure; del.textContent = 'Löschen'; }, 4000);
  }
  const f = files.find(x => x.id === del.dataset.del);
  del.disabled = true;
  try {
    await db.doc('files/' + f.id).delete();
    if (f.asset && assets) await assets.delete(f.asset);
  } catch { del.disabled = false; del.textContent = 'Löschen hat nicht geklappt'; }
});

/* ---------- The little Jarvis: fixed answers, nothing leaves the page ---------- */
const open = (label, url) => ({label, url}), KRAWUMM = CATS[2].links[0], FRITA = CATS[2].links[1];
const number = n => n.toLocaleString('de-DE', {maximumFractionDigits: 4});
const KNOW = [
  [/(-?\d+(?:[.,]\d+)?)\s*(plus|\+|minus|-|mal|x|\*|geteilt durch|durch|\/|:)\s*(-?\d+(?:[.,]\d+)?)/, m => {
    const a = +m[1].replace(',', '.'), b = +m[3].replace(',', '.'), o = m[2], r = /plus|\+/.test(o) ? a + b : /minus|-/.test(o) ? a - b : /mal|x|\*/.test(o) ? a * b : a / b;
    return {text: Number.isFinite(r) ? `Das ist ${number(r)}.` : 'Durch null teilen kann nicht mal ich.'}; }],
  [/(lad|download|installier|hol|gib).*(mod|minecraft|turtle)|(mod|minecraft|turtle).*(lad|download|installier)/, () => ({text: 'Hier geht es zum Download von Turtle Tweaks.', shape: 'minecraft-mod', link: open('Zum Download', '#minecraft-mod/download')})],
  [/zuruf|anruf|telefon|stream/, () => ({text: 'Zuruf ist Fietes App zum Anrufen, Streamen und Schreiben, mit Dateien ohne Größenlimit. Dein Freund braucht sie auch.', shape: 'zuruf', link: open('Zum Download', '#zuruf/download')})],
  [/(start|öffn|geh|funktionier|lauf|läuf|install).*nicht/, () => ({text: 'Installier die neueste Version einfach über die alte. Jarvis braucht Edge, Chrome, Brave oder Vivaldi. Startet er trotzdem nicht, sagt er dir jetzt den Grund.', link: open('Zum Download', '#jarvis/download')})],
  [/code|zugang|freischalt/, () => ({text: 'Der große Jarvis läuft nur mit einem Zugangscode. Den gibt es nur direkt von Fiete.', link: open('Zum Download', '#jarvis/download')})],
  [/lad|download|installier/, () => ({text: 'Mich gibt es für Windows. Du brauchst einen Zugangscode von Fiete. Lies vor dem Start bitte die Hinweise.', link: open('Zum Download', '#jarvis/download')})],
  [/sicher|virus|viren|gefähr|lücke|hack(?!er)|daten|cookie|datenschutz/, () => ({text: 'Fiete hat Jarvis und die Mod auf Sicherheitslücken geprüft und die gefundenen geschlossen. Zuruf ist noch ganz neu. In allen können noch welche drin sein.', link: open('Hinweise lesen', '#hinweise')})],
  [/krawumm|böller|boeller|knall/, () => ({text: 'KRAWUMM! ist der Böller Simulator auf Roblox. Ich habe schon mal einen hingestellt.', shape: 'boeller', link: open(...KRAWUMM)})],
  [/frit|papa|pommes|garten/, () => ({text: 'In Papa Frita baust du Pommes an. Du startest mit 3 Dollar.', shape: 'fritten', link: open(...FRITA)})],
  [/feuerwerk|rakete|silvester/, () => { for (let i = 0; i < 7; i++) { const x = (Math.random() - .5) * 34, y = Math.random() * 12; FX?.rise(x, y, i * .22); FX?.burst(x, y, 340, 26, .75 + i * .22); boom(1, .75 + i * .22); } return {text: 'Achtung, es wird laut. Also nur, wenn der Ton an ist.', shape: ''}; }],
  [/weihnacht|heiligabend|christkind/, () => { const n = new Date(), y = n.getFullYear(), at = d => new Date(y, 11, d), left = Math.ceil((at(24) - n) / 864e5);
    return {text: n >= at(24) && n < at(27) ? 'Frohe Weihnachten!' : `Bis Heiligabend ${left === 1 ? 'ist es noch 1 Tag' : `sind es noch ${left > 0 ? left : Math.ceil((new Date(y + 1, 11, 24) - n) / 864e5)} Tage`}.`}; }],
  [/spät|uhrzeit|wie viel uhr/, () => { const d = new Date(); return {text: `Es ist ${d.getHours()} Uhr${d.getMinutes() ? ' ' + d.getMinutes() : ''}.`, shape: 'clock'}; }],
  [/datum|welcher tag|heute/, () => ({text: `Heute ist ${new Date().toLocaleDateString('de-DE', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}.`})],
  [/haus/, () => ({text: 'Ein Haus mit rotem Dach. Der echte Jarvis baut so etwas in Blender.', shape: 'house'})],
  [/gans|gerald|ente|vogel/, () => { win('goose'); return {text: 'Das ist Gerald. Er hat einen Führerschein.', shape: 'videos'}; }],
  [/schildkr|mod|minecraft|turtle/, () => ({text: 'Turtle Tweaks bringt Anzeigen, Warnungen und Helfer in Minecraft.', shape: 'minecraft-mod', link: open('Mod ansehen', '#minecraft-mod')})],
  [/tiktok/, () => ({text: `Auf TikTok heißt der Kanal ${SOCIALS[0].user}.`, shape: 'tiktok', link: open('TikTok öffnen', SOCIALS[0].url)})],
  [/youtube/, () => ({text: `Auf YouTube heißt der Kanal ${SOCIALS[1].user}.`, shape: 'youtube', link: open('YouTube öffnen', SOCIALS[1].url)})],
  [/discord/, () => ({text: `Auf Discord ist es ${SOCIALS[3].user}.`, shape: 'discord'})],
  [/video|film|town/, () => ({text: '„In this town“ erzählt von Städten mit verrückten Regeln.', shape: 'videos', link: open('Videos ansehen', '#videos')})],
  [/roblox|spiel|zock/, () => ({text: 'Es gibt KRAWUMM! und Papa Frita auf Roblox.', shape: 'spiele', link: open('Spiele ansehen', '#spiele')})],
  [/(ton|sound|musik|laut|leise|stumm)/, () => { $('snd').click(); return {text: loud ? 'Ton ist an.' : 'Ton ist aus.'}; }],
  [/würfel|zufall/, () => ({text: `Gewürfelt: ${1 + Math.floor(Math.random() * 6)}.`})],
  [/fiete|wer hat|macher/, () => ({text: 'Fiete baut Spiele, Mods, Videos und mich.', shape: 'name'})],
  [/wer bist|was bist|jarvis|hallo|hey|hi\b|moin/, () => ({text: 'Ich bin die kleine Ausgabe von Jarvis, nur für diese Seite. Der große läuft auf dem PC und kann viel mehr.', shape: 'jarvis', link: open('Jarvis ansehen', '#jarvis')})]
];
const TIPS = ['Wie spät ist es?', 'Zünd ein Feuerwerk', 'Bau mir ein Haus', 'Was ist 17 mal 23?', 'Ist der Download sicher?', 'Zeig mir die Pommes'];
let stopTalk = () => {}, asked = 0;
function ask(question) {
  const q = question.trim().toLowerCase();
  if (!q) return;
  let answer = null;
  for (const [rule, say] of KNOW) { const m = rule.exec(q); if (m) { answer = say(m); break; } }
  answer ??= {text: 'Das kann ich hier nicht. Probier einen von den Sätzen unten.'};
  stopTalk();
  $('ask-you').textContent = `Du: ${question.trim()}`;
  stopTalk = type($('ask-out'), answer.text);
  $('ask-link').innerHTML = answer.link ? `<a class="btn" href="${answer.link.url}"${answer.link.url[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${answer.link.label}</a>` : '';
  if (answer.shape !== '') pose(answer.shape || 'jarvis', 8000, !current && scrollY < innerHeight * .6);
  if (++asked === 3) win('talk');
}
function openAsk() {
  if ($('ask').open) return;
  $('ask-tips').innerHTML = TIPS.map(t => `<button class="ghost" type="button">${t}</button>`).join('');
  $('ask').showModal();
  $('ask-in').focus();
  if (!asked) { stopTalk = type($('ask-out'), 'Hallo. Was willst du wissen?'); pose('jarvis', 8000, !current && scrollY < innerHeight * .6); }
}
$('askbtn').addEventListener('click', openAsk);
$('ask-form').addEventListener('submit', e => { e.preventDefault(); ask($('ask-in').value); $('ask-in').value = ''; });
$('ask-tips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('ask-link').addEventListener('click', e => { if (e.target.closest('a')) $('ask').close(); });
$('ask').addEventListener('close', () => { stopTalk(); unpose(); });
for (const d of [$('ask'), $('shelf')]) d.addEventListener('click', e => { if (e.target === d) d.close(); });
addEventListener('keydown', e => {
  if (e.key === 'k' && (e.ctrlKey || e.metaKey) || e.key === '/' && !e.target.closest?.('input,textarea,dialog')) { e.preventDefault(); openAsk(); }
});

addEventListener('hashchange', route);
addEventListener('resize', () => { measure(); mark(marked, true); });
document.fonts?.ready.then(() => { measure(); mark(marked, true); });
route();
if (window.FX) FX.start();
}
