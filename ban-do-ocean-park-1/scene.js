// Dựng cảnh: mặt đất, nước, cây, nhà, tòa căn hộ. Mọi hoa văn vẽ bằng canvas nên không phải tải ảnh.
import { Mesh, MeshStandardMaterial, MeshLambertMaterial, MeshBasicMaterial, PlaneGeometry, ShapeGeometry, Shape, Path, BufferGeometry, Float32BufferAttribute, CanvasTexture, RepeatWrapping, SRGBColorSpace, InstancedMesh, Object3D, Color, SphereGeometry, IcosahedronGeometry, CylinderGeometry, ConeGeometry, BackSide, PMREMGenerator, Scene, DoubleSide } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const OX = 650, OY = 610, FL = 1.45, TH = 8.2;
const RX = 120, RY = 180, RW = 1120, RH = 920; // vùng mặt đất vẽ chi tiết
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = (c, rep, srgb = true) => { const t = new CanvasTexture(c); if (rep) t.wrapS = t.wrapT = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };

// Màu mặt đứng theo ảnh thật và phối cảnh từng dự án
export const STYLE = {
  sap1: ['#efe9dd', '#cdc5b6', '#56656e', '#faf7f0', '#b7ae9e'], sap2: ['#ebe6dc', '#c3bfb6', '#52626d', '#f7f5ef', '#aaa79f'],
  zen: ['#f1efeb', '#454a52', '#4d5d68', '#ffffff', '#dd8426'], pav: ['#ecdfc4', '#4d5159', '#54636c', '#f8efd9', '#c39c56'],
  zur: ['#f5f1ea', '#d9c6a6', '#5b6c78', '#ffffff', '#ad8a5c'], bev: ['#dde1e4', '#6d7a88', '#4f6272', '#f3f6f8', '#8695a3'],
  lon: ['#e3d3c0', '#91604b', '#55626a', '#f2e7d8', '#74503f'], par: ['#efe5d1', '#978b78', '#566570', '#fbf5e8', '#5a6672'],
  mwf: ['#a8a19b', '#55504e', '#46545f', '#cfc8c0', '#96613b'], sen: ['#d3c2b0', '#6f4837', '#4a5963', '#e9ddcf', '#80523b'],
  lop: ['#e2e6e7', '#3d454d', '#6fa3c2', '#ffffff', '#3d454d'], lak: ['#b5ada5', '#5a5450', '#4a5862', '#d8d1c9', '#9c6848']
};

/* Bộ gom hình: nhiều khối thành một lưới */
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, n, uv, col) { const k = this.p.length / 3; for (const v of [a, b, c, d]) this.p.push(...v); for (let j = 0; j < 4; j++) { this.n.push(...n); this.c.push(...col); } this.u.push(...uv); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  ring(pts, y0, y1, col = [1, 1, 1], su = 12.8, sv = 8 * FL) {
    let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar > 0) pts = [...pts].reverse();
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); if (l < .01) return; const m = Math.max(.25, Math.round(l / su * 4) / 4); this.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], [-dz / l, 0, dx / l], [0, y0 / sv, m, y0 / sv, m, y1 / sv, 0, y1 / sv], col); });
  }
  cap(pts, y, col = [1, 1, 1]) { let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar > 0) pts = [...pts].reverse(); const k = this.p.length / 3; pts.forEach(p => { this.p.push(p[0], y, p[1]); this.n.push(0, 1, 0); this.c.push(...col); this.u.push(0, 0); }); for (let i = 1; i < pts.length - 1; i++) this.i.push(k, k + i, k + i + 1); }
  build() { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g; }
}
export const rect = (x, z, a, L, W) => { const c = Math.cos(a), s = Math.sin(a), h = L / 2, w = W / 2; return [[-h, w], [h, w], [h, -w], [-h, -w]].map(([u, v]) => [x + u * c - v * s, z + u * s + v * c]); };
const col = h => { const c = new Color(h); return [c.r, c.g, c.b]; };
const box = (F, R, x, z, a, L, W, y0, y1, c, rc) => { const p = rect(x, z, a, L, W); F.ring(p, y0, y1, c); R.cap(p, y1, rc || c); };

/* Mặt đứng: 8 tầng x 4 khoang, có ban công, lan can, sàn tầng; kèm hai bản đèn đêm */
export function facade([wall, pier, glass, rail]) {
  const S = 512, F = 64, M = 128, [c, x] = mkc(S, S), [r, y] = mkc(S, S), [l, q] = mkc(S, S), [d, z] = mkc(S, S);
  x.fillStyle = wall; x.fillRect(0, 0, S, S); y.fillStyle = '#00e000'; y.fillRect(0, 0, S, S); q.fillStyle = '#4a2a06'; q.fillRect(0, 0, S, S); z.fillStyle = '#000'; z.fillRect(0, 0, S, S);
  const win = (X, Y, w, h) => { const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, glass); g.addColorStop(.5, '#8fa6b3'); g.addColorStop(.55, glass); g.addColorStop(1, '#2d3940'); x.fillStyle = g; x.fillRect(X, Y, w, h); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(X + w / 2 - 1, Y, 2, h); y.fillStyle = '#003000'; y.fillRect(X, Y, w, h);
    const k = rnd(); q.fillStyle = k < .72 ? ['#ffd27a', '#ffbe55', '#ffe3a8', '#ffc766'][k * 40 % 4 | 0] : '#3a2206'; q.fillRect(X, Y, w, h); if (rnd() < .34) { z.fillStyle = ['#c99a55', '#b9cdd8', '#a87a3c'][rnd() * 3 | 0]; z.fillRect(X, Y, w, h); } };
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    const X = i * M, Y = j * F;
    win(X + 14, Y + 17, 34, 32);
    x.fillStyle = 'rgba(30,38,44,.55)'; x.fillRect(X + 60, Y + 10, 56, 54); win(X + 64, Y + 14, 48, 40);
    x.fillStyle = rail; x.fillRect(X + 57, Y + 43, 62, 15); x.fillStyle = 'rgba(60,70,78,.45)'; for (let k = 0; k < 10; k++) x.fillRect(X + 60 + k * 6, Y + 46, 2, 10);
    q.fillStyle = 'rgba(70,38,4,.8)'; q.fillRect(X + 57, Y + 43, 62, 15); z.fillStyle = '#000'; z.fillRect(X + 57, Y + 43, 62, 15);
    if (i % 2 === 0) { x.fillStyle = pier; x.fillRect(X, Y, 9, F); } else { x.fillStyle = 'rgba(0,0,0,.09)'; x.fillRect(X, Y, 5, F); }
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(X, Y, M, 4); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(X, Y + 4, M, 3);
  }
  return { map: tex(c, 1), rough: tex(r, 1, false), lit: tex(l, 1), dim: tex(d, 1) };
}

/* Một tòa: các cánh có hốc lồi lõm, đế tầng dịch vụ, viền mái, phòng kỹ thuật */
export function towerGeo(t) {
  const F = new Geo(), R = new Geo(), H = t.f * FL, st = STYLE[t.z], cw = col(st[0]), cp = col(st[1]), cc = col(st[4]), roof = col('#b9b6ae'), stone = col('#d8cdba'), W1 = [1, 1, 1], multi = t.b.length > 1;
  t.b.forEach((b, bi) => {
    const x = (b[0] + b[2]) / 2 - OX, z = (b[1] + b[3]) / 2 - OY, dx = b[2] - b[0], dz = b[3] - b[1], a = Math.atan2(dz, dx), L = Math.hypot(dx, dz) + (multi ? TH * .8 : 0), ux = Math.cos(a), uz = Math.sin(a);
    const h = H - (bi % 2 ? 2 * FL : 0);
    box(F, R, x, z, a, L, TH - 1.4, 0, h, W1, roof); box(R, R, x, z, a, L + .1, TH - 1.3, h, h + .9, cc, roof);
    const n = Math.max(2, Math.round(L / 8.5)), s = L / n;
    for (let i = 0; i < n; i++) { const o = (i + .5) * s - L / 2, hh = h + ((i + bi) % 2 ? 1.2 : 3.4), X = x + ux * o, Z = z + uz * o, w = s * .62;
      box(F, R, X, Z, a, w, TH + 1.5, 0, hh - 1.1, W1, roof); box(R, R, X, Z, a, w + .5, TH + 2, hh - 1.1, hh, cc, roof);
      if (i % 2 === 0) box(R, R, X, Z, a, w * .45, 3, hh, hh + 2.6, cw, roof); }
    // Viền màu ở hai đầu hồi
    for (const e of [-1, 1]) box(R, R, x + ux * e * L / 2, z + uz * e * L / 2, a, .7, 2.6, 0, h + 1.6, t.z === 'zen' ? cc : cp, roof);
    box(R, R, x, z, a, L + 2.4, TH + 4, 0, 2.7, stone, col('#a9b48f')); box(R, R, x, z, a, L + 3, TH + 4.6, 2.7, 3.1, cc, col('#9aa87f'));
  });
  return [F.build(), R.build(), H];
}

const spline = (P, closed = true, k = 6) => { const o = [], n = P.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const g = j => closed ? P[(j + n) % n] : P[Math.max(0, Math.min(n - 1, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), m = .32; for (let s = 0; s < k; s++) { const t = s / k, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(q => (2 * t3 - 3 * t2 + 1) * b[q] + (t3 - 2 * t2 + t) * (c[q] - a[q]) * m + (-2 * t3 + 3 * t2) * c[q] + (t3 - t2) * (d[q] - b[q]) * m)); } } if (!closed) o.push(P[n - 1]); return o; };

export function world(S, R, D, low) {
  const E = D.env, water = E.water.map(([k, p]) => [k, spline(p)]), roads = E.roads.map(([w, p]) => [w, spline(p, false)]).sort((a, b) => a[0] - b[0]), hw = spline(E.hw, false);
  const night = []; // [đối tượng, thuộc tính, ngày, đêm]
  /* 1. Mặt đất */
  const GW = low ? 2048 : 4096, k = GW / RW, GH = Math.round(RH * k), [gc, g] = mkc(GW, GH);
  const X = x => (x - RX) * k, Y = y => (y - RY) * k;
  const path = (c, P, close) => { c.beginPath(); P.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); if (close) c.closePath(); };
  const blot = (c, n, cols, a, r0, r1) => { for (let i = 0; i < n; i++) { c.globalAlpha = a * (.4 + rnd() * .6); c.fillStyle = cols[rnd() * cols.length | 0]; c.beginPath(); c.ellipse(rnd() * GW, rnd() * GH, (r0 + rnd() * (r1 - r0)) * k, (r0 + rnd() * (r1 - r0)) * k * .6, rnd() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; };
  g.fillStyle = '#77875a'; g.fillRect(0, 0, GW, GH); blot(g, 900, ['#6a7d4c', '#838f63', '#96977a', '#587043', '#8a8f69'], .35, 5, 26); blot(g, 7000, ['#54693c', '#8f9c6e', '#657b48'], .3, .4, 1.6);
  g.lineJoin = g.lineCap = 'round';
  const fill = (P, c) => { path(g, P, 1); g.fillStyle = c; g.fill(); };
  E.lots.forEach(p => { fill(p, '#9ba27f'); path(g, p, 1); g.strokeStyle = '#d6cfbf'; g.lineWidth = 2.2 * k; g.stroke(); });
  fill(E.uni, '#76925a'); path(g, E.uni, 1); g.strokeStyle = '#d6cfbf'; g.lineWidth = 2.6 * k; g.stroke();
  // Lối đi trong khuôn viên VinUni
  g.strokeStyle = '#d9d0bd'; g.lineWidth = 2 * k; [[[540, 742], [600, 800], [690, 840]], [[470, 880], [545, 820], [600, 800]], [[600, 800], [585, 880], [540, 915]], [[600, 800], [660, 790]]].forEach(p => { path(g, spline(p, false)); g.stroke(); });
  // Bãi cát quanh hồ
  water.forEach(([n, p]) => { path(g, p, 1); const s = n === 'river' ? ['#8c9a68', 5] : ['#e9d9b4', n === 'lagoon' ? 20 : n === 'canal' ? 6 : 11]; g.strokeStyle = n === 'river' ? '#7c8f58' : '#c9c08f'; g.lineWidth = (s[1] + 3) * k; g.stroke(); g.strokeStyle = s[0]; g.lineWidth = s[1] * k; g.stroke(); g.strokeStyle = 'rgba(120,150,130,.55)'; g.lineWidth = 2 * k; g.stroke(); });
  E.house.forEach(h => { path(g, rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 2.6, h[3] + 3.4), 1); g.fillStyle = '#c4bdab'; g.fill(); });
  E.house.forEach(h => { path(g, rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 1.2, h[3] + 1.8), 1); g.fillStyle = '#84966a'; g.fill(); });
  // Sân vườn, bể bơi, sân thể thao trong cụm tòa
  const T = Object.fromEntries(D.t.map(t => [t.k, t.c])), cen = ks => ks.reduce((a, q) => [a[0] + T[q][0] / ks.length, a[1] + T[q][1] / ks.length], [0, 0]);
  const cl = [['S1.05', 'S1.06', 'S1.07'], ['S1.08', 'S1.09'], ['S1.01', 'S1.02', 'S1.03'], ['S1.10', 'S1.11', 'S1.12'], ['S2.02', 'S2.03', 'S2.05'], ['S2.06', 'S2.07', 'S2.08', 'S2.09'], ['S2.10', 'S2.11', 'S2.12'], ['S2.15', 'S2.16', 'S2.17'], ['S2.18', 'S2.19'], ['R1.01', 'R1.02', 'R1.03', 'R1.05'], ['P1', 'P2', 'P3', 'P4'], ['ZR1', 'ZR2', 'ZR3'], ['BE1', 'BE2', 'BE4'], ['LD1', 'LD2', 'LD3'], ['PR1', 'PR2', 'PR5', 'PR6'], ['M1', 'M2', 'M3'], ['H1', 'H2', 'H3'], ['L1', 'L2', 'L3'], ['LOP1', 'LOP2'], ['LOP3', 'LOP4'], ['SE1', 'SE2', 'SEP']];
  cl.forEach((ks, i) => { const [x, y] = cen(ks), a = (i % 2 ? -.6 : .55); path(g, rect(x, y, a, 26, 20), 1); g.fillStyle = '#6f9554'; g.fill(); g.strokeStyle = '#dcd3c0'; g.lineWidth = 1.3 * k; g.beginPath(); g.ellipse(X(x), Y(y), 8 * k, 5.6 * k, a, 0, 7); g.stroke();
    path(g, rect(x, y, a, 11, 5.6), 1); g.fillStyle = '#e8dfcd'; g.fill(); path(g, rect(x, y, a, 9, 3.8), 1); g.fillStyle = '#39b4cf'; g.fill(); path(g, rect(x, y - .4, a, 9, .5), 1); g.fillStyle = 'rgba(255,255,255,.4)'; g.fill(); });
  [[372, 648, .5, '#3f7fb0'], [380, 660, .5, '#4c8f5a'], [398, 726, .55, '#4c8f5a'], [418, 700, -1, '#b5683f'], [512, 652, .55, '#3f7fb0'], [600, 372, -.6, '#4c8f5a'], [330, 700, -.9, '#4c8f5a']].forEach(([x, y, a, c]) => { path(g, rect(x, y, a, 13, 7.5), 1); g.fillStyle = c; g.fill(); path(g, rect(x, y, a, 11, 5.6), 1); g.strokeStyle = '#fff'; g.lineWidth = .35 * k; g.stroke(); });
  // Đường: vỉa hè, nhựa, dải phân cách, vạch kẻ
  const line = (P, w, c, dash) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash ? dash.map(v => v * k) : []); g.lineCap = dash ? 'butt' : 'round'; g.stroke(); g.setLineDash([]); };
  roads.forEach(([w, p]) => line(p, w + 3.6, '#d3ccbc')); line(hw, 21, '#9aa07f'); roads.forEach(([w, p]) => line(p, w, '#62676b'));
  roads.forEach(([w, p]) => { if (w >= 7) { line(p, 1.5, '#748d54'); line(p, w * .55, 'rgba(0,0,0,0)'); } else if (w >= 4) line(p, .35, '#eceae2', [2.4, 2.8]); });
  line(hw, 17, '#74797c'); line(hw, 15.6, '#63686c'); line(hw, 1.4, '#b9bdb8'); [-3.9, 3.9, -7, 7].forEach(o => { const q = hw.map((p, i) => { const a = hw[Math.max(0, i - 1)], b = hw[Math.min(hw.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / l * o, p[1] + (b[0] - a[0]) / l * o]; }); line(q, .35, '#eceae2', Math.abs(o) < 5 ? [4, 5] : null); });
  // Bóng tiếp đất dưới chân công trình
  g.shadowColor = 'rgba(20,28,24,.75)'; g.shadowBlur = 5 * k; g.fillStyle = '#8d8877';
  D.t.forEach(t => t.b.forEach(b => { path(g, rect((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.atan2(b[3] - b[1], b[2] - b[0]), Math.hypot(b[2] - b[0], b[3] - b[1]) + 9, TH + 5), 1); g.fill(); })); g.shadowBlur = 0; g.shadowColor = 'transparent';
  // Mép mờ dần vào đồng ruộng
  g.globalCompositeOperation = 'destination-in'; const fd = 70 * k; for (const [x0, y0, x1, y1] of [[0, 0, fd, 0], [GW, 0, GW - fd, 0], [0, 0, 0, fd], [0, GH, 0, GH - fd]]) { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, GW, GH); } g.globalCompositeOperation = 'source-over';
  // Đèn đường ban đêm
  const nw = 1024, nk = nw / RW, [nc, n] = mkc(nw, Math.round(RH * nk)), np = (P, w, c, b) => { n.beginPath(); P.forEach((p, i) => n[i ? 'lineTo' : 'moveTo']((p[0] - RX) * nk, (p[1] - RY) * nk)); n.strokeStyle = c; n.lineWidth = w * nk; n.shadowColor = '#ff9a3c'; n.shadowBlur = b * nk; n.stroke(); }; n.fillStyle = '#000'; n.fillRect(0, 0, nw, nc.height); n.lineCap = 'round'; roads.forEach(([w, p]) => np(p, w * .7, w > 6 ? '#b8732c' : '#6e4218', 14)); np(hw, 12, '#b0702f', 18);
  cl.forEach(ks => { const [x, y] = cen(ks); n.fillStyle = '#2f9fb8'; n.shadowColor = '#2f9fb8'; n.beginPath(); n.arc((x - RX) * nk, (y - RY) * nk, 3.2 * nk, 0, 7); n.fill(); });
  const gm = new MeshStandardMaterial({ map: tex(gc), roughness: .95, transparent: true, emissive: 0xffffff, emissiveMap: tex(nc), emissiveIntensity: 0 }); night.push([gm, 'emissiveIntensity', 0, .62]);
  const gp = new Mesh(new PlaneGeometry(RW, RH), gm); gp.rotation.x = -Math.PI / 2; gp.position.set(RX + RW / 2 - OX, 0, RY + RH / 2 - OY); gp.receiveShadow = true; S.add(gp);
  const [fc, f] = mkc(1024, 1024); f.fillStyle = '#77875a'; f.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 520; i++) { f.fillStyle = ['#6a7d4c', '#808c60', '#8d9070', '#5b7145', '#728557'][rnd() * 5 | 0]; f.globalAlpha = .28; const w = 14 + rnd() * 60, h = 10 + rnd() * 40, x = rnd() * 1024, y = rnd() * 1024, r = rnd() * 3; for (const ox of [0, -1024]) for (const oy of [0, -1024]) { f.beginPath(); f.ellipse(x + ox + 60, y + oy + 60, w, h, r, 0, 7); f.fill(); } }
  const ft = tex(fc, 1); ft.repeat.set(14, 14); const far = new Mesh(new PlaneGeometry(9000, 9000), new MeshLambertMaterial({ map: ft })); far.rotation.x = -Math.PI / 2; far.position.y = -.9; S.add(far);

  /* 2. Nước */
  const [wc, wx] = mkc(256, 256), im = wx.createImageData(256, 256), hgt = (x, y) => { let s = 0; for (const [a, b, c, p] of [[2, 3, 1, 0], [5, -2, .7, 1], [-3, 7, .5, 2], [9, 5, .35, 3], [-11, 8, .25, 4], [6, -14, .2, 5]]) s += c * Math.sin((a * x + b * y) / 256 * Math.PI * 2 + p); return s; };
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const dx = hgt(x - 1, y) - hgt(x + 1, y), dy = hgt(x, y - 1) - hgt(x, y + 1), i = (y * 256 + x) * 4; im.data[i] = 128 + dx * 150; im.data[i + 1] = 128 + dy * 150; im.data[i + 2] = 235; im.data[i + 3] = 255; } wx.putImageData(im, 0, 0);
  const nt = tex(wc, 1, false); nt.repeat.set(1 / 75, 1 / 75);
  const wm = (c) => { const m = new MeshStandardMaterial({ color: c, roughness: .16, metalness: .25, normalMap: nt, envMapIntensity: 1.15 }); m.normalScale.set(.13, .13); return m; }, wa = { lake: wm(0x3a7f86), lagoon: wm(0x3fc4cb), sanho: wm(0x3b8a86), river: wm(0x4b7f73) }; wa.canal = wa.lake;
  water.forEach(([n2, p]) => { const s = new Shape(); p.forEach((q, i) => s[i ? 'lineTo' : 'moveTo'](q[0] - OX, -(q[1] - OY))); const m = new Mesh(new ShapeGeometry(s), wa[n2]); m.rotation.x = -Math.PI / 2; m.position.y = .22; m.receiveShadow = true; S.add(m); });

  /* 3. Lưới chiếm chỗ, để cây và xe không mọc xuyên nhà */
  const [oc, o] = mkc(RW, RH); o.fillStyle = '#fff'; o.strokeStyle = '#fff'; const op = (P, cl2) => { o.beginPath(); P.forEach((p, i) => o[i ? 'lineTo' : 'moveTo'](p[0] - RX, p[1] - RY)); if (cl2) o.closePath(); };
  water.forEach(([, p]) => { op(p, 1); o.fill(); o.lineWidth = 3; o.stroke(); }); roads.forEach(([w, p]) => { op(p); o.lineWidth = w + 2.2; o.stroke(); }); op(hw); o.lineWidth = 21; o.stroke();
  D.t.forEach(t => t.b.forEach(b => { op(rect((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.atan2(b[3] - b[1], b[2] - b[0]), Math.hypot(b[2] - b[0], b[3] - b[1]) + 14, TH + 8), 1); o.fill(); })); E.bl.forEach(b => { op(b[3], 1); o.fill(); o.lineWidth = 4; o.stroke(); }); E.house.forEach(h => { op(rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 1.6, h[3] + 1.6), 1); o.fill(); }); cl.forEach(ks => { const [x, y] = cen(ks); o.beginPath(); o.arc(x - RX, y - RY, 7, 0, 7); o.fill(); });
  const od = o.getImageData(0, 0, RW, RH).data, free = (x, y) => { const a = Math.round(x - RX), b = Math.round(y - RY); return a < 0 || b < 0 || a >= RW || b >= RH || od[(b * RW + a) * 4 + 3] < 60; };

  /* 4. Cây */
  const tint = (ge, c, c2) => { const p = ge.attributes.position, a = new Color(c), b = new Color(c2 || c), out = []; ge.computeBoundingBox(); const y0 = ge.boundingBox.min.y, y1 = ge.boundingBox.max.y; for (let i = 0; i < p.count; i++) { const q = a.clone().lerp(b, (p.getY(i) - y0) / (y1 - y0 || 1)); out.push(q.r, q.g, q.b); } ge.setAttribute('color', new Float32BufferAttribute(out, 3)); return ge.index ? ge.toNonIndexed() : ge; };
  const dt = low ? 0 : 1, blob = (r, x, y, z) => { const q = new IcosahedronGeometry(r, dt); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const h = Math.sin(p.getX(i) * 9 + p.getZ(i) * 7) * .09 + 1; p.setXYZ(i, p.getX(i) * h + x, p.getY(i) * .85 * h + y, p.getZ(i) * h + z); } return tint(q, '#2c4424', '#6f9049'); };
  const tree = mergeGeometries([tint(new CylinderGeometry(.12, .2, 1.3, 5).translate(0, .6, 0), '#6b5540'), blob(1.15, 0, 2.2, 0), blob(.85, .7, 1.75, .35), blob(.8, -.55, 1.8, -.5)]); tree.computeVertexNormals();
  const fr = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, c = Math.cos(a), s = Math.sin(a), q = new BufferGeometry(), w = .28; q.setAttribute('position', new Float32BufferAttribute([0, 3.9, 0, c * 1.1 - s * w, 4.15, s * 1.1 + c * w, c * 1.1 + s * w, 4.15, s * 1.1 - c * w, c * 1.1 - s * w, 4.15, s * 1.1 + c * w, c * 2, 3.3, s * 2, c * 1.1 + s * w, 4.15, s * 1.1 - c * w], 3)); q.setAttribute('uv', new Float32BufferAttribute(new Array(12).fill(0), 2)); q.computeVertexNormals(); fr.push(tint(q, '#4a6b30', '#7a994b')); }
  const palm = mergeGeometries([tint(new CylinderGeometry(.11, .19, 4, 5).translate(0, 2, 0), '#8a745a'), ...fr]);
  const tp = [], pp = [], add = (x, y, s) => { if (free(x, y)) tp.push([x, y, s]); }, along = (P, off, step, fn) => { let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!l) continue; for (acc += l; acc >= step; acc -= step) { const t = 1 - (acc - step) / l, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; fn(a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off, Math.atan2(b[1] - a[1], b[0] - a[0])); } } };
  const q = low ? 1.7 : 1;
  roads.forEach(([w, p]) => [-1, 1].forEach(s => along(p, s * (w / 2 + 2.7), 5.4 * q, (x, y) => add(x + rnd() - .5, y + rnd() - .5, .95 + rnd() * .55)))); along(hw, 13, 6 * q, (x, y) => add(x, y, 1.1 + rnd() * .5)); along(hw, -13, 6 * q, (x, y) => add(x, y, 1.1 + rnd() * .5));
  water.forEach(([n2, p]) => { const c = [...p, p[0]]; [-1, 1].forEach(s => along(c, s * (n2 === 'canal' ? 5 : n2 === 'lagoon' ? 9 : 6), 8.5 * q, (x, y) => { if (free(x, y)) (n2 === 'river' ? tp : pp).push([x, y, .95 + rnd() * .5]); })); });
  const inP = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const scat = (P, den) => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n3 = (x1 - x0) * (y1 - y0) * den / q; for (let i = 0; i < n3; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inP(P, x, y)) add(x, y, .8 + rnd() * .7); } };
  E.lots.forEach(p => scat(p, .02)); scat(E.uni, .017); E.house.forEach(h => { if (rnd() < .7 / q) add(h[0] + (rnd() - .5) * 7, h[1] + (rnd() - .5) * 7, .5 + rnd() * .35); });
  // Ngoài ranh khu: làng xóm, rặng cây (chỉ để có bối cảnh)
  const hull = [[150, 540], [330, 415], [650, 215], [1190, 655], [1180, 840], [960, 1010], [600, 1075], [480, 990]], vil = [];
  for (let i = 0; i < 46; i++) { const cx = RX - 330 + rnd() * (RW + 700), cy = RY - 420 + rnd() * (RH + 620); if (inP(hull, cx, cy) || cy > 950) continue; const a = rnd() * 3, m = 14 + rnd() * 26; for (let j = 0; j < m; j++) { const u = (rnd() - .5) * 74, v = (rnd() - .5) * 42, x = cx + u * Math.cos(a) - v * Math.sin(a), y = cy + u * Math.sin(a) + v * Math.cos(a); if (inP(hull, x, y) || !free(x, y)) continue; if (rnd() < .62) vil.push([x, y, 3.4 + rnd() * 3, 3 + rnd() * 1.8, (a + (rnd() < .5 ? 0 : 1.57)) * 57.3, .7 + rnd() * .9]); else tp.push([x, y, .9 + rnd() * .7]); } }
  // Khu đất trống giữa khu: để cỏ và vài bụi cây, không vẽ thành công viên
  const bare = [[330, 470], [400, 395], [505, 330], [560, 420], [545, 520], [480, 570], [400, 560]];
  for (let i = 0; i < (low ? 45 : 90); i++) { const cx = 190 + rnd() * 980, cy = 230 + rnd() * 780; if (!inP(hull, cx, cy) || inP(bare, cx, cy)) continue; for (let j = 0; j < 12; j++) add(cx + (rnd() - .5) * 34, cy + (rnd() - .5) * 24, .8 + rnd() * .8); }
scat(bare, .003);
  for (let i = 0; i < (low ? 170 : 420); i++) { const cx = RX - 420 + rnd() * (RW + 840), cy = RY - 520 + rnd() * (RH + 760), m = 7 + rnd() * 13, a = rnd() * 3; for (let j = 0; j < m; j++) { const u = (rnd() - .5) * 60, v = (rnd() - .5) * 14; add(cx + u * Math.cos(a) - v * Math.sin(a), cy + u * Math.sin(a) + v * Math.cos(a), 1 + rnd() * .9); } }
  const o3 = new Object3D(), cT = new Color(), inst = (ge, m, L, fn) => { const I = new InstancedMesh(ge, m, L.length); L.forEach((v, i) => { fn(v, i, I); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); }); I.castShadow = I.receiveShadow = true; S.add(I); return I; };
  const vm = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }), vt = new MeshLambertMaterial({ vertexColors: true });
  const put = (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, rnd() * 6.28, 0); o3.scale.setScalar(v[2] * 1.25); I.setColorAt(i, cT.setHSL(.23 + rnd() * .07, .25 + rnd() * .25, .78 + rnd() * .2)); };
  inst(tree, vt, tp, put); inst(palm, vm, pp, put);

  /* 5. Nhà thấp tầng: tường kem, mái dốc */
  const hg = new Geo(), hb = rect(0, 0, 0, 1, 1), wl = col('#f1e9dc'); hg.ring(hb, 0, .62, wl); const ev = rect(0, 0, 0, 1.12, 1.16), rf = col('#ffffff');
  [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([a, b]) => { const A = ev[a], B = ev[b], rg = [[-.22, 0], [.22, 0], [.22, 0], [-.22, 0]], C = rg[b], Dd = rg[a], dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), n2 = [-dz / l * .6, .8, dx / l * .6]; hg.quad([A[0], .6, A[1]], [B[0], .6, B[1]], [C[0], 1, C[1]], [Dd[0], 1, Dd[1]], n2, [0, 0, 0, 0, 0, 0, 0, 0], [.999, .999, .999]); });
  const houseG = hg.build(), tones = ['#9aa3aa', '#8b949c', '#a9a59d', '#b98a72', '#7f8a94'];
  // instanceColor chỉ nhuộm mái: tường giữ màu nhờ hai lưới riêng
  const wg = new Geo(); wg.ring(hb, 0, .62, wl); const rg2 = houseG.clone(); rg2.setIndex([...houseG.index.array].slice(24)); const hm = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }); const hp = (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[4] * Math.PI / 180, 0); o3.scale.set(v[2], 5.4 * (v[5] || 1), v[3]); I.setColorAt(i, cT.set(I.userData.r ? v[5] ? ['#b0674c', '#a35a44', '#8b949c', '#c0b7a8'][rnd() * 4 | 0] : tones[(v[0] / 90 + v[1] / 120 | 0) % 5] : '#ffffff').multiplyScalar(.92 + rnd() * .14)); };
  { const HS = [...E.house, ...vil], A = new InstancedMesh(wg.build(), hm, HS.length), B = new InstancedMesh(rg2, hm, HS.length); B.userData.r = 1; for (const I of [A, B]) { HS.forEach((v, i) => { hp(v, i, I); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); }); I.castShadow = I.receiveShadow = true; S.add(I); } }

  /* 6. Công trình riêng */
  const gen = facade(['#f3efe6', '#cfc8ba', '#4f6473', '#f3efe6']), F = new Geo(), V = new Geo(), GL = new Geo(), w3 = [1, 1, 1], L2 = P => P.map(p => [p[0] - OX, p[1] - OY]), ins = (P, d) => { const c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * (1 - d / l), c[1] + (p[1] - c[1]) * (1 - d / l)]; }); };
  let vault = [];
  E.bl.forEach(([nm, ty, fl, P]) => { const p = L2(P), H = fl * FL * 1.15;
    if (ty === 'school' || ty === 'uni') { const rc = ty === 'uni' ? col('#b06a4c') : [col('#e07b3a'), col('#4a7fb5'), col('#d9d4c8')][nm.length % 3], c = p.reduce((a, v) => [a[0] + v[0] / 4, a[1] + v[1] / 4], [0, 0]); p.forEach((a, i) => { if (i === 3 && ty === 'school') return; const b = p[(i + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), an = Math.atan2(dz, dx), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, dl = Math.hypot(c[0] - mx, c[1] - mz), wd = Math.min(6.5, l * .3); box(F, V, mx + (c[0] - mx) / dl * 3.6, mz + (c[1] - mz) / dl * 3.6, an, l - 5, wd, 0, H, w3, rc); });
      if (nm === 'VinUni') { box(V, V, c[0], c[1], .5, 6, 6, 0, 27, col('#efe3cf'), rc); box(V, V, c[0], c[1], .5, 7, 7, 27, 28.4, col('#c9a26a'), rc); box(V, V, c[0], c[1], .5, 4.4, 4.4, 28.4, 33, col('#efe3cf'), rc); vault.push(['cone', c[0], 36.5, c[1], 4, 7, '#b06a4c']); } }
    else if (ty === 'park') { const y = 1.5; for (let i = 0; i < 5; i++) { V.ring(ins(p, i % 2 ? .6 : 0), i * y, i * y + y, col(i % 2 ? '#3f5a4a' : ['#f0c22e', '', '#5aa845', '', '#f0c22e'][i])); } V.cap(p, 5 * y, col('#cfd3cd')); const a = p[0], b = p[1], d = p[3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = Math.hypot(d[0] - a[0], d[1] - a[1]); vault.push(['vault', (p[0][0] + p[2][0]) / 2, 5 * y, (p[0][1] + p[2][1]) / 2, l * .7, w * .5, -Math.atan2(b[1] - a[1], b[0] - a[0])]); }
    else if (ty === 'office') { GL.ring(p, 0, H * .9, w3, 12, 12); GL.ring(ins(p, 1.4), H * .9, H, w3, 12, 12); V.cap(p, H * .9, col('#9fb0ba')); V.cap(ins(p, 1.4), H, col('#dfe6ea')); }
    else if (ty === 'mall') { V.ring(p, 0, H * .72, col('#f6f3ec')); GL.ring(ins(p, 2.5), H * .72, H, w3); V.cap(p, H * .72, col('#dcd8cd')); V.cap(ins(p, 2.5), H, col('#e9ecec')); vault.push(['vault', (p[0][0] + p[2][0]) / 2, H, (p[0][1] + p[2][1]) / 2, 50, 12, -.72]); }
    else { F.ring(p, 0, H); V.cap(p, H, col(ty === 'shop' ? '#a9b0b3' : '#d9d4c8')); } });
  const fm = new MeshStandardMaterial({ map: gen.map, roughnessMap: gen.rough, roughness: 1, vertexColors: true, emissive: 0xffffff, emissiveMap: gen.dim, emissiveIntensity: 0 }), vv = new MeshStandardMaterial({ vertexColors: true, roughness: .8 }), [pc, px] = mkc(128, 128), gl = new MeshStandardMaterial({ map: (() => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { px.fillStyle = ['#7fb2cf', '#6fa3c3', '#8fc0d8', '#6497b8'][rnd() * 4 | 0]; px.fillRect(i * 16, j * 16, 16, 16); px.fillStyle = 'rgba(235,244,248,.75)'; px.fillRect(i * 16, j * 16, 16, 2); px.fillRect(i * 16, j * 16, 1.5, 16); } return tex(pc, 1); })(), roughness: .12, metalness: .55, emissive: 0x1a3a4c, emissiveIntensity: 0 }); night.push([fm, 'emissiveIntensity', 0, 1.2], [gl, 'emissiveIntensity', 0, .8]);
  [[F, fm], [V, vv], [GL, gl]].forEach(([a, m]) => { const e = new Mesh(a.build(), m); e.castShadow = e.receiveShadow = true; S.add(e); });
  const vg = new MeshStandardMaterial({ color: 0x4fb0a8, roughness: .15, metalness: .3, side: DoubleSide });
  vault.forEach(v => { let e; if (v[0] === 'cone') { e = new Mesh(new ConeGeometry(v[4], v[5], 4), new MeshLambertMaterial({ color: v[6] })); e.position.set(v[1], v[2], v[3]); e.rotation.y = .5 + Math.PI / 4; } else { e = new Mesh(new CylinderGeometry(1, 1, 1, 18, 1, false, 0, Math.PI), vg); e.scale.set(v[5] * .35, v[4], v[5] / 2); e.rotation.set(0, v[6], Math.PI / 2, 'YXZ'); e.position.set(v[1], v[2], v[3]); } e.castShadow = true; S.add(e); });

  /* 7. Xe trên đường */
  const cars = []; [...roads.filter(r => r[0] >= 5), [16, hw], [16, hw]].forEach(([w, p]) => [-1, 1].forEach(s => along(p, s * w * .27, 13, (x, y, a) => { if (rnd() < .55) cars.push([x, y, a]); })));
  const cg = mergeGeometries([new CylinderGeometry(.71, .71, .5, 4, 1).rotateY(Math.PI / 4).scale(1.6, 1, .75).translate(0, .45, 0), new CylinderGeometry(.5, .66, .42, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .75).translate(-.1, .9, 0)]);
  inst(cg, new MeshStandardMaterial({ roughness: .4 }), cars, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[2], 0); o3.scale.setScalar(1); I.setColorAt(i, cT.set(['#f4f4f2', '#2b2f33', '#a8adb0', '#b23a32', '#2f5f93', '#e8e6df'][rnd() * 6 | 0])); });

  /* 8. Trời: bản ngày và bản chạng vạng */
  const sky = (st, sun) => { const [c, x] = mkc(1024, 512), q2 = x.createLinearGradient(0, 0, 0, 512); st.forEach(([a, b]) => q2.addColorStop(a, b)); x.fillStyle = q2; x.fillRect(0, 0, 1024, 512); if (sun) { const s = x.createRadialGradient(300, 150, 4, 300, 150, 150); s.addColorStop(0, 'rgba(255,250,235,1)'); s.addColorStop(.1, 'rgba(255,240,210,.8)'); s.addColorStop(1, 'rgba(255,235,205,0)'); x.fillStyle = s; x.fillRect(0, 0, 1024, 512); for (let i = 0; i < 60; i++) { const cx = rnd() * 1024, cy = 185 + rnd() * 62; for (let j = 0; j < 9; j++) { const X2 = cx + (rnd() - .5) * 90, Y2 = cy + (rnd() - .5) * 12, r = 8 + rnd() * 16, z = x.createRadialGradient(X2, Y2, 0, X2, Y2, r); z.addColorStop(0, 'rgba(255,255,255,.22)'); z.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = z; x.fillRect(X2 - r, Y2 - r, 2 * r, 2 * r); } } } return tex(c); };
  const sg = new SphereGeometry(4200, 32, 24), s1 = new Mesh(sg, new MeshBasicMaterial({ map: sky([[0, '#3f86c4'], [.36, '#69a9dc'], [.44, '#94c4e8'], [.485, '#d3e6f0'], [.5, '#e6ece8'], [1, '#c9d2bf']], 1), side: BackSide, fog: false, toneMapped: false, depthWrite: false })), s2 = new Mesh(sg, new MeshBasicMaterial({ map: sky([[0, '#0b1830'], [.3, '#1c3557'], [.44, '#5a5f86'], [.49, '#d08a63'], [.505, '#33425c'], [1, '#141f2c']]), side: BackSide, fog: false, toneMapped: false, transparent: true, opacity: 0, depthWrite: false })); s1.renderOrder = -2; s2.renderOrder = -1; S.add(s1, s2); night.push([s2.material, 'opacity', 0, 1]);
  const es = new Scene(); es.add(new Mesh(sg, s1.material)); const pm = new PMREMGenerator(R); S.environment = pm.fromScene(es, 0, 1, 9000).texture; pm.dispose();
  return { night, water: nt, trees: tp.length + pp.length };
}
