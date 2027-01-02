// Phần riêng của bản đồ Ocean Park 3. Tọa độ: 1 đơn vị = 2,95 m, bắc ở trên, khớp ảnh vệ tinh và OpenStreetMap.
// Cùng hệ với bản đồ Ocean Park 2, chỉ dời gốc: x3 = x2 + 66, y3 = y2 + 322.
import { Mesh, MeshLambertMaterial, CylinderGeometry, ConeGeometry, BoxGeometry, TubeGeometry, IcosahedronGeometry, SphereGeometry, CatmullRomCurve3, Vector3, InstancedMesh, Float32BufferAttribute } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { nap, lau } from '../ban-do-ocean-park-1/nhip.js';
import { matnha, dung, ranh, cauDongTay } from '../ban-do-ocean-park-2/nha.js';
import * as O2 from './ocp2.js';
import * as VC from '../ban-do-ocean-park-2/vincom.js';

const [OX, OY] = [600, 480], ECO = [-874, 372]; // Ecopark ở phía tây, cách khoảng 4–5 km
const rx = (x, y, a, L, W) => { const c = Math.cos(a), s = Math.sin(a); return [[-L / 2, W / 2], [L / 2, W / 2], [L / 2, -W / 2], [-L / 2, -W / 2]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]); };
const trong = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const noi = (P, d) => { const c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * (1 + d / l), c[1] + (p[1] - c[1]) * (1 + d / l)]; }); };
const V2 = [66, 322]; // dời Vincom và ngã tư từ hệ Ocean Park 2 sang
const RAD = Math.PI / 180, nam2 = (x, y) => y > 745 && x > 40 && x < 1240 && y < 1440; // vùng Ocean Park 2

export const CF = {
  O: [OX, OY], R: [150, -290, 900, 1116], eco: ECO,
  // tường, trụ, kính, lan can, màu nhấn
  STYLE: {
    mel: ['#d9cfc2', '#5b4b41', '#41505b', '#f0e8dc', '#8a5f45'], cty: ['#e6e4de', '#56626a', '#4a6472', '#f6f4ee', '#3a7ca5'],
    'vinh-xanh': ['', '', '', '#fff', '#2f9a72'], 'dao-ngoc': ['', '', '', '#fff', '#2f8fa8'], 'vinh-tay': ['', '', '', '#fff', '#c98a3a'], 'thoi-dai': ['', '', '', '#fff', '#b0603c'], 'anh-duong': ['', '', '', '#fff', '#dba12c'], 'thien-duong': ['', '', '', '#fff', '#3f7fc0'], bien: ['', '', '', '#fff', '#4a9ab5'], ven: ['', '', '', '#fff', '#c2547a'], 'fullton-edition': ['', '', '', '#fff', '#7a5c8f'], 'fullton-regal': ['', '', '', '#fff', '#5c4a78']
  },
  FIN: { mel: 2, cty: 2 },
  SITE: [[172, 420], [172, 212], [176, 140], [420, 128], [545, 96], [604, -44], [640, -150], [716, -262], [930, -262], [958, -70], [990, 140], [1022, 300], [1024, 520], [960, 630], [800, 722], [712, 762], [664, 806], [500, 806], [470, 786], [400, 778], [262, 650], [200, 520]],
  cl: [],
  thuyen: [[250, 375], [226, 408], [322, 350], [400, 345], [600, 480], [622, 520], [690, 674], [760, 648], [835, 600], [560, 250], [640, 236]],

  nen({ g, k, X, Y, path, fill, spline, rect, E }) {
    const duong = (P, w, c) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.stroke(); };
    // Đường làng, sân quanh trường
    E.dx.forEach(p => { duong(p, 3.4, '#a8a795'); duong(p, 2, '#8d8f8a'); });
    E.bl.forEach(([,,, P]) => fill(noi(P, 7), '#cfc9bb'));
    // Lô căn hộ: nền vườn
    fill([[367, 447], [402, 531], [352, 553], [316, 470]].map(p => p), '#8aa86a'); fill([[443, 614], [477, 695], [430, 715], [394, 634]], '#8aa86a'); fill([[403, 534], [438, 612], [366, 642], [331, 563]], '#8aa86a');
    fill(E.ttdat, '#a7a884'); path(g, E.ttdat, 1); g.strokeStyle = '#d6cfbf'; g.lineWidth = 2 * k; g.stroke(); fill([[719, 436], [795, 402], [812, 440], [736, 474]], '#8fae70');
    // Từng phân khu: nền, đường nội khu, vỉa hè, vườn
    Object.entries(E.ranh).forEach(([z, P]) => { fill(P, { ven: '#d9cdb6', 'dao-ngoc': '#8fa873' }[z] || '#b9b5a4'); path(g, P, 1); g.strokeStyle = '#d3ccbc'; g.lineWidth = 2 * k; g.stroke(); });
    E.dno.forEach(([w, p]) => duong(p, w + 2.2, '#d3ccbc')); E.dno.forEach(([w, p]) => duong(p, w, '#7f8386'));
    for (const [z, L] of Object.entries(E.kn)) { const t = z === 'ven'; if (!t) L.forEach(r => fill(rect(r[0], r[1], r[4] * RAD, r[2] + 2.6, r[3] + 2.6), '#d0cabb')); L.forEach(r => fill(rect(r[0], r[1], r[4] * RAD, r[2] + .8, r[3] + .6), t ? '#c8bfae' : '#86a065')); }
    Object.values(E.nt).forEach(L => L.forEach(([x, y, a]) => fill(rect(x, y, a * RAD, 5.2, 7), '#86a86a')));
    // Công viên trong phân khu: cỏ, lối dạo
    E.cv.forEach(p => { fill(p, '#7fa65a'); path(g, p, 1); g.strokeStyle = '#e6dfcf'; g.lineWidth = 1.4 * k; g.stroke(); const c = p.reduce((a, v) => [a[0] + v[0] / p.length, a[1] + v[1] / p.length], [0, 0]); path(g, spline(p.map(v => [c[0] + (v[0] - c[0]) * .62, c[1] + (v[1] - c[1]) * .62])), 1); g.strokeStyle = '#ece5d4'; g.lineWidth = 1.2 * k; g.stroke(); });
    // Công viên nước Paradise Bay: vườn, lối dạo, bãi cát quanh hồ
    fill(E.pb, '#6f9a52'); { const h = E.water.find(w => w[0] === 'lake')[1], s = spline(h); path(g, s, 1); g.strokeStyle = '#eadfc4'; g.lineWidth = 26 * k; g.stroke(); g.strokeStyle = '#f4ead0'; g.lineWidth = 20 * k; g.stroke(); }
    fill(rect(634, 592, -23 * RAD, 62, 54), '#dcd0b6'); [[655, 575, 14], [610, 575, 9], [650, 545, 8]].forEach(([x, y, r]) => { g.beginPath(); g.arc(X(x), Y(y), r * k, 0, 7); g.fillStyle = '#6f9a52'; g.fill(); }); { g.beginPath(); g.arc(X(E.vom[0]), Y(E.vom[1]), 17 * k, 0, 7); g.fillStyle = '#e9dfc9'; g.fill(); }
    // Quảng trường The Venice và bãi xe phía đông
    fill(E.qtv, '#e6dac4'); fill(E.baixe, '#8b8f90'); { const [a, b, c, d] = E.baixe; for (let i = 1; i < 9; i++) { const t = i / 9, m = (p, q) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; duong([m(a, b), m(d, c)], .4, '#dfe2e0'); } }
  },
  nen2(c) {
    const { g, k, X, Y, E } = c; VC.nen(c, ...V2);
    { const [x, y] = E.vx; for (const [r, c] of [[14, '#d3ccbc'], [12.4, '#62676b'], [7.6, '#d3ccbc'], [6.8, '#6f9d4d'], [2.6, '#d9a441']]) { g.beginPath(); g.arc(X(x), Y(y), r * k, 0, 7); g.fillStyle = c; g.fill(); } }
    { const [x, y] = E.hoa, r = 8; g.save(); g.translate(X(x), Y(y)); g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.fillStyle = '#efe6d2'; g.fill(); for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * 6.283); g.beginPath(); g.ellipse(0, -r * .55 * k, r * .2 * k, r * .42 * k, 0, 0, 7); g.fillStyle = i % 2 ? '#b9a27e' : '#d7c6a4'; g.fill(); g.restore(); } g.restore(); }
  },
  dem({ n, nk, RX, RY, E }) {
    n.shadowBlur = 0; const p = (P, c) => { n.beginPath(); P.forEach((v, i) => n[i ? 'lineTo' : 'moveTo']((v[0] - RX) * nk, (v[1] - RY) * nk)); n.closePath(); n.fillStyle = c; n.fill(); }, l = (P, w, c) => { n.beginPath(); P.forEach((v, i) => n[i ? 'lineTo' : 'moveTo']((v[0] - RX) * nk, (v[1] - RY) * nk)); n.strokeStyle = c; n.lineWidth = w * nk; n.stroke(); };
    Object.entries(E.ranh).forEach(([z, P]) => p(P, z === 'ven' ? '#9a5f26' : z === 'dao-ngoc' ? '#17200f' : '#2a210f')); E.dno.forEach(([w, P]) => l(P, w + 2, '#7d4d1e')); for (const L of Object.values(E.kn)) L.forEach(r => p(rx(r[0], r[1], r[4] * RAD, r[2], r[3]), '#1c1108'));
    VC.dem({ n, nk, RX, RY }, ...V2); E.cv.forEach(P => p(P, '#3c2c12')); p(E.pb, '#3a2c14'); p(E.qtv, '#8a5a24');
  },
  chiem({ op, o, rect, E }) {
    Object.entries(E.ranh).forEach(([z, p]) => { if (z !== 'dao-ngoc') { op(p, 1); o.fill(); } }); Object.values(E.nt).forEach(L => L.forEach(([x, y, a]) => { op(rect(x, y, a * RAD, 6.4, 7), 1); o.fill(); }));
    E.kn['dao-ngoc'].forEach(r => { op(rect(r[0], r[1], r[4] * RAD, r[2] + 2, r[3] + 2), 1); o.fill(); }); E.dno.forEach(([w, p]) => { op(p); o.lineWidth = w + 1.6; o.stroke(); }); E.dx.forEach(p => { op(p); o.lineWidth = 4; o.stroke(); });
    op(E.pb, 1); o.fill(); op(E.baixe, 1); o.fill(); op(E.qtv, 1); o.fill(); E.xuong.forEach(p => { op(p, 1); o.fill(); }); op(rect(...E.sanh.slice(0, 2), E.sanh[4] * RAD, E.sanh[2] + 8, E.sanh[3] + 8), 1); o.fill(); o.beginPath(); o.arc(E.vx[0] - CF.R[0], E.vx[1] - CF.R[1], 14, 0, 7); o.fill(); VC.chiem({ op, o }, ...V2); O2.DAY.forEach(r => { op(rect(r[0], r[1], r[4] * RAD, r[2] + 2, r[3] + 2), 1); o.fill(); });
    { const [a, b] = E.cauDT, l = Math.hypot(b[0] - a[0], b[1] - a[1]); op(rect((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]), l + 17, 17), 1); o.fill(); }
  },
  cay({ add, scat, inP, rnd, low, tp, pp, free, along, E }) {
    VC.cay({ tp, low, rnd, along }, ...V2);
    const q = low ? .55 : 1, tha = (P, den, loai = tp, s0 = .7, ok = () => true) => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = (x1 - x0) * (y1 - y0) * den * q; for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inP(P, x, y) && ok(x, y)) loai.push([x, y, s0 + rnd() * .55]); } };
    const nkg = (x, y) => !E.nk.some(v => Math.hypot(v[1] - x, v[2] - y) < Math.max(v[3], v[4]) * .62 + 1.5), ho = E.water.find(w => w[0] === 'lake')[1], xa = (x, y) => nkg(x, y) && !inP(ho, x, y) && !ho.some(h => Math.hypot(h[0] - x, h[1] - y) < 11) && Math.hypot(x - E.vom[0], y - E.vom[1]) > 17;
    E.cv.forEach(p => tha(p, .05, tp, .65, nkg)); tha(E.pb, .034, tp, .8, xa); tha(E.pb, .016, pp, .95, (x, y) => nkg(x, y) && !inP(ho, x, y) && Math.hypot(x - E.vom[0], y - E.vom[1]) > 17);
    E.xanh.forEach(([p, d]) => d && scat(p, d)); E.lang.forEach(p => scat(p, .03)); E.lots.forEach(p => scat(p, .012));
    // Hàng cây trên dải phân cách Đại lộ Bốn Mùa và hai bên Hừng Đông
    along(E.roads[0][1], 0, low ? 9 : 5, (x, y) => Math.hypot(x - E.vx[0], y - E.vx[1]) > 15 && tp.push([x, y, .75 + rnd() * .3])); along([[462, 375], [500, 359], [541, 341], [568, 329]], 1.6, low ? 7 : 3.4, (x, y) => tp.push([x, y + rnd() * 2, .9 + rnd() * .4]));
    for (let i = 0; i < 10; i++) { const a = i * .628; pp.push([E.vx[0] + Math.cos(a) * 4.6, E.vx[1] + Math.sin(a) * 4.6, .9]); }
  },
  async rieng({ S, mat, low, night, Geo, col, box, tex, mkc, rnd, E, inst, instA, spline, vm, o3, cT }) {
    VC.khoi({ S, mat, low, night, col, tex, mkc, box, spline, rnd }, ...V2);
    if (lau()) await nap();
    const put = (e, x, y, z, ry = 0) => { e.position.set(x - OX, y, z - OY); e.rotation.y = ry; e.castShadow = true; e.receiveShadow = true; S.add(e); return e; }, V = new Geo(), B = (x, y, a, L, W, h0, h1, c, t) => box(V, V, x - OX, y - OY, a, L, W, h0, h1, col(c), col(t || c));
    if (lau()) await nap();
    // Cây trên vỉa hè từng dãy
    { const T = []; for (const [z, L] of Object.entries(E.kn)) { const st = low ? 15 : z === 'ven' ? 6.4 : 5.6; L.forEach(r => { const a = r[4] * RAD, c = Math.cos(a), s = Math.sin(a); [[r[5], 1], [r[6], -1]].forEach(([q, sg]) => { if (!q) return; const v = sg * (r[3] / 2 + .75); for (let u = -r[2] / 2 + 1.2 + rnd() * 2; u < r[2] / 2 - .6; u += st * (.8 + rnd() * .4)) T.push([r[0] + u * c - v * s, r[1] + u * s + v * c, .55 + rnd() * .35]); }); }); }
      const ge = new IcosahedronGeometry(1.15, 0), p = ge.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 1.15) / 2.3; C.push(.13 + t * .24, .24 + t * .27, .1 + t * .1); } ge.setAttribute('color', new Float32BufferAttribute(C, 3));
      await instA(ge, vm, T, (v, i, I) => { o3.position.set(v[0] - OX, v[2] * 1.9, v[1] - OY); o3.rotation.set(0, rnd() * 6.28, 0); o3.scale.set(v[2], v[2] * 1.25, v[2]); I.setColorAt(i, cT.setHSL(.19 + rnd() * .11, .2 + rnd() * .25, .66 + rnd() * .3)); }); }
    if (lau()) await nap();
    // Ô tô đỗ dọc ngõ và trong bãi xe, chỉ dựng trên máy tính
    if (!low) { const T = []; for (const [z, L] of Object.entries(E.kn)) if (z !== 'ven' && z !== 'fullton-regal' && z !== 'dao-ngoc') L.forEach(r => { const a = r[4] * RAD, c = Math.cos(a), s = Math.sin(a); [[r[5], 1], [r[6], -1]].forEach(([q, sg]) => { if (!q) return; const v = sg * (r[3] / 2 + 1.9); for (let u = -r[2] / 2 + 2; u < r[2] / 2 - 2; u += 2.1) if (rnd() < .09) T.push([r[0] + u * c - v * s, r[1] + u * s + v * c, a]); }); });
      { const [a, b, , d] = E.baixe; for (let i = 0; i < 60; i++) { const t = (i % 12 + .5) / 12, v = (Math.floor(i / 12) + .5) / 5; if (rnd() < .6) T.push([a[0] + (b[0] - a[0]) * t + (d[0] - a[0]) * v, a[1] + (b[1] - a[1]) * t + (d[1] - a[1]) * v, 2.2]); } }
      await instA(mergeGeometries([new BoxGeometry(1.55, .42, .72).translate(0, .36, 0), new BoxGeometry(.85, .32, .64).translate(-.08, .72, 0)]), mat(low, { roughness: .4 }), T, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[2], 0); o3.scale.setScalar(1); I.setColorAt(i, cT.set(['#f4f4f2', '#2b2f33', '#a8adb0', '#b23a32', '#2f5f93', '#e8e6df'][rnd() * 6 | 0])); }); }
    if (lau()) await nap();
    /* Paradise Bay: nhà vòm trắng, tháp trượt, máng trượt, ô che nắng */
    { const [x, y, r] = E.vom, vo = mat(low, { color: 0xf6f3ea, roughness: .55, emissive: 0xffe0a8, emissiveIntensity: 0 }), g2 = mat(low, { color: 0xd9d2c2, roughness: .7 }); night.push([vo, 'emissiveIntensity', 0, .35]); put(new Mesh(new CylinderGeometry(r * .96, r * .96, 2.4, 28, 1, true), g2), x, 1.2, y); const e = put(new Mesh(new ConeGeometry(r + 1.2, 4.6, 32), vo), x, 4.6, y); e.scale.y = 1; put(new Mesh(new CylinderGeometry(1.6, 2, 1.4, 12), vo), x, 7.2, y);
      const go = mat(low, { color: 0x9a6b3f, roughness: .9 }), ma = mat(low, { color: 0xe7a93c, roughness: .7 }); [[612, 583, 618, 592, 6], [617, 579, 606, 590, 7.5], [661, 556, 652, 560, 6], [664, 584, 655, 579, 7], [652, 585, 648, 578, 5]].forEach(([a, b, c, d, h], i) => { const D2 = [c - a, d - b], n = [-D2[1] * .45, D2[0] * .45], P = [0, .12, .28, .44, .6, .78, 1].map(t => { const o = Math.sin(t * 9) * (i % 2 ? 1 : -1); return new Vector3(a + D2[0] * t + n[0] * o - OX, h * (1 - t) ** 1.15 + .6, b + D2[1] * t + n[1] * o - OY); }), m = new Mesh(new TubeGeometry(new CatmullRomCurve3(P), low ? 14 : 30, .6, 5), mat(low, { color: ['#f2c32f', '#2f74c9', '#e23b34', '#2aa57a', '#e8772e'][i], roughness: .35 })); m.castShadow = true; S.add(m); put(new Mesh(new BoxGeometry(2.2, h, 2.2), go), a, h / 2, b, .4); put(new Mesh(new ConeGeometry(2.2, 1.8, 4), ma), a, h + 1.1, b, .4 + Math.PI / 4); });
      const ho = E.water.find(w => w[0] === 'lake')[1], O = []; ho.forEach((h, i) => { const q = ho[(i + 1) % ho.length], l = Math.hypot(q[0] - h[0], q[1] - h[1]); for (let u = 0; u < l; u += low ? 7 : 3.4) { const nx = -(q[1] - h[1]) / l, ny = (q[0] - h[0]) / l, a = h[0] + (q[0] - h[0]) * u / l, b = h[1] + (q[1] - h[1]) * u / l; for (const o of [-7.5, 7.5]) { const X = a + nx * o, Y = b + ny * o; if (!trong(ho, X, Y) && rnd() < .8) O.push([X + rnd() * 2 - 1, Y + rnd() * 2 - 1]); } } });
      await instA(new ConeGeometry(1.15, .6, 8).translate(0, 1.5, 0), mat(low, { roughness: .8 }), O, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, rnd() * 6, 0); o3.scale.setScalar(.9 + rnd() * .4); I.setColorAt(i, cT.set(['#c98f4e', '#b87d3f', '#ffffff', '#d8a765'][i % 4])); }); }
    if (lau()) await nap();
    // Cầu qua kênh The Venice, cầu đi bộ sang K-Town, cầu qua sông Bắc Hưng Hải
    const cau = (a, b, y0, w, c, tru) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), t = Math.atan2(dz, dx), N = tru ? 14 : 8; for (let i = 0; i < N; i++) { const u = (i + .5) / N, h = y0 * (tru ? Math.min(1, Math.sin(Math.PI * u) * 1.9) : Math.sin(Math.PI * u)) + .9, x = a[0] + dx * u, z = a[1] + dz * u; B(x, z, t, l / N + .25, w, h - .6, h, c, tru === 2 ? '#6a6f72' : '#efe9dc'); for (const o of [-1, 1]) B(x - Math.sin(t) * o * (w / 2 - .15), z + Math.cos(t) * o * (w / 2 - .15), t, l / N + .25, .25, h, h + .8, '#f3eddf'); if (tru && i % 3 === 1) B(x, z, t, .9, w * .7, 0, h - .6, '#cfc8b8'); } };
    E.cauV.forEach(([a, b]) => cau(a, b, 1.5, 2.2, '#e8dcc4')); cauDongTay({ S, low, night, mat, box }, E.cauDT); cau(...E.cauS, 2.2, 8, '#b9b5aa', 2);
    if (lau()) await nap();
    // Tháp đồng hồ cuối kênh The Venice
    { const [a, b] = E.dong, br = mat(low, { color: 0xb4553a, roughness: .8, emissive: 0xff9a4a, emissiveIntensity: 0 }), kem = mat(low, { color: 0xf2e6cf, roughness: .7, emissive: 0xffc06a, emissiveIntensity: 0 }); night.push([br, 'emissiveIntensity', 0, .28], [kem, 'emissiveIntensity', 0, .6]); put(new Mesh(new BoxGeometry(3.6, 17, 3.6), br), a, 8.5, b, .4); put(new Mesh(new BoxGeometry(4.2, 4, 4.2), kem), a, 19, b, .4); put(new Mesh(new BoxGeometry(4.8, .6, 4.8), kem), a, 21.2, b, .4); put(new Mesh(new ConeGeometry(3, 6, 4), mat(low, { color: 0x3f7f72, roughness: .7 })), a, 24.5, b, .4 + Math.PI / 4); }
    if (lau()) await nap();
    // Vinschool: hai khối tròn mái vườn ở phía đông
    for (const [x, y, r] of [[787, 380, 8.5], [803, 380, 10]]) { const t = mat(low, { color: 0xefe9dd, roughness: .7, emissive: 0xffca7a, emissiveIntensity: 0 }); night.push([t, 'emissiveIntensity', 0, .25]); put(new Mesh(new CylinderGeometry(r, r, 4.6, 26), t), x, 2.3, y); put(new Mesh(new CylinderGeometry(r - .5, r - .5, .3, 26), mat(low, { color: 0xc9b6bd })), x, 4.75, y); put(new Mesh(new CylinderGeometry(r * .34, r * .34, .4, 16), mat(low, { color: 0x6f9a52 })), x, 4.95, y); }
    if (lau()) await nap();
    // Nhà xưởng và nhà mái trắng phía tây, ngoài ranh khu
    E.xuong.forEach(() => { [[309, 478, 66, 30, 13], [303, 497, 66, 24, 12], [318, 528, 66, 34, 16], [303, 538, 66, 24, 10]].forEach(([x, y, a, L, W]) => B(x, y, a * RAD, L, W, 0, 3.4, '#b9bec4', '#5f6fa0')); }); { const [x, y, L, W, a] = E.sanh; B(x, y, a * RAD, L - 3, W - 3, 0, 3.6, '#dfe3e4'); B(x, y, a * RAD, L, W, 3.6, 4.4, '#f6f6f2', '#ffffff'); }
    if (lau()) await nap();
    // Nhà trong làng chưa có số liệu từng căn: rải minh họa
    { const H = []; E.lang.forEach(P => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = (x1 - x0) * (y1 - y0) / (low ? 90 : 40); for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (trong(P, x, y)) H.push([x, y, rnd() < .6 ? .25 : 1.8]); } });
      const I = new InstancedMesh(new BoxGeometry(1, 1, 1).translate(0, .5, 0), new MeshLambertMaterial(), H.length); H.forEach((v, i) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, v[2] + rnd() * .3, 0); o3.scale.set(2.6 + rnd() * 2.2, 2 + rnd() * 2.6, 2 + rnd() * 1.4); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); I.setColorAt(i, cT.set(['#c6bda9', '#b5ab98', '#a5695a', '#cfc6b6', '#98a0a4', '#b08a74', '#8b5d50'][rnd() * 7 | 0])); }); I.castShadow = I.receiveShadow = true; S.add(I); }
    const e = new Mesh(V.build(), mat(low, { vertexColors: true, roughness: .8 })); e.castShadow = e.receiveShadow = true; S.add(e);
  },
  // Vùng quanh khu: Ocean Park 2 ở phía nam, Ecopark ở phía tây, sông Bắc Hưng Hải, sông Hồng
  xq: {
    tam: [600, 480], vanh: [560, 640], mep: () => false, tranh: (x, y) => nam2(x, y),
    // Sông, Quốc lộ 5, Tỉnh lộ 385, đường sắt: tim đường theo OpenStreetMap; ngoài vùng có số liệu thì kéo theo hướng chung
    out: ext => [[14, ext([[-1382, 1126], [-630, 1033], [60, 842], [162, 833], [215, 828]], 2600).slice(0, -1)], [14, [[985, 500], [1060, 430], [1159, 361], [1262, 268]]], [16, [[604.6, 746.5], [631.2, 808.3], [657.6, 869.7]]], [13, [[657.6, 869.7], [700, 980], [755, 1106]]], [7, [[884, -252], [893, -262]]], [14, [[-3200, -3300], [-1229, -2060], [-686, -1830], [424, -980], [766, -455], [990, -279], [1023, -237], [1083, -106], [1273, 291], [1353, 444], [1700, 820], [2211, 1150], [3226, 1596], [4700, 2300]]]],
    river: [[-4634, -3978], [-3502, -2719], [-2873, -1551], [-2156, -1013], [-1574, -474], [-2247, 694], [-2516, 1320], [-2234, 2522], [-1975, 4101], [-1834, 5522]],
    canal: [[-1850, 30], [-1354, 27], [-1236, 46], [-1110, 110], [-987, 167], [-851, 186], [-782, 192], [-649, 171], [-508, 144], [-378, 120], [-254, 80], [-189, 52], [-115, 60], [-93, 128], [-64, 174], [73, 155], [146, 170], [282, 173], [351, 176], [420, 190], [491, 206], [559, 217], [624, 215], [681, 181], [746, 155], [813, 180], [871, 225], [921, 274], [971, 319], [1026, 369], [1073, 420], [1110, 479], [1204, 580], [1305, 676], [1388, 792], [1419, 928], [1455, 1057], [1522, 1173], [1595, 1284], [1750, 1550], [2166, 2222], [3066, 3722]],
    lanes: [[[-709, 765], [-630, 1033], [-497, 1375], [-234, 2222], [-134, 3922]], [[-1194, -96], [-1034, 622], [-834, 1082]], [[1106, 1064], [1366, 1022], [1640, 830]], [[655, -544], [702, -458], [851, -287], [952, -222], [1046, -177], [1619, -129], [2400, -140]]],
    lang: [[-60, 320, 110], [30, 30, 105], [-150, 440, 120], [140, 20, 110], [300, -60, 120], [440, 10, 110], [420, -180, 120], [520, -330, 80], [610, -370, 70], [1070, 60, 75], [1110, 260, 100], [1195, 400, 80], [1240, 700, 75], [1000, -420, 90], [-40, 960, 120], [-180, 1080, 125], [1246, 1432, 105], [1196, 1082, 90]],
    thua: nam2,
    ecoCum: [[-250, -170, 6], [-120, -250, 5], [40, -190, 6], [170, -80, 6], [250, 60, 5], [120, 110, 5], [-40, 20, 5], [-190, 60, 5], [60, 230, 5], [200, 240, 4], [-120, 210, 4]],
    den: [60, 1100, 780, 620], quang: [[ECO[0] - 200, ECO[1], 1150, 160], [-1834, -1878, 3000, 460]],
    cum: O2.THAP,
    ve({ g, k, X, Y, P, ln, det }) {
      { const R = [[-3200, -3250], [-1229, -2032], [-686, -1792], [424, -942], [715, -432], [864, -272], [1030, -177], [1638, -121], [2840, -487], [3904, -476], [4673, -101]]; ln(R, 7, '#9a9482'); ln(R, 2, '#5d5851'); }
      const to = (p, c) => { P(p, 1); g.fillStyle = c; g.fill(); }; to([[80, 822], [330, 772], [600, 752], [760, 700], [900, 610], [950, 690], [985, 694], [1028, 792], [1064, 942], [1106, 1064], [1138, 1194], [1226, 1286], [1056, 1382], [946, 1420], [411, 1412], [328, 1322], [184, 1012]], '#8f9484'); O2.NUOC.forEach(p => to(p, '#4f97a5')); [...O2.CT, VC.SAN.map(p => [p[0] + V2[0], p[1] + V2[1]])].forEach(p => to(p.filter(q => q.length), '#d8d2c4'));
      if (det) O2.DAY.forEach(([x, y, L, W, a]) => { g.save(); g.translate(X(x), Y(y)); g.rotate(a * RAD); g.fillStyle = '#c9c2b2'; g.fillRect(-(L / 2 + 1.2) * k, -(W / 2 + 1.2) * k, (L + 2.4) * k, (W + 2.4) * k); g.restore(); });
    },
    veDem({ g, k, X, Y, rnd, pick }) { O2.DAY.forEach(([x, y, L, W, d]) => { const a = d * RAD, c = Math.cos(a), s = Math.sin(a); for (let u = -L / 2; u < L / 2; u += 5) for (const v of [-6, 6]) { if (rnd() < .45) continue; g.globalAlpha = .4 + rnd() * .5; g.fillStyle = pick(['#ffca7a', '#ffb65c', '#ffe2b0']); g.fillRect(X(x + u * c - v * s), Y(y + u * s + v * c), Math.max(1, 1.5 * k), Math.max(1, 1.5 * k)); } }); g.globalAlpha = 1; },
    them({ S, night, low, rnd, o3, cT }) {
      // Nhà thấp tầng và công trình lớn của Ocean Park 2, đặt theo bản đồ Ocean Park 2
      const D = [...O2.DAY.map(d => [...d, 0]), ...O2.CT.map(p => { const [a, b, c, d, n] = p; return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(d[0] - a[0], d[1] - a[1]), Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD, n]; })], g = new BoxGeometry(1, 1, 1).translate(0, .5, 0), n = g.attributes.normal, C = []; for (let i = 0; i < n.count; i++) C.push(...(n.getY(i) > .5 ? [.42, .44, .47] : [.95, .92, .86])); g.setAttribute('color', new Float32BufferAttribute(C, 3));
      const m = new MeshLambertMaterial({ vertexColors: true, emissive: 0xffa860, emissiveIntensity: 0 }); night.push([m, 'emissiveIntensity', 0, .03]); const I = new InstancedMesh(g, m, D.length); D.forEach(([x, y, L, W, a, t], i) => { o3.position.set(x - OX, -.6, y - OY); o3.rotation.set(0, -a * RAD, 0); o3.scale.set(L, t ? t * 1.6 : 5.6 + rnd() * .8, W); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); I.setColorAt(i, cT.set(['#ffffff', '#fbf3e6', '#f4eadc', '#eef0f0'][rnd() * 4 | 0])); }); I.castShadow = !low; S.add(I);
    }
  },
  TYPES: { a: 'mọi loại', 0: 'Studio', 1: '1PN+', 2: '2PN và 2PN+', 3: '3PN trở lên', lk: 'liền kề', sh: 'shophouse', bt: 'biệt thự' },
  HANG: [['a', 'Mọi loại'], ['0', 'Studio'], ['1', '1PN+'], ['2', '2PN, 2PN+'], ['3', '3PN trở lên']],
  HANGTT: [['lk', 'Liền kề'], ['sh', 'Shophouse'], ['bt', 'Biệt thự']],
  gia: 'giá tham khảo', dv: 'nơi', khu2: true,
  chung: () => 'cả dự án',
  ten: (n, hep) => n.replace(/^The /, '').replace('Masteri ', ''),
  bong: [560, 560], gh: [430, 640], toaEco: 'ME-V1',
  nha: (hep, tl) => hep ? [1480, [600, 440], [.12, .66, .74]] : [tl > 1.6 ? 860 : 930, [590, 480], [-.12, .52, .84]],
  tam: { am: [[590, 470], [600, 470]], nk: [[560, 500], [540, 520]] },
  goc: { song: [[612, 760, 105], [610, 520, 4]], dao: [[300, 560, 120], [300, 340, 2]], masteri: [[235, 640, 110], [410, 570, 24]], venice: [[610, 800, 78], [730, 655, 4]], fullton: [[905, 70, 130], [800, -80, 4]] },
  land: ['paradise-bay', 'the-venice', 'ho-dao-ngoc', 'vinschool', 'k-town'],
  nkz: {},
  marks: E => [['Ecopark, cách khoảng 4 km', E[0], E[1], 74, 2], ['Paradise Bay', 612, 512, 14, 1], ['Hồ Đảo Ngọc', 262, 352, 3], ['The Venice', 735, 655, 9, 1], ['Cầu đi bộ Đông Tây', 682, 716, 17], ['Vincom Mega Mall', 574, 789, 13, 1], ['Tòa văn phòng, đang xây', 555, 720, 11], ['Vinschool', 778, 394, 10], ['Ocean Park 2', 800, 900, 30, 1], ['Vành đai 3.5', 860, 618, 3, 1], ['Đại lộ Bốn Mùa', 515, 548, 3, 1], ['Đại lộ Hừng Đông', 520, 344, 3], ['Sông Bắc Hưng Hải', 480, 212, 3, 1], ['The CityOn, các giai đoạn sau', 830, 500, 3], ['Cầu Hừng Đông', 731, 152, 6], ['Quốc lộ 5', 1000, -265, 3, 1], ['Đường sắt Hà Nội – Hải Phòng', 905, -249, 3]],
  matnha: (t, low) => matnha(low),
  async khoinha(t, D, low) { const E = D.env, z = t.z, [f, r] = await dung(z, E.kn[z] || [], low, E.nt[z]), [h, v] = ranh(E.ranh[z]); return [f, r, 7.5, [], h, v]; }
};
