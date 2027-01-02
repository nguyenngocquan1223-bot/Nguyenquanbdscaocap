// Vùng quanh khu đô thị, kéo tới chân trời: đồng ruộng, làng xóm, sông, đường và cụm tòa Ecopark ở phía nam.
// Ecopark đặt đúng hướng và khoảng cách thật (khoảng 4 km); làng xóm, ruộng và hình khối tòa là minh họa.
import { Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, BufferGeometry, Float32BufferAttribute, CanvasTexture, SRGBColorSpace, InstancedMesh, Object3D, Color, BoxGeometry, IcosahedronGeometry, Points, PointsMaterial, AdditiveBlending } from 'three';

import { CF } from 'khu';
import { nap, lau } from './nhip.js';

const [OX, OY] = CF.O, FL = 1.45, XQ = CF.xq;
export const ECO = CF.eco; // tâm Ecopark theo tọa độ bản vẽ
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = c => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
const pick = a => a[rnd() * a.length | 0];
// Nhảy cóc n lượt của bộ số ngẫu nhiên: làng nằm ngoài khung thì khỏi vẽ mà các làng sau vẫn ra đúng hình cũ
const nhay = n => { let b = 16807n, k = BigInt(n), r = 1n; const M = 2147483647n; for (; k; k >>= 1n) { if (k & 1n) r = r * b % M; b = b * b % M; } seed = Number(BigInt(seed) * r % M); };
const G3 = [.3, 1.2].map(t => [Math.cos(t), Math.sin(t)]); // mái nhà làng chỉ quay theo hai góc

export async function surround(S, D, low, night, hw, roads, inP, SITE) {
  /* Dữ liệu chung cho hai tấm nền: gần (nét) và xa (tới chân trời) */
  const far = 4600, near = 1350, C0 = XQ.tam;
  const ext = (P, l) => { const n = P.length, a = P[0], b = P[Math.min(3, n - 1)], c = P[n - 1], d = P[Math.max(0, n - 4)], u = (p, q) => { const x = p[0] - q[0], y = p[1] - q[1], r = Math.hypot(x, y); return [p[0] + x / r * l, p[1] + y / r * l]; }; return [u(a, b), ...P, u(c, d)]; };
  const hwx = ext(hw, 5200), edge = XQ.mep;
  // Đường lớn chạm ranh khu thì kéo dài ra ngoài
  const out = XQ.out ? XQ.out(ext) : roads.filter(r => r[0] >= 6 && (edge(r[1][0]) || edge(r[1][r[1].length - 1]))).map(([w, p]) => [w, ext(p, 2600)]);
  const { river, canal, lanes, thua = (x, y) => x > C0[0] + 200 && y > C0[1] } = XQ;
  // Làng xóm: dày ở phía tây bắc (nội đô), thưa dần về phía đông nam
  const vil = []; const V = (x, y, r) => { if (inP(SITE, x, y) || Math.hypot(x - ECO[0], (y - ECO[1]) * 1.3) < 430) return; vil.push([x, y, r, rnd() * 3]); };
  XQ.lang.forEach(v => V(...v));
  for (let i = 0; i < 260; i++) { const a = rnd() * 6.283, r = 900 + rnd() * 3500, x = C0[0] + Math.cos(a) * r, y = C0[1] + Math.sin(a) * r; if (thua(x, y) && rnd() < .45) continue; V(x, y, 90 + rnd() * 190 * (x < C0[0] ? 1.35 : 1)); }
  const roofs = ['#97917f', '#8a6354', '#7f8280', '#a39d8d', '#737d82', '#956f60', '#aaa493'];

  const paint = async (px, half, det) => {
    const k = px / (half * 2), x0 = C0[0] - half, y0 = C0[1] - half, [c, g] = mkc(px, px), X = x => (x - x0) * k, Y = y => (y - y0) * k, P = (L, cl) => { g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); if (cl) g.closePath(); }, on = (x, y, r) => x + r > x0 && x - r < x0 + 2 * half && y + r > y0 && y - r < y0 + 2 * half;
    g.fillStyle = '#73834f'; g.fillRect(0, 0, px, px); g.lineCap = g.lineJoin = 'round'; seed = 23;
    // Ruộng: từng ô chéo, mỗi ô chia dải
    const st = det ? 62 : 190, cols = ['#7f8d56', '#8d9560', '#6c7f49', '#9a9a69', '#5f7443', '#87935a', '#a19c72'];
    for (let y = y0 - st; y < y0 + 2 * half + st; y += st) { if (lau()) await nap(); for (let x = x0 - st; x < x0 + 2 * half + st; x += st * 1.25) { const cx = x + rnd() * st * .4, cy = y + rnd() * st * .4, a = Math.sin(cx * .0017 + cy * .0011) * 1.2 + (rnd() - .5) * .25, co = Math.cos(a), si = Math.sin(a); g.setTransform(co, si, -si, co, X(cx), Y(cy)); const w = st * (1 + rnd() * .5) * k, h = st * (.8 + rnd() * .4) * k, n = 2 + (rnd() * 4 | 0), b = pick(cols); for (let i = 0; i < n; i++) { g.globalAlpha = .55 + rnd() * .35; g.fillStyle = rnd() < .55 ? b : pick(cols); g.fillRect(-w / 2, -h / 2 + h * i / n, w, h / n - (det ? .8 : .4)); } } } g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
    // Sông Hồng và sông Bắc Hưng Hải
    [[river, 270, '#8f8b72'], [river, 225, '#8a7f66'], [canal, 34, '#71805a'], [canal, 22, '#5f7a74']].forEach(([L, w, co]) => { P(L); g.strokeStyle = co; g.lineWidth = w * k; g.stroke(); });
    // Nền xanh của Ecopark
    { const [ex, ey] = ECO; g.save(); g.translate(X(ex), Y(ey)); g.scale(1, .8); const q = g.createRadialGradient(0, 0, 60 * k, 0, 0, 420 * k); q.addColorStop(0, '#5a7646'); q.addColorStop(.75, 'rgba(96,122,74,.85)'); q.addColorStop(1, 'rgba(96,122,74,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 420 * k, 0, 7); g.fill(); g.restore(); [[-120, 30, 90, 34], [90, -60, 70, 26], [140, 110, 100, 30]].forEach(([a, b, w, h]) => { g.fillStyle = '#50828a'; g.beginPath(); g.ellipse(X(ex + a), Y(ey + b), w * k, h * k, .3, 0, 7); g.fill(); }); }
    // Làng: cây sẫm rồi rải mái nhà
    for (const [x, y, r] of vil) { if (!on(x, y, r * 1.4)) continue; for (let i = 0; i < 5; i++) { g.globalAlpha = .5; g.fillStyle = pick(['#5b6d43', '#66754b', '#7c7f60']); g.beginPath(); g.ellipse(X(x + (rnd() - .5) * r), Y(y + (rnd() - .5) * r * .8), r * (.5 + rnd() * .3) * k, r * (.4 + rnd() * .3) * k, rnd() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; const n = r * r / (det ? 40 : 420), q = det ? 1 : 2.8; for (let i = 0; i < n; i++) { if (i % 48 === 0 && lau()) await nap(); const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * (.8 + .25 * Math.sin(a * 3 + x)), [co, si] = G3[Math.sin(a) > 0 ? 0 : 1]; g.setTransform(co, si, -si, co, X(x + Math.cos(a) * d), Y(y + Math.sin(a) * d * .82)); g.fillStyle = pick(roofs); g.fillRect(-2.4 * q * k, -1.5 * q * k, 4.8 * q * k, 3 * q * k); if (i % 3 === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#4c613a'; g.beginPath(); g.arc(X(x + Math.cos(a + .4) * d), Y(y + Math.sin(a + .4) * d * .8), 2.2 * q * k, 0, 7); g.fill(); } } g.setTransform(1, 0, 0, 1, 0, 0); }
    if (lau()) await nap(); const ln = (L, w, co) => { P(L); g.strokeStyle = co; g.lineWidth = Math.max(det ? .8 : .9, w * k); g.stroke(); };
    lanes.forEach(L => { ln(L, 11, '#8f8f7c'); ln(L, 7, '#85857f'); }); out.forEach(([w, L]) => { ln(L, w + 4, '#a5a290'); ln(L, w, '#75787a'); });
    if (XQ.ve) { await nap(); XQ.ve({ g, k, X, Y, P, ln, det, rnd, pick }); }
    ln(hwx, 24, '#8a8f72'); ln(hwx, 17, '#74787a'); ln(hwx, 1.6, '#a9ada6');
    return c;
  };
  const glow = async (px, half) => { const k = px / (half * 2), x0 = C0[0] - half, y0 = C0[1] - half, [c, g] = mkc(px, px), X = x => (x - x0) * k, Y = y => (y - y0) * k; seed = 41; g.fillStyle = '#000'; g.fillRect(0, 0, px, px); g.lineCap = 'round';
    const ln = (M, w, co) => { g.beginPath(); M.forEach(L => L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])))); g.strokeStyle = co; g.lineWidth = Math.max(1, w * k); g.shadowColor = '#ff9a3c'; g.shadowBlur = 16 * k; g.stroke(); }; ln(lanes, 5, '#6e4a22'); new Set(out.map(r => r[0])).forEach(w => ln(out.filter(r => r[0] === w).map(r => r[1]), w * .7, '#8f5e28')); ln([hwx], 13, '#a96a2c'); g.shadowBlur = 0; if (XQ.veDem) { await nap(); XQ.veDem({ g, k, X, Y, rnd, pick }); }
    for (const [x, y, r] of vil) { const n = Math.ceil(r * r / 150); if (x + r < x0 - 9 || x - r > x0 + 2 * half + 9 || y + r < y0 - 9 || y - r > y0 + 2 * half + 9) { nhay(n * 5); continue; } for (let i = 0; i < n; i++) { if (i % 48 === 0 && lau()) await nap(); const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r; g.globalAlpha = .35 + rnd() * .65; g.fillStyle = pick(['#ffca7a', '#ffb65c', '#fff0cf', '#cfe0ff']); const z = Math.max(1, (1 + rnd() * 1.6) * k); g.fillRect(X(x + Math.cos(a) * d), Y(y + Math.sin(a) * d * .82), z, z); } } g.globalAlpha = 1; return c; };

  const lay = async (px, half, det, y, gp) => { const A = await paint(px, half, det); await nap(); const B = await glow(gp, half); await nap(); const m = new MeshLambertMaterial({ map: tex(A), emissive: 0xffffff, emissiveMap: tex(B), emissiveIntensity: 0 }); night.push([m, 'emissiveIntensity', 0, .85]); const e = new Mesh(new PlaneGeometry(half * 2, half * 2), m); e.rotation.x = -Math.PI / 2; e.position.set(C0[0] - OX, y, C0[1] - OY); e.renderOrder = det ? -.5 : -1; S.add(e); return m; };
  await lay(low ? 1024 : 2048, far, 0, -2.2, low ? 1024 : 2048);
  { const m = await lay(low ? 2048 : 3072, near, 1, -.7, low ? 1024 : 2048); // mép tấm gần mờ dần vào tấm xa
    // Safari không có lệnh làm mờ của canvas, nên tự tính độ mờ dần ở mép
    const [c, g] = mkc(128, 128), im = g.createImageData(128, 128), v = Array.from({ length: 128 }, (_, x) => { let s = 0; for (let u = 16; u < 112; u++) s += Math.exp(-((x - u) ** 2) / 98); return s / 17.546; });
    for (let i = 0; i < 16384; i++) { const q = 255 * v[i & 127] * v[i >> 7]; im.data.set([q, q, q, 255], i * 4); } g.putImageData(im, 0, 0); m.alphaMap = new CanvasTexture(c); m.transparent = true; m.depthWrite = false; }

  /* Nhà và cây khối ở vành đai sát khu, để mép khu không trơ */
  const o3 = new Object3D(), cT = new Color(), belt = (x, y) => !inP(SITE, x, y) && !(XQ.tranh && XQ.tranh(x, y)), nearHw = (x, y, d) => hwx.some((p, i) => { const q = hwx[i + 1]; if (!q) return false; const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + dx * t - x, p[1] + dy * t - y) < d; }) || out.some(([w, L]) => L.some((p, i) => { const q = L[i + 1]; if (!q) return false; const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + dx * t - x, p[1] + dy * t - y) < d; }));
  seed = 77; const hs = [], tr = [];
  for (const [x, y, r] of vil.slice(0, XQ.lang.length)) { const n = r * r / (low ? 260 : 95); for (let i = 0; i < n; i++) { if (i % 16 === 0 && lau()) await nap(); const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * (.8 + .25 * Math.sin(a * 3 + x)), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d * .82; if (belt(X, Y) && !nearHw(X, Y, 19)) { (i % 3 ? hs : tr).push([X, Y, Math.sin(a) > 0 ? .3 : 1.2]); } } }
  for (let i = 0; i < (low ? 420 : 1700); i++) { if (i % 16 === 0 && lau()) await nap(); const a = rnd() * 6.283, d = 1 + rnd() * .5, X = C0[0] + Math.cos(a) * XQ.vanh[0] * d, Y = C0[1] + Math.sin(a) * XQ.vanh[1] * d; if (belt(X, Y) && !nearHw(X, Y, 14)) for (let j = 0; j < 3; j++) tr.push([X + (rnd() - .5) * 26, Y + (rnd() - .5) * 20, 0]); }
  const box = new BoxGeometry(1, 1, 1).translate(0, .5, 0), I = new InstancedMesh(box, new MeshLambertMaterial(), hs.length); hs.forEach(([x, y, t], i) => { o3.position.set(x - OX, -.7, y - OY); o3.rotation.set(0, -t, 0); o3.scale.set(4 + rnd() * 3, 2.4 + rnd() * 3.6, 3 + rnd() * 1.6); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); I.setColorAt(i, cT.set(pick(['#bdb5a5', '#aea797', '#9c7463', '#c6bfb0', '#94979a', '#ab9a81']))); }); S.add(I);
  if (lau()) await nap();
  const J = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshLambertMaterial(), tr.length); tr.forEach(([x, y], i) => { const s = 1.7 + rnd() * 1.9; o3.position.set(x - OX, s * .35, y - OY); o3.rotation.set(0, rnd() * 6, 0); o3.scale.set(s, s * .85, s); o3.updateMatrix(); J.setMatrixAt(i, o3.matrix); J.setColorAt(i, cT.setHSL(.2 + rnd() * .08, .24 + rnd() * .12, .2 + rnd() * .1)); }); S.add(J);

  /* Ecopark: các cụm tòa 22–41 tầng, đêm lên đèn */
  await nap();
  seed = 5; const T = [], cl = XQ.ecoCum || [[-210, -70, 6], [-120, 60, 5], [-30, -90, 6], [40, 40, 5], [130, -50, 5], [200, 70, 5], [-10, 150, 4], [-190, 160, 3]]; cl.forEach(([a, b, n]) => { const h = 20 + rnd() * 17, t = rnd() * 1.5; for (let i = 0; i < n; i++) T.push([ECO[0] + a + Math.cos(t) * (i - n / 2) * 21 + (rnd() - .5) * 12, ECO[1] + b + Math.sin(t) * (i - n / 2) * 21 + (rnd() - .5) * 12, Math.max(16, Math.min(41, h + (rnd() - .5) * 13)) * FL, t + (rnd() < .4 ? 1.57 : 0)]); });
  (XQ.cum || []).forEach(v => T.push(v)); // cụm tòa của khu lân cận: [x, y, cao, góc]
  const [fc, f] = mkc(64, 128), [ec, e] = mkc(64, 128); f.fillStyle = '#bdb6aa'; f.fillRect(0, 0, 64, 128); e.fillStyle = '#3d2a17'; e.fillRect(0, 0, 64, 128); for (let j = 0; j < 32; j++) for (let i = 0; i < 10; i++) { f.fillStyle = i % 5 === 2 ? '#a39a8c' : '#6f7d86'; f.fillRect(i * 6.4 + 1, j * 4 + 1, 4, 2.2); if (rnd() < .5) { e.fillStyle = pick(['#ffb14a', '#ff9e35', '#ffc56e', '#d98428', '#ffd9a0']); e.fillRect(i * 6.4 + 1, j * 4 + 1, 4, 2); } }
  const em = new MeshLambertMaterial({ map: tex(fc), emissive: 0xffffff, emissiveMap: tex(ec), emissiveIntensity: 0 }), K = new InstancedMesh(box, em, T.length); night.push([em, 'emissiveIntensity', 0, 1.1]); night.push([em.color, 'r', 1, .62], [em.color, 'g', 1, .6], [em.color, 'b', 1, .74]); T.forEach(([x, y, h, t], i) => { o3.position.set(x - OX, -2, y - OY); o3.rotation.set(0, -t, 0); o3.scale.set(17, h, 9.5); o3.updateMatrix(); K.setMatrixAt(i, o3.matrix); }); S.add(K);
  // Quầng sáng đô thị ở xa, chỉ hiện về đêm
  const [gc, gx] = mkc(128, 64), q = gx.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 'rgba(255,190,110,.8)'], [.5, 'rgba(255,150,80,.25)'], [1, 'rgba(255,130,70,0)']].forEach(v => q.addColorStop(...v)); gx.fillStyle = q; gx.fillRect(0, 0, 128, 64);
  const hm = new MeshBasicMaterial({ map: tex(gc), transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, fog: false }); night.push([hm, 'opacity', 0, .5]); (XQ.quang || [[ECO[0], ECO[1] + 260, 1000, 150], [-2300, -500, 2600, 420]]).forEach(([x, y, w, h]) => { const m = new Mesh(new PlaneGeometry(w, h), hm); m.position.set(x - OX, h / 2 - 12, y - OY); m.lookAt(0, h / 2 - 12, 0); m.renderOrder = 1; S.add(m); });
  // Chấm đèn trên đường và trong làng ở xa
  await nap();
  const lp = [], [dx, dw, dy, dh] = XQ.den || [ECO[0] - 520, 1040, 1010, 560]; const al = (L, st, h) => { let acc = 0; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (acc += l; acc >= st; acc -= st) { const t = 1 - (acc - st) / l, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; if (Math.hypot(x - C0[0], y - C0[1]) < 3300 && !inP(SITE, x, y)) lp.push(x - OX, h, y - OY); } } }; al(hwx, low ? 34 : 20, 4); lanes.forEach(L => al(L, low ? 60 : 34, 3)); vil.forEach(([x, y, r]) => { for (let i = 0; i < (low ? 5 : 12); i++) { const a = rnd() * 6.283, d = rnd() * r; lp.push(x + Math.cos(a) * d - OX, 3, y + Math.sin(a) * d - OY); } }); for (let i = 0; i < 170; i++) lp.push(ECO[0] + (rnd() - .5) * 640 - OX, 2 + rnd() * 3, ECO[1] - 190 + rnd() * 380 - OY); for (let i = 0; i < (low ? 90 : 170); i++) lp.push(dx + rnd() * dw - OX, 2.5, dy + rnd() * dh - OY);
  const [ac, ax] = mkc(32, 32), ag = ax.createRadialGradient(16, 16, 0, 16, 16, 16); [[0, 'rgba(255,236,196,1)'], [.25, 'rgba(255,200,120,.7)'], [1, 'rgba(255,150,60,0)']].forEach(v => ag.addColorStop(...v)); ax.fillStyle = ag; ax.fillRect(0, 0, 32, 32);
  const pg = new BufferGeometry(); pg.setAttribute('position', new Float32BufferAttribute(lp, 3)); const pm = new PointsMaterial({ map: tex(ac), size: low ? 30 : 24, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, fog: true }); night.push([pm, 'opacity', 0, .8]); const pt = new Points(pg, pm); pt.renderOrder = 6; pt.frustumCulled = false; S.add(pt);
  await nap(); XQ.them && XQ.them({ S, night, low, rnd, o3, cT, box, em, tex, mkc, pick });
}
