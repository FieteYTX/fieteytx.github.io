/* Particle stage: one cloud of points that turns into every figure of the page. */
window.FX = (() => {
  if (!window.THREE) return null;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const touch = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
  const N = touch ? 22000 : 52000;
  let gl;
  try { gl = new THREE.WebGLRenderer({canvas: document.getElementById('gl'), antialias: false, powerPreference: 'high-performance'}); } catch { return null; }

  const rnd = Math.random, TAU = Math.PI * 2;
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const cloud = () => ({p: new Float32Array(N * 3), c: new Float32Array(N * 3), t: new Float32Array(N), size: .2, square: 0});
  const put = (s, i, x, y, z, c, t = 0) => { s.p.set([x, y, z], i * 3); s.c.set(c, i * 3); s.t[i] = t; };

  /* ---------- Figures ---------- */
  function text(lines, color, width) {
    const c = document.createElement('canvas'), g = c.getContext('2d', {willReadFrequently: true}), F = 200;
    const style = () => { g.font = `800 ${F}px Unbounded, "Arial Black", sans-serif`; if ('letterSpacing' in g) g.letterSpacing = '7px'; };
    style();
    c.width = Math.max(...lines.map(l => g.measureText(l).width)) + 40;
    c.height = lines.length * F * 1.08 + 60;
    style(); /* resizing the canvas resets it */
    g.fillStyle = '#fff';
    lines.forEach((l, i) => g.fillText(l, 20, F * (.95 + i * 1.08)));
    /* the underscore gets its own colour: it is the only thing below the baseline */
    const row = lines.findIndex(l => l.includes('_')), under = y => row >= 0 && y > F * (.99 + row * 1.08) && y < F * (1.2 + row * 1.08);
    const d = g.getImageData(0, 0, c.width, c.height).data, hit = [];
    for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 128) hit.push(x, y);
    const s = cloud(), k = width / c.width;
    for (let i = 0; i < N; i++) {
      const j = Math.floor(rnd() * hit.length / 2) * 2, x = hit[j] + rnd() * 2, y = hit[j + 1] + rnd() * 2, z = (rnd() - .5) * 2.4;
      const col = color(x / c.width, y / c.height, under(y));
      put(s, i, (x - c.width / 2) * k, (c.height / 2 - y) * k, z, mixc(col, [.2, .24, 1], z < 0 ? .45 * -z / 1.2 : 0));
    }
    s.size = touch ? .2 : .125;
    return s;
  }

  class Vox {
    constructor() { this.m = new Map(); }
    set(x, y, z, c) { if (c) this.m.set(x + ',' + y + ',' + z, [x, y, z, c]); }
    fill(x0, x1, y0, y1, z0, z1, c) {
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) this.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c);
      return this;
    }
    ball(cx, cy, cz, rx, ry, rz, c) {
      const R = Math.ceil(Math.max(rx, ry, rz));
      for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -R; z <= R; z++)
        if ((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2 <= 1) this.set(cx + x, cy + y, cz + z, typeof c === 'function' ? c(x, y, z) : c);
      return this;
    }
    /* Cover every visible face with a small grid of points; what is left over becomes dust. */
    points(yaw, span, share = 1, s = cloud(), from = 0) {
      const dirs = [[1, 0, 0, .8], [-1, 0, 0, .62], [0, 1, 0, 1.12], [0, -1, 0, .5], [0, 0, 1, 1], [0, 0, -1, .6]], faces = [];
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (const [x, y, z, c] of this.m.values()) {
        [x, y, z].forEach((v, i) => { lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); });
        for (const d of dirs) if (!this.m.has((x + d[0]) + ',' + (y + d[1]) + ',' + (z + d[2]))) faces.push([x, y, z, d, rgb(c)]);
      }
      const n = Math.floor(N * share), g = Math.max(2, Math.floor(Math.sqrt(n / faces.length))), k = span / Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
      const mid = lo.map((v, i) => (v + hi[i]) / 2), cs = Math.cos(yaw), sn = Math.sin(yaw);
      let i = from;
      const dust = from + Math.floor(n * .985), one = ([x, y, z, d, c], u, v) => {
        const px = (x + (d[0] ? d[0] * .5 : u) - mid[0]) * k, py = (y + (d[1] ? d[1] * .5 : d[0] ? u : v) - mid[1]) * k, pz = (z + (d[2] ? d[2] * .5 : v) - mid[2]) * k;
        const e = .93 + ((x * 13 + y * 7 + z * 5) & 3) * .04;
        put(s, i++, px * cs + pz * sn, py, pz * cs - px * sn, c.map(q => Math.min(1, q * d[3] * e)));
      };
      for (const f of faces) for (let a = 0; a < g; a++) for (let b = 0; b < g; b++) if (i < dust) one(f, (a + .5) / g - .5, (b + .5) / g - .5);
      while (i < dust) one(faces[Math.floor(rnd() * faces.length)], rnd() - .5, rnd() - .5);
      const tint = rgb([...this.m.values()][0][3]);
      while (i < from + n) { const a = rnd() * TAU, r = 14 + rnd() * 9; put(s, i++, Math.cos(a) * r, (rnd() - .5) * 26, Math.sin(a) * r, tint.map(q => q * .7)); }
      s.size = k / g * 1.02;
      s.square = 1;
      return s;
    }
  }

  function jarvis() {
    const s = cloud(), ember = rgb('#ff4a12'), gold = rgb('#ffc24a'), white = rgb('#fff4d8'), wine = rgb('#8a1420');
    const rings = [...Array(54)].map(() => {
      const u = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).cross(u).normalize();
      return [u, v, rnd() * TAU, rnd()];
    });
    for (let i = 0; i < N; i++) {
      const q = i / N;
      if (q < .56) {                                   /* light threads wound around the ball */
        const [u, v, f, h] = rings[i % 54], a = rnd() * TAU, wob = Math.sin(a * 3 + f), r = 9.3 + wob * .55 + (rnd() - .5) * .1, x = Math.cos(a) * r, y = Math.sin(a) * r;
        put(s, i, u.x * x + v.x * y, u.y * x + v.y * y, u.z * x + v.z * y, mixc(mixc(wine, ember, .35 + h * .65), gold, Math.max(0, wob) * .85), 1);
      } else if (q < .76) {                            /* core */
        const r = 3.5 * Math.cbrt(rnd()), a = rnd() * TAU, u = rnd() * 2 - 1, w = Math.sqrt(1 - u * u);
        put(s, i, r * w * Math.cos(a), r * u, r * w * Math.sin(a), mixc(white, gold, r / 3.9), 6);
      } else if (q < .94) {                            /* rings */
        const a = rnd() * TAU, r = (i % 3 ? 12.6 : 14.2) + (rnd() - .5) * .3, on = Math.sin(a * (i % 3 ? 6 : 14)) > -.4;
        put(s, i, Math.cos(a) * r, (rnd() - .5) * .3, Math.sin(a) * r, on ? gold : wine, 2);
      } else {
        const r = 15 + rnd() * 6, a = rnd() * TAU, u = rnd() * 2 - 1, w = Math.sqrt(1 - u * u);
        put(s, i, r * w * Math.cos(a), r * u, r * w * Math.sin(a), ember, 1);
      }
    }
    s.size = .105;
    return s;
  }

  function turtle() {
    const v = new Vox(), moss = ['#2f9f3a', '#4bc044', '#24803a', '#6fda50'], skin = '#9cf573', dark = '#74d955';
    const pat = (x, y, z) => moss[(((x * 7 + 70) >> 1) + ((z * 5 + 50) >> 1) * 3 + y * 5) % 4];
    v.ball(0, 4, -2, 8.4, 8, 8.4, (x, y, z) => y < 0 ? null : y === 0 ? '#1f6f3a' : pat(x, y, z));
    v.fill(-6, 6, 2, 3, -8, 4, skin);
    for (const [x, z] of [[-8, 3], [5, 3], [-8, -9], [5, -9]]) v.fill(x, x + 3, 0, 2, z, z + 3, (a, y) => y ? skin : dark);
    v.fill(-1, 1, 3, 3, -12, -10, skin);
    v.fill(-4, 5, 3, 11, 6, 13, (x, y, z) => y > 8 ? pat(x, y, z) : (x + y + z) % 7 === 0 ? dark : skin);
    const ink = {W: '#ffffff', K: '#04120c'};
    ['WK......KW', 'WK......KW', 'KK......KK', '..K....K..', '..KK..KK..', '...KKKK...'].forEach((row, i) => [...row].forEach((k, x) => ink[k] && v.set(x - 4, 8 - i, 13, ink[k])));
    return v.points(0, 23);
  }

  /* A flat logo cut out of a thick plate: paint(g) draws it in a 24 x 24 box, rim(colour) tints the sides. */
  function plate(paint, rim, span = 19, depth = 4.4) {
    const Q = 360, c = document.createElement('canvas'), g = c.getContext('2d', {willReadFrequently: true});
    c.width = c.height = Q;
    g.setTransform(Q / 26, 0, 0, Q / 26, Q / 26, Q / 26);
    paint(g);
    const d = g.getImageData(0, 0, Q, Q).data, on = (x, y) => x >= 0 && y >= 0 && x < Q && y < Q && d[(y * Q + x) * 4 + 3] > 128, face = [], edge = [];
    for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) if (on(x, y)) {
      face.push(x, y);
      if (!on(x - 2, y) || !on(x + 2, y) || !on(x, y - 2) || !on(x, y + 2)) edge.push(x, y);
    }
    const s = cloud(), k = span / Q * 26 / 24, from = Math.floor(N * .06), rest = N - from, ends = [from + Math.floor(rest * .56), from + Math.floor(rest * .72)];
    const add = (list, i, a, b, z, tone) => {           /* walk the list evenly so the surface has no holes */
      const j = Math.min(list.length / 2 - 1, Math.floor((i - a + rnd()) / (b - a) * list.length / 2)) * 2, x = list[j], y = list[j + 1], o = (y * Q + x) * 4;
      put(s, i, (x + rnd() - Q / 2) * k, (Q / 2 - y - rnd()) * k, z, tone([d[o] / 255, d[o + 1] / 255, d[o + 2] / 255]));
    };
    for (let i = 0; i < N; i++) {
      if (i < from) { const a = rnd() * TAU, r = (i % 3 ? 12.2 : 13.4) + (rnd() - .5) * .5; put(s, i, Math.cos(a) * r, (rnd() - .5) * .4 - 6, Math.sin(a) * r, rim([1, 1, 1]), 2); }
      else if (i < ends[0]) add(face, i, from, ends[0], depth / 2, q => q);
      else if (i < ends[1]) add(face, i, ends[0], ends[1], -depth / 2, q => rim(q).map(v => v * .6));
      else add(edge, i, ends[1], N, (rnd() - .5) * depth, rim);
    }
    s.size = Math.max(.13, 1.75 * Math.sqrt(face.length / 2 * k * k / (rest * .56)));
    s.square = 1;
    return s;
  }
  const logo = id => {
    const {d} = SOCIALS.find(s => s.id === id), path = new Path2D(d), fill = (g, c, x = 0, y = 0) => { g.save(); g.translate(x, y); g.fillStyle = c; g.fill(path); g.restore(); };
    if (id === 'tiktok') return plate(g => { fill(g, '#25f4ee', -.75, -.5); fill(g, '#fe2c55', .75, .5); fill(g, '#ffffff'); }, q => q[0] > .9 && q[1] > .9 ? [.55, .6, .68] : q.map(v => v * .75));
    if (id === 'youtube') return plate(g => { g.fillStyle = '#ffffff'; g.fillRect(8, 7, 9, 10); fill(g, '#ff1f2e'); }, () => [.6, .04, .08], 21);
    if (id === 'discord') return plate(g => fill(g, '#7480ff'), () => [.22, .27, .8], 21);
    return plate(g => fill(g, '#f3f5ff'), () => [.36, .45, .78]);
  };
  /* The Roblox logo in the colours of the games page */
  const games = () => plate(g => {
    const c = g.createLinearGradient(0, 0, 24, 24);
    c.addColorStop(0, '#ffffff'); c.addColorStop(1, '#ffc2dc');
    g.fillStyle = c; g.fill(new Path2D(SOCIALS.find(s => s.id === 'roblox').d));
  }, () => [1, .22, .52]);

  /* The Zuruf logo: a tin can telephone whose string makes a Z */
  const tin = () => plate(g => {
    g.scale(24 / 350, 24 / 350); g.translate(-81, -81); g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = '#ffc145'; g.lineWidth = 44; g.stroke(new Path2D('M152 160H352L160 352H360'));
    for (const [x, y] of [[146, 160], [366, 352]]) for (const [r, c] of [[63, '#e8f1f2'], [37, '#14606e'], [17, '#ffc145']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }, q => q.map(v => v * .55), 21);

  function goose() {
    const v = new Vox(), w = '#fffdf2', o = '#ff8a1f', k = '#181008', d = '#5b4420';
    v.ball(0, 8, -2, 5.3, 4.8, 7.4, w);
    v.fill(-2, 2, 11, 12, -11, -8, w).fill(-1, 1, 13, 13, -12, -10, w);
    v.fill(-1, 1, 11, 18, 4, 6, w).fill(-2, 2, 18, 22, 3, 8, w);
    v.fill(-1, 1, 18, 19, 9, 12, (x, y) => y === 18 ? '#e8620a' : o);
    v.fill(-3, 3, 20, 21, 6, 8, (x, y, z) => Math.abs(x) === 3 || z === 8 ? k : null).fill(-2, 2, 20, 21, 9, 9, (x, y) => x === 0 && y === 20 ? null : k);
    for (const x of [-3, 2]) v.fill(x, x + 1, 1, 3, -1, 0, o).fill(x - 1, x + 2, 0, 0, -1, 3, o);
    v.fill(8, 20, 0, 8, 4, 5, (x, y, z) => z === 5 && (y === 5 || y === 2) && x > 9 && x < 19 ? w : d);
    v.fill(8, 20, 9, 10, 4, 5, (x, y) => (x + y) % 6 < 3 ? w : d);
    for (let i = 0; i <= 12; i++) v.fill(8 + i, 8 + i, 12 + (i >> 1), 13 + (i >> 1), 4, 5, i % 6 < 3 ? w : d);
    return v.points(.1, 24);
  }

  function house() {
    const v = new Vox();
    v.fill(-7, 7, 0, 9, -6, 6, (x, y, z) => (Math.abs(x) === 7 || Math.abs(z) === 6) ? (y % 3 === 0 ? '#a8552c' : '#d08a50') : null);
    v.fill(-1, 1, 0, 5, 6, 6, '#4a1c0e');
    for (const x of [-5, 3]) v.fill(x, x + 2, 4, 6, 6, 6, '#4fc8f0');
    for (let i = 0; i < 9; i++) v.fill(-9 + i, 9 - i, 10 + i, 10 + i, -7, 7, i % 2 ? '#e03a20' : '#b82a14');
    v.fill(4, 5, 12, 19, -3, -2, '#b9b0c9');
    return v.points(-.1, 21);
  }

  /* The two Roblox games: a firecracker and a bag of fries */
  function cracker() {
    const v = new Vox(), red = ['#e8283c', '#d61f33', '#f23a4c'];
    v.fill(-5, 5, 0, 17, -5, 5, (x, y, z) => x * x + z * z > 27 ? null : y === 0 || y === 17 ? '#7d0f1e' : y > 5 && y < 12 ? (y === 6 || y === 11 ? '#ffb02e' : '#fff1d6') : red[(x * 3 + y + z * 5 + 60) % 3]);
    [[0, 18], [0, 19], [1, 20], [1, 21], [2, 22], [3, 23]].forEach(([x, y]) => v.set(x, y, 0, '#d8b27a'));
    v.ball(4, 25, 0, 1.7, 1.7, 1.7, '#ffd34d');
    for (const [x, y, z] of [[7, 26, 0], [4, 29, 0], [1, 27, 0], [6, 28, 1], [5, 25, 3], [5, 25, -3]]) v.set(x, y, z, '#fff6c2');
    return v.points(-.25, 25);
  }
  function fries() {
    const v = new Vox(), gold = ['#ffd84f', '#ffc933', '#ffe27a'];
    for (let y = 0; y <= 11; y++) { const w = 5 + (y >> 2); v.fill(-w, w, y, y, -3, 3, (x, _, z) => (z === 3 && y > 8 + Math.abs(x) * .5) || (Math.abs(z) < 3 && Math.abs(x) < w && y) ? null : z === 3 && Math.abs(x) < 3 && y > 2 && y < 7 ? '#ffe9c9' : x % 4 === 0 ? '#c9152b' : '#ef2b40'); }
    [[-7, 17], [-5, 21], [-3, 18], [-1, 23], [1, 19], [3, 22], [5, 18], [7, 20]].forEach(([x, h], i) => v.fill(x, x, 2, h, i % 2, i % 2 + 1, (_, y) => y === h ? '#fff0b0' : gold[(i + (y >> 2)) % 3]));
    [[-6, 18], [-4, 16], [-2, 20], [0, 17], [2, 21], [4, 17], [6, 19]].forEach(([x, h], i) => v.fill(x, x, 2, h, -2, -1, (_, y) => gold[(i + 1 + (y >> 2)) % 3]));
    return v.points(-.18, 24);
  }

  /* ---------- Shaders ---------- */
  const uni = {
    uT: {value: 0}, uMix: {value: 0}, uPx: {value: 1}, uSize: {value: .2}, uSquare: {value: 0}, uScatter: {value: calm ? 0 : 1}, uTalk: {value: 0}, uDim: {value: 1}, uThin: {value: 0}, uInv: {value: new THREE.Vector3(0, 0, 1)},
    uRot: {value: new THREE.Matrix3()}, uMouse: {value: new THREE.Vector2(999, 999)}, uMV: {value: new THREE.Vector2()}, uVis: {value: new THREE.Vector2(40, 30)},
    uS: {value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -99, 0))}
  };
  const geo = new THREE.BufferGeometry(), attr = (n, k) => { const a = new THREE.BufferAttribute(new Float32Array(N * k), k); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(n, a); return a; };
  const at = {position: attr('position', 3), pB: attr('pB', 3), cA: attr('cA', 3), cB: attr('cB', 3), tA: attr('tA', 1), tB: attr('tB', 1), aR: attr('aR', 3)};
  for (let i = 0; i < N * 3; i++) at.aR.array[i] = rnd();
  const dots = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: uni,
    vertexShader: `
      attribute vec3 pB,cA,cB,aR; attribute float tA,tB;
      uniform float uT,uMix,uPx,uSize,uScatter,uTalk,uDim,uThin; uniform mat3 uRot; uniform vec2 uMouse,uMV,uVis; uniform vec3 uInv; uniform vec4 uS[4];
      varying vec4 vC;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
      vec3 move(vec3 p,float t,inout float s){
        if(t<.5) return p;
        if(t<1.5){p.xz*=rot(uT*.28);return p*(1.+uTalk*.16*sin(p.y*1.4+uT*11.)+.012*sin(uT*1.7+p.y));}
        if(t<2.5){p.xz*=rot(-uT*.55);p.xy*=rot(.42);p.yz*=rot(.4);return p*(1.+uTalk*.05);}
        return p*(1.+.05*sin(uT*2.2)+uTalk*.4);
      }
      void main(){
        float d0=aR.x*.45,k=smoothstep(d0,d0+.55,uMix),sA=1.,sB=1.;
        vec3 p=mix(move(position,tA,sA),move(pB,tB,sB),k);
        float mid=sin(3.14159*k);
        p+=mid*vec3(sin(aR.y*40.+p.y*.3+uT),cos(aR.z*40.+p.x*.3+uT*.8),sin(aR.x*50.+uT))*4.;
        p.xz*=rot(mid*(aR.y-.25)*2.2);
        p=uRot*p;
        p+=.05*sin(uT*1.3+aR*30.);
        float sc=smoothstep(aR.y*.45,aR.y*.45+.55,uScatter);
        vec3 q=(aR-.5)*vec3(uVis.x*1.7,uVis.y*1.7,46.);
        q.y=mod(q.y+uT*(.3+aR.x*.7)+uVis.y,uVis.y*1.7)-uVis.y*.85;
        q=q*uInv.z-vec3(uInv.xy,0.); /* the dust fills the screen, whatever size the figure has */
        p=mix(p,q,sc);
        float glow=0.;
        vec2 d=p.xy-uMouse;float g=exp(-dot(d,d)/14.);
        p.xy+=normalize(d+1e-4)*g*2.7+uMV*g*1.4;p.z+=g*(aR.z-.1)*5.;glow+=g*.22;
        for(int i=0;i<4;i++){
          float a=uT-uS[i].z;
          if(a>0.&&a<2.6){vec2 e=p.xy-uS[i].xy;float r=length(e),w=exp(-pow(r-a*27.,2.)/11.)*exp(-a*1.5)*uS[i].w;
            p.xy+=e/(r+.01)*w*4.5;p.z+=w*(aR.x-.2)*11.;glow+=w*.8;}
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=max(1.,uPx*uSize*mix(sA,sB,k)*(1.-.25*mid)*mix(1.,.55+aR.z*.9,sc)/-mv.z);
        float gone=sc*uThin*step(.3,aR.z);gl_PointSize*=1.-gone;
        if(mix(sA,sB,k)<.02||gone>.85) gl_Position=vec4(9.);
        vec3 c=mix(cA,cB,k)*(1.+glow)+glow*.12;
        vC=vec4(mix(c,c*.55+.4,sc)*uDim,1.-.62*sc);
      }`,
    fragmentShader: `
      uniform float uSquare; varying vec4 vC;
      void main(){vec2 c=abs(gl_PointCoord-.5);if(mix(length(c),max(c.x,c.y),uSquare)>.5)discard;gl_FragColor=vC;}`,
    transparent: true
  }));
  dots.frustumCulled = false;

  const back = {uT: uni.uT, uA: {value: 1}, uM: {value: new THREE.Vector2(.5, .5)}, c0: {value: new THREE.Vector3()}, c1: {value: new THREE.Vector3()}, c2: {value: new THREE.Vector3()}, uP: {value: 0}};
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: back, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `
      varying vec2 u; uniform float uT,uA,uP; uniform vec2 uM; uniform vec3 c0,c1,c2;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){return .54*n(p)+.29*n(p*2.03+7.)+.17*n(p*4.1+19.);}
      void main(){
        vec2 p=(u-.5)*vec2(uA,1.),m=(uM-.5)*vec2(uA,1.);
        float d=length(p-m);
        vec2 q=p*1.5+vec2(0.,uP*.8)+(p-m)*exp(-d*d*7.)*-.55;
        float w=fb(q+uT*.05),f=fb(q*1.6+w*2.1-uT*.04);
        vec3 c=mix(c0,c1,smoothstep(.36,.86,f)*.62);
        c+=c1*exp(-d*d*8.)*.26;
        c+=c2*pow(smoothstep(.5,.78,fb(q*2.4-w*1.7+uT*.03)),4.)*.09;
        c*=1.-.55*dot(p,p)/(.25+uA*uA*.25);
        gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/200.,1.);
      }`
  }));
  wall.frustumCulled = false;
  wall.renderOrder = -1;

  /* Sparks: a ring buffer of short-lived points for fireworks */
  const SN = touch ? 5000 : 11000, sg = new THREE.BufferGeometry(), sa = {};
  for (const [n, k] of [['position', 3], ['vel', 3], ['col', 3], ['life', 2]]) { sa[n] = new THREE.BufferAttribute(new Float32Array(SN * k), k); sg.setAttribute(n, sa[n]); }
  for (let i = 0; i < SN; i++) sa.life.array[i * 2] = -99;
  const sparks = new THREE.Points(sg, new THREE.ShaderMaterial({
    uniforms: {uT: uni.uT, uPx: uni.uPx}, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 vel,col;attribute vec2 life;uniform float uT,uPx;varying vec4 v;
      void main(){float a=uT-life.x,k=a/life.y;if(a<0.||k>1.){gl_Position=vec4(9.);gl_PointSize=0.;v=vec4(0.);return;}
        vec3 p=position+vel*(1.-exp(-2.4*a))/2.4;p.y-=3.2*a*a;
        vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=uPx*.36*(1.-k*.6)/-m.z;v=vec4(mix(vec3(1.),col,min(1.,k*5.)),(1.-k)*(.6+.4*sin(a*40.+life.x*99.+position.x*50.)));}`,
    fragmentShader: 'varying vec4 v;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.1,d));}'
  }));
  sparks.frustumCulled = false;
  let si = 0;
  const spark = (x, y, z, vx, vy, vz, c, birth, life) => {
    sa.position.setXYZ(si, x, y, z); sa.vel.setXYZ(si, vx, vy, vz); sa.col.setXYZ(si, ...c); sa.life.setXY(si, birth, life); si = (si + 1) % SN;
  };
  const flush = () => { for (const k in sa) sa[k].needsUpdate = true; };
  const COLS = ['#ff5f9a', '#ffcf33', '#46f0d0', '#ffffff', '#ff8a3d', '#8b9bff'].map(rgb);
  function burst(x, y, n, speed, delay = 0, cols = null) {
    const t = uni.uT.value + delay, a = cols || [COLS[Math.floor(rnd() * 6)], COLS[Math.floor(rnd() * 6)]];
    for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, f = rnd() * TAU, w = Math.sqrt(1 - u * u), v = speed * (.55 + rnd() * .5); spark(x, y, 2, w * Math.cos(f) * v, u * v, w * Math.sin(f) * v, a[i % a.length], t, .9 + rnd() * 1.3); }
    flush();
  }
  function rise(x, y, delay = 0, T = .75) {
    const y0 = -uni.uVis.value.y / 2 - 1, t = uni.uT.value + delay;
    for (let i = 0; i < 110; i++) { const k = i / 110; spark(x + Math.sin(k * 9) * .3 * (1 - k), y0 + (y - y0) * (1 - (1 - k) * (1 - k)), 2, (rnd() - .5) * 1.4, -1.5, 0, COLS[1], t + k * T, .3 + rnd() * .45); }
    flush();
  }

  /* ---------- Scene ---------- */
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 1, 300);
  cam.position.z = 60;
  scene.add(wall, dots, sparks);
  let composer = null, bloom = null, ratio = Math.min(devicePixelRatio || 1, touch ? 1.6 : 1.5), W = 0, H = 0;
  if (!touch && THREE.EffectComposer && THREE.UnrealBloomPass) {
    composer = new THREE.EffectComposer(gl);
    composer.addPass(new THREE.RenderPass(scene, cam));
    bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), .3, .55, .5);
    composer.addPass(bloom);
  }
  function resize() {
    W = innerWidth; H = innerHeight;
    gl.setPixelRatio(ratio); gl.setSize(W, H, false);
    if (composer) { composer.setPixelRatio(ratio); composer.setSize(W, H); }
    cam.aspect = W / H; cam.updateProjectionMatrix();
    const h = 2 * 60 * Math.tan(cam.fov * Math.PI / 360);
    uni.uVis.value.set(h * cam.aspect, h);
    back.uA.value = cam.aspect;
    if (shapes.name && tall !== W / H < .85) { delete shapes.name; pair = ''; }
  }

  let tall = false;
  const shapes = {}, make = {
    name: () => { tall = W / H < .85; const coral = rgb('#ff5a6e'), ice = rgb('#dfe5ff'), blue = rgb('#5a6cff'); return text(tall ? ['Fiete', '_YTX'] : ['Fiete_YTX'], (x, y, under) => under ? coral : mixc(ice, blue, Math.min(1, y * 1.25)), 40); },
    jarvis, 'minecraft-mod': turtle, spiele: games, videos: goose, zuruf: tin, house, boeller: cracker, fritten: fries,
    clock: () => text([new Date().toLocaleTimeString('de-DE', {hour: '2-digit', minute: '2-digit'})], (x, y) => mixc(rgb('#fff0c9'), rgb('#ff7a2e'), y), 27)
  };
  for (const s of SOCIALS) make[s.id] = () => logo(s.id);
  const get = n => shapes[n] ??= make[n]();
  let pair = '';
  function load(a, b) {
    if (pair === a + b) return;
    pair = a + b;
    const A = get(a), B = get(b);
    for (const [n, arr] of [['position', A.p], ['pB', B.p], ['cA', A.c], ['cB', B.c], ['tA', A.t], ['tB', B.t]]) { at[n].array.set(arr); at[n].needsUpdate = true; }
  }

  const COLORS = {name: ['#05051a', '#1b2bd6', '#ff5a6e']};
  for (const c of CATS) COLORS[c.id] = c.c;
  for (const s of SOCIALS) COLORS[s.id] = s.c;
  COLORS.house = COLORS.clock = COLORS.jarvis;
  COLORS.boeller = COLORS.spiele;
  COLORS.fritten = ['#1a0503', '#a3240c', '#ffd34d'];
  /* one figure per scene; the last slot shows the social account picked at the moment */
  const order = ['name', ...CATS.map(c => c.id), SOCIALS[0].id];
  /* where a figure stands: x, y and scale in world units */
  function place(n, detail) {
    const {x: w, y: h} = uni.uVis.value, up = W < 760;
    if (n === 'name') return up || W / H < .85 ? [0, h * .13, w * .9 / 40] : [0, h * .07, Math.min(w * .88 / 40, h * .6 / 14)];
    if (view.center) return [0, h * (up ? .16 : .11), Math.min(w * (up ? .84 : .5) / 28, h * (up ? .4 : .58) / 28)];
    if (up) return [0, h * (detail ? .2 : .19), Math.min(w * .84 / 28, h * .4 / 28)];
    const side = detail || order.indexOf(n) % 2 ? 1 : -1;
    return [side * w * .235, detail ? 0 : -h * .01, Math.min(w * .45 / 28, h * .74 / 28)];
  }

  const view = {a: 'name', b: 'name', m: 0, detail: false, scatter: 0, center: false}, anim = {on: false, t: 0, len: 1.25};
  const mouse = {x: .5, y: .5, sx: .5, sy: .5, seen: false}, drag = {on: false, yaw: 0, v: 0, x: 0};
  const pos = {x: 0, y: 0, s: 1, set: false}, mw = new THREE.Vector2(), last = new THREE.Vector2(), e3 = new THREE.Euler(), m4 = new THREE.Matrix4();
  const world = (cx, cy) => [(cx / W - .5) * uni.uVis.value.x, (.5 - cy / H) * uni.uVis.value.y];
  const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const vec = (v, a, b, k) => { const A = rgb(a), B = rgb(b); v.set(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k); };

  addEventListener('pointermove', e => {
    mouse.x = e.clientX / W; mouse.y = 1 - e.clientY / H; mouse.seen = true;
    if (drag.on) { drag.v = (e.clientX - drag.x) * .0065; drag.yaw += drag.v; drag.x = e.clientX; }
  }, {passive: true});
  addEventListener('pointerdown', e => {
    mouse.x = e.clientX / W; mouse.y = 1 - e.clientY / H; mouse.seen = true;
    if (e.target.closest('a,button,input,dialog,.hud,.glass,.game')) return;
    drag.on = true; drag.x = e.clientX;
    shock(e.clientX, e.clientY, 1);
  }, {passive: true});
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { drag.on = false; if (e.pointerType === 'touch') mouse.seen = false; }, {passive: true});

  let sk = 0;
  function shock(cx, cy, power = 1) {
    if (calm) return;
    const [x, y] = world(cx, cy);
    uni.uS.value[sk = (sk + 1) % 4].set((x - pos.x) / pos.s, (y - pos.y) / pos.s, uni.uT.value, power);
    window.onShock?.(cx, cy, x, y);
  }

  const t0 = performance.now();
  let prev = t0, slow = 0, count = 0;
  function frame(now) { requestAnimationFrame(frame); step(now); }
  function step(now) {
    const gap = Math.max(0, (now - prev) / 1000), dt = Math.min(.05, gap), k = 1 - Math.exp(-dt * 7);
    prev = now;
    window.onFrame?.(now, dt);
    uni.uT.value = calm ? 4 : (now - t0) / 1000;

    if (anim.on) { anim.t += dt / anim.len; view.m = smooth(0, 1, anim.t); if (anim.t >= 1) { anim.on = false; view.a = view.b; view.m = 0; } }
    load(view.a, view.b);
    const A = get(view.a), B = get(view.b), m = view.m, pa = place(view.a, view.detail), pb = place(view.b, view.detail);
    uni.uMix.value = m;
    uni.uSquare.value = A.square + (B.square - A.square) * m;
    const goal = pa.map((v, i) => v + (pb[i] - v) * m), g = pos.set ? 1 - Math.exp(-dt * 9) : 1;
    pos.x += (goal[0] - pos.x) * g; pos.y += (goal[1] - pos.y) * g; pos.s += (goal[2] - pos.s) * g; pos.set = true;
    dots.position.set(pos.x, pos.y, 0); dots.scale.setScalar(pos.s); uni.uInv.value.set(pos.x / pos.s, pos.y / pos.s, 1 / pos.s);
    uni.uSize.value = (A.size + (B.size - A.size) * m) * pos.s;
    uni.uPx.value = H * ratio / (2 * Math.tan(cam.fov * Math.PI / 360));
    uni.uScatter.value += (view.scatter - uni.uScatter.value) * k;
    uni.uThin.value += ((view.detail || view.scatter > .5 ? 1 : 0) - uni.uThin.value) * k;
    uni.uTalk.value *= Math.exp(-dt * 5);

    mouse.sx += (mouse.x - mouse.sx) * k; mouse.sy += (mouse.y - mouse.sy) * k;
    back.uM.value.set(mouse.sx, mouse.sy);
    if (!drag.on) { drag.v *= Math.exp(-dt * 2.4); drag.yaw += drag.v; if (Math.abs(drag.v) < .002) drag.yaw += (Math.round(drag.yaw / TAU) * TAU - drag.yaw) * (1 - Math.exp(-dt * 1.6)); }
    const sway = view.a === 'name' ? .1 + m * .16 : .26, t = uni.uT.value;
    e3.set(-(mouse.sy - .5) * .3, Math.sin(t * .42) * sway + (mouse.sx - .5) * .5 - pos.x / uni.uVis.value.x * 2.3 + drag.yaw, 0);
    uni.uRot.value.setFromMatrix4(m4.makeRotationFromEuler(e3));
    if (mouse.seen && !calm) {
      const [wx, wy] = world(mouse.x * W, (1 - mouse.y) * H);
      mw.set((wx - pos.x) / pos.s, (wy - pos.y) / pos.s);
      if (uni.uMouse.value.x > 900) { uni.uMouse.value.copy(mw); last.copy(mw); }
      uni.uMouse.value.lerp(mw, 1 - Math.exp(-dt * 14));
      uni.uMV.value.lerp(last.subVectors(uni.uMouse.value, last).clampLength(0, 1.4).multiplyScalar(1.6), .2);
      last.copy(uni.uMouse.value);
    } else { uni.uMouse.value.set(999, 999); uni.uMV.value.set(0, 0); }

    const ca = COLORS[view.a], cb = COLORS[view.b];
    vec(back.c0.value, ca[0], cb[0], m); vec(back.c1.value, ca[1], cb[1], m); vec(back.c2.value, ca[2], cb[2], m);
    back.uP.value = scrollY / H;
    if (composer) composer.render(); else gl.render(scene, cam);

    /* Too slow for this machine: first lower the resolution, then drop the glow.
       Very long gaps mean the window is covered, not that the machine is slow. */
    if (gap > .2) { count = 0; slow = 0; }
    else if (++count > 60) {
      slow = slow * .97 + gap * .03;
      if (slow > .034 && count > 200) { count = 0; slow = 0; if (ratio > 1) { ratio = 1; resize(); } else composer = null; }
    }
  }

  return {
    calm, touch, view, busy: () => anim.on, shock, burst, rise, world, order, smooth,
    talk: v => uni.uTalk.value = Math.min(1, uni.uTalk.value + v),
    /* turn into another figure, whatever is showing now */
    morph(n) {
      if (view.b === n && (anim.on || view.a === n)) return;
      if (n === 'clock') { delete shapes.clock; pair = ''; }
      view.a = view.m > .5 ? view.b : view.a; view.b = n; view.m = 0;
      anim.on = true; anim.t = calm ? 1 : 0;
    },
    set(a, b, m) { anim.on = false; view.a = a; view.b = b; view.m = m; },
    async start() {
      await Promise.race([document.fonts.load('800 100px Unbounded', 'Fiete_YTX0123456789:'), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
      resize();
      addEventListener('resize', resize);
      document.documentElement.classList.add('fx');
      requestAnimationFrame(frame);
      const todo = [...order, 'boeller', 'fritten', 'house', ...SOCIALS.map(s => s.id)], next = () => { const n = todo.shift(); if (n) { get(n); setTimeout(next, 60); } };
      setTimeout(next, 700);
    }
  };
})();
