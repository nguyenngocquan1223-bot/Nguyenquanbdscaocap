// Phần riêng của bản đồ Ocean Park 2. Tọa độ theo tổng mặt bằng, 1 đơn vị khoảng 2,95 m, bắc ở trên.
import { Mesh, MeshLambertMaterial, MeshBasicMaterial, CylinderGeometry, ConeGeometry, BoxGeometry, TorusGeometry, TubeGeometry, IcosahedronGeometry, SphereGeometry, PlaneGeometry, CatmullRomCurve3, Vector3, InstancedMesh, DoubleSide, Float32BufferAttribute } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { matnha, dung, ranh } from './nha.js';

const [OX, OY] = [600, 700], ECO = [-940, 50]; // Ecopark ở phía tây bắc, cách 4–5,5 km
const rx = (x, y, a, L, W) => { const c = Math.cos(a), s = Math.sin(a); return [[-L / 2, W / 2], [L / 2, W / 2], [L / 2, -W / 2], [-L / 2, -W / 2]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]); };
const AV = -23 * Math.PI / 180; // hướng các dãy nhà
// Nới một đa giác ra quanh tâm
const noi = (P, d) => { const c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * (1 + d / l), c[1] + (p[1] - c[1]) * (1 + d / l)]; }); };
// Đại lộ Kinh Đô chia hai đoạn, chừa quảng trường ở giữa
const kdd = E => { const [a, b] = E.kd, l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l * 25, (b[1] - a[1]) / l * 25], c = E.cot; return [[a, [c[0] - u[0], c[1] - u[1]]], [[c[0] + u[0], c[1] + u[1]], b]]; };

export const CF = {
  O: [OX, OY], R: [20, 225, 1150, 870], eco: ECO,
  // Màu theo phối cảnh từng dự án: tường, trụ, kính, lan can, màu nhấn
  STYLE: {
    sb: ['#ece6da', '#48544c', '#4b5a5f', '#f4efe4', '#3f5347'], gc: ['#b9b0a7', '#4f4845', '#3c4a55', '#d9d1c7', '#8a5f45'], tr: ['#c0ae9f', '#5f4a40', '#3f4b55', '#dfd3c6', '#7a5a48'],
    oc: ['#dcd3c6', '#5d4c42', '#44525c', '#f0e9dd', '#6b5244'], pl: ['#b3967a', '#4b433d', '#3b4850', '#d2bda5', '#b5793f'],
    'san-ho': ['', '', '', '#fff', '#3f8f9b'], 'ngoc-trai': ['', '', '', '#fff', '#2f6f9f'], 'kinh-do': ['', '', '', '#fff', '#c39a3c'], 'sao-bien': ['', '', '', '#fff', '#d98a4a'], 'co-xanh': ['', '', '', '#fff', '#6b9a4b'], 'hai-au': ['', '', '', '#fff', '#7c6bb0'], 'dao-dua': ['', '', '', '#fff', '#3f9a72'], 'cha-la': ['', '', '', '#fff', '#a8553f'], kt: ['', '', '', '#fff', '#c2387a']
  },
  FIN: { sb: 2, gc: 2, tr: 2, oc: 2, pl: 1 },
  SITE: [[14, 500], [140, 476], [330, 440], [505, 415], [528, 362], [620, 322], [735, 268], [822, 238], [846, 262], [880, 352], [918, 372], [962, 470], [998, 620], [1040, 742], [1072, 872], [1160, 964], [1108, 1012], [990, 1060], [880, 1098], [600, 1092], [345, 1090], [262, 1000], [118, 690], [36, 540]],
  cl: [['SB-L1', 'SB-Z1', 'SB-Z2', 'SB-L2'], ['GC-L1', 'GC-Z1', 'GC-L2'], ['GC-Z2', 'GC-L3', 'GC-Z3', 'GC-L4'], ['OC-1', 'OC-2', 'OC-3', 'OC-4'], ['TR-N1', 'TR-N2', 'TR-N3'], ['TR-C1', 'TR-C2', 'TR-C3'], ['TR-S1', 'TR-S2', 'TR-S3'], ['PL-P1', 'PL-P2', 'PL-P3', 'PL-P5']],
  thuyen: [[755, 520], [748, 545], [768, 580], [781, 612], [852, 560], [842, 528], [860, 610], [826, 778], [888, 792], [1002, 800], [985, 745], [900, 884], [955, 862], [636, 334], [744, 296]],

  nen({ g, k, X, Y, path, fill, spline, rect, E, D, rnd }) {
    const duong = (P, w, c) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.stroke(); };
    // Nền công viên Royal Wave: cát và lối dạo
    fill(E.rw, '#e6dcc2'); path(g, E.rw, 1); g.strokeStyle = '#cfc4a8'; g.lineWidth = 2 * k; g.stroke();
    // Khu dân cư hiện hữu, đất chưa xây: để cỏ
    (E.lang || []).forEach(p => fill(p, '#8a9168'));
    // Sân quanh Vincom, trường học, bệnh viện
    E.bl.forEach(([, t,, P]) => { fill(noi(P, t === 'med' ? 19 : t === 'mall' ? 7 : 6), '#cfc9bb'); if (t === 'med') { fill(noi(P, 15), '#86a866'); fill(noi(P, 7), '#d9d3c5'); } if (t === 'school') fill(noi(P, -8), '#9dba74'); });
    // Từng phân khu: đường nội khu, vỉa hè, vườn
    Object.entries(E.ranh).forEach(([z, P]) => { fill(P, { ven: '#d9cdb6', kt: '#b9b2a6', lhk: '#b7a795' }[z] || '#8dac69'); path(g, P, 1); g.strokeStyle = '#d3ccbc'; g.lineWidth = 2 * k; g.stroke(); });
    E.dnt.forEach(p => { duong(spline(p, false), 6.4, '#d3ccbc'); duong(spline(p, false), 3.4, '#83878a'); });
    for (const [z, L] of Object.entries(E.kn)) { const t = z === 'kt' || z === 'ven' || z === 'lhk';
      if (!t) { L.forEach(r => fill(rect(r[0], r[1], r[4] * Math.PI / 180, r[2] + 9, r[3] + 8.4), '#83878a')); L.forEach(r => fill(rect(r[0], r[1], r[4] * Math.PI / 180, r[2] + 2.6, r[3] + 2.4), '#cdc7b9')); }
      L.forEach(r => fill(rect(r[0], r[1], r[4] * Math.PI / 180, r[2] + .8, r[3] + .6), t ? '#c8bfae' : '#86a065')); }
    E.nt.forEach(([x, y, a]) => fill(rect(x, y, a * Math.PI / 180, 6.6, 6.6), '#86a86a'));
    // Công viên trong các phân khu: thảm cỏ, lối dạo, sân tròn
    E.cv.forEach(p => { fill(p, '#7fa65a'); path(g, p, 1); g.strokeStyle = '#e6dfcf'; g.lineWidth = 1.5 * k; g.stroke(); const m = (i, j, t) => [p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t], c = [(p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2]; for (const [a, b] of [[m(0, 1, .25), m(3, 2, .7)], [m(0, 1, .75), m(3, 2, .3)], [m(0, 3, .5), m(1, 2, .5)]]) { g.beginPath(); g.moveTo(X(a[0]), Y(a[1])); g.quadraticCurveTo(X(c[0]) + 4 * k, Y(c[1]) - 3 * k, X(b[0]), Y(b[1])); g.strokeStyle = '#ece5d4'; g.lineWidth = 1.3 * k; g.stroke(); } });
    // Empire Park: ba thảm cỏ nối nhau, lối dạo uốn
    E.ep.forEach(p => { fill(p, '#84ad5c'); path(g, p, 1); g.strokeStyle = '#ece5d4'; g.lineWidth = 2.4 * k; g.stroke(); });
    path(g, spline(E.epl, false, 8)); g.strokeStyle = '#ece5d4'; g.lineWidth = 2.6 * k; g.stroke();
    // Quảng trường Empire Square theo phối cảnh: sân tròn giữa, bồn hoa xoắn và thảm cỏ hai bên
    fill(E.qt, '#e6dac4'); path(g, E.qt, 1); g.strokeStyle = '#cdbf9f'; g.lineWidth = 1.2 * k; g.stroke();
    { const el = (x, y, a, b, c, t = 0) => { g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fillStyle = c; g.fill(); }; g.save(); g.translate(X(E.cot[0]), Y(E.cot[1])); g.rotate(AV); g.scale(k, k);
      for (const s of [-1, 1]) { for (const v of [-12, 12]) { el(s * 24, v, 9.4, 9.4, '#7fa658'); el(s * 24, v, 6.8, 6.8, '#efe5d2'); el(s * 24, v, 5.2, 5.2, '#86ad5e'); el(s * 24, v, 2.2, 2.2, '#dc8fb0'); } el(s * 13, 19, 5, 2.6, '#7fa658', s * .5); el(s * 13, -19, 5, 2.6, '#7fa658', -s * .5); el(s * 32.4, 0, 1.9, 5, '#dc8fb0'); }
      el(0, 0, 17, 17, '#f0e6d4'); g.lineWidth = .8; g.strokeStyle = '#d2a9a4'; for (const r of [16.2, 12.4]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } for (let i = 0; i < 24; i++) { g.save(); g.rotate(i / 24 * 6.283); g.fillStyle = i % 2 ? '#e2c9b4' : '#e8a9b8'; g.beginPath(); g.ellipse(0, -14.3, 1, 1.7, 0, 0, 7); g.fill(); g.restore(); }
      el(0, 0, 9.6, 9.6, '#d8c8aa'); el(0, 0, 8.4, 8.4, '#7cc4d2'); el(0, 0, 6, 6, '#efe7d6'); el(0, 0, 4.2, 4.2, '#d2b98a'); g.restore(); }
    // Hành lang điện cao thế
    duong(E.hl, 15, '#929a6d');
  },
  nen2({ g, k, X, Y, path, E, spline }) {
    const duong = (P, w, c, dash) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.lineCap = 'butt'; if (dash) g.setLineDash(dash.map(v => v * k)); g.stroke(); g.setLineDash([]); g.lineCap = 'round'; };
    // Đại lộ San Hô có dải công viên giữa; đại lộ Kinh Đô Ánh Sáng lát đá, cỏ giữa
    const sh = spline(E.sanho, false); duong(sh, 5.6, '#7ba457'); duong(sh, 1.3, '#e9e1cf'); 
    kdd(E).forEach(D => { duong(D, 12, '#ddd2bd'); duong(D, 5, '#86ad5e'); duong(D, 1.2, '#f0e9da'); [-4.3, 4.3].forEach(o => { const [a, b] = D, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * o, (b[0] - a[0]) / l * o]; duong([[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]]], .5, '#b59a6a', [2.4, 1.6]); }); });
    // Vòng xuyến Vành đai 3.5
    { const [x, y] = E.vx; for (const [r, c] of [[13.4, '#d3ccbc'], [11.8, '#62676b'], [7, '#d3ccbc'], [6.2, '#7ba457'], [2.8, '#d9a441']]) { g.beginPath(); g.arc(X(x), Y(y), r * k, 0, 7); g.fillStyle = c; g.fill(); } }
    // Quảng trường K-Town và hoa đá ở The Venice
    const hoa = (x, y, r, n, c1, c2, c3) => { g.save(); g.translate(X(x), Y(y)); g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.fillStyle = c1; g.fill(); for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * 6.283); g.beginPath(); g.ellipse(0, -r * .55 * k, r * .2 * k, r * .42 * k, 0, 0, 7); g.fillStyle = i % 2 ? c2 : c3; g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, r * .3 * k, 0, 7); g.fillStyle = '#9fd6de'; g.fill(); g.restore(); };
    hoa(...E.ktq, 13, 10, '#f1e6d6', '#e39a5c', '#c9d7da'); hoa(...E.hoa, 11, 12, '#efe6d2', '#b9a27e', '#d7c6a4');
    // Bãi cỏ sự kiện phía nam Empire Park: cắt sọc
    { const q = E.nk.find(v => v[0] === 'nhan'); if (q) { g.save(); g.translate(X(q[1]), Y(q[2])); g.rotate(q[5] * Math.PI / 180); const w = q[3] * k, h = q[4] * k; for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#8fbb62' : '#79a54f'; g.fillRect(-w / 2 + w * i / 10, -h / 2, w / 10 + 1, h); } g.restore(); } }
  },
  // Đêm: đèn hắt dọc ngõ nhà và các công viên
  dem({ n, nk, RX, RY, E }) {
    n.shadowBlur = 0; const p = (P, c) => { n.beginPath(); P.forEach((v, i) => n[i ? 'lineTo' : 'moveTo']((v[0] - RX) * nk, (v[1] - RY) * nk)); n.closePath(); n.fillStyle = c; n.fill(); };
    Object.entries(E.ranh).forEach(([z, P]) => p(P, z === 'kt' || z === 'ven' || z === 'lhk' ? '#9a5f26' : '#1f2410')); for (const [z, L] of Object.entries(E.kn)) { if (!['kt', 'ven', 'lhk'].includes(z)) L.forEach(r => p(rx(r[0], r[1], r[4] * Math.PI / 180, r[2] + 7, r[3] + 7), '#74461b')); } for (const L of Object.values(E.kn)) L.forEach(r => p(rx(r[0], r[1], r[4] * Math.PI / 180, r[2], r[3]), '#1c1108'));
    E.cv.forEach(P => p(P, '#3c2c12')); E.ep.forEach(P => p(P, '#2e2610')); p(E.qt, '#8a5a24'); n.lineWidth = 12 * nk; n.strokeStyle = '#8f5c26'; n.beginPath(); E.kd.forEach((v, i) => n[i ? 'lineTo' : 'moveTo']((v[0] - RX) * nk, (v[1] - RY) * nk)); n.stroke();
  },
  chiem({ op, o, rect, E }) {
    Object.values(E.ranh).forEach(p => { op(p, 1); o.fill(); }); E.nt.forEach(([x, y, a]) => { op(rect(x, y, a * Math.PI / 180, 7, 7), 1); o.fill(); });
    E.dnt.forEach(p => { op(p); o.lineWidth = 6; o.stroke(); }); op(E.qt, 1); o.fill(); op(E.kd); o.lineWidth = 12; o.stroke(); o.beginPath(); o.arc(E.vx[0] - CF.R[0], E.vx[1] - CF.R[1], 14, 0, 7); o.fill();
  },
  cay({ add, scat, inP, rnd, low, tp, pp, free, along, E }) {
    const q = low ? .55 : 1, tha = (P, den, loai = tp, s0 = .7) => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = (x1 - x0) * (y1 - y0) * den * q; for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inP(P, x, y)) loai.push([x, y, s0 + rnd() * .55]); } };
    E.cv.forEach(p => tha(p, .035)); E.ep.forEach(p => { tha(p, .012); along([...p, p[0]], -2.4, low ? 9 : 5, (x, y) => tp.push([x, y, .85 + rnd() * .4])); });
    E.bl.forEach(([, t,, P]) => { if (t === 'mall') return; const q = noi(P, t === 'med' ? 11 : 3); along([...q, q[0]], 0, low ? 10 : 6, (x, y) => tp.push([x, y, .8 + rnd() * .4])); });
    E.xanh.forEach(([p, d]) => scat(p, d)); E.lots.forEach(p => { const cx = p.reduce((a, v) => a + v[0], 0) / p.length, cy = p.reduce((a, v) => a + v[1], 0) / p.length, r = p.map(v => { const l = Math.hypot(v[0] - cx, v[1] - cy), t = Math.max(.2, 1 - 3.4 / l); return [cx + (v[0] - cx) * t, cy + (v[1] - cy) * t]; }); along([...r, r[0]], 0, low ? 11 : 6, (x, y) => rnd() < .8 && tp.push([x, y, .8 + rnd() * .45])); }); (E.lang || []).forEach(p => scat(p, .03));
    // Cọ quanh công viên Royal Wave và hai bên đại lộ
    scat(E.rw, .004); { const P = [...E.rw, E.rw[0]]; along(P, 3, low ? 9 : 5.5, (x, y) => free(x, y) && pp.push([x, y, 1 + rnd() * .5])); along(P, -3, low ? 9 : 5.5, (x, y) => free(x, y) && pp.push([x, y, 1 + rnd() * .5])); }
    along(E.sanho, 0, low ? 11 : 6, (x, y) => pp.push([x + rnd() * 2 - 1, y, 1 + rnd() * .35])); kdd(E).forEach(D => { along(D, 0, low ? 12 : 7, (x, y) => pp.push([x, y, 1.05 + rnd() * .25])); for (const o of [-5.4, 5.4]) along(D, o, low ? 12 : 7, (x, y) => tp.push([x, y, .62 + rnd() * .2])); });
    E.dnt.forEach(p => [-2.6, 2.6].forEach(o => along(p, o, low ? 9 : 5, (x, y) => pp.push([x, y, .7 + rnd() * .3]))));
  },
  rieng({ S, mat, low, night, Geo, col, box, rect, tex, mkc, rnd, E, along, inst, spline, vm, o3, cT, tree }) {
    const put = (e, x, y, z, ry = 0) => { e.position.set(x - OX, y, z - OY); e.rotation.y = ry; e.castShadow = true; e.receiveShadow = true; S.add(e); return e; }, V = new Geo(), L4 = P => P.map(p => [p[0] - OX, p[1] - OY]), B = (x, y, a, L, W, h0, h1, c, t) => box(V, V, x - OX, y - OY, a, L, W, h0, h1, col(c), col(t || c));
    /* The Venice bên kia Vành đai 3.5 và phố shop Little Hong Kong */
    for (const q of ['ven', 'lhk']) { const fx = matnha(low), [f, r] = dung(q, E.kn[q], low), m = mat(low, { map: fx.map, roughnessMap: fx.rough, roughness: 1, metalness: .05, vertexColors: true, emissive: 0xffffff, emissiveMap: fx.lit, emissiveIntensity: 0 }); night.push([m, 'emissiveIntensity', 0, .95]); for (const [g, k] of [[f, m], [r, mat(low, { vertexColors: true, roughness: .85 })]]) { const e = new Mesh(g, k); e.castShadow = e.receiveShadow = true; S.add(e); } }
    // Cây trên vỉa hè trong từng ngõ
    { const T = []; for (const [z, L] of Object.entries(E.kn)) { const st = low ? 13 : z === 'kt' || z === 'ven' ? 6.4 : 4.9; L.forEach(r => { const a = r[4] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); [[r[5], 1], [r[6], -1]].forEach(([q, sg]) => { if (!q) return; const v = sg * (r[3] / 2 + .55); for (let u = -r[2] / 2 + 1.2 + rnd() * 2; u < r[2] / 2 - .6; u += st * (.8 + rnd() * .4)) T.push([r[0] + u * c - v * s, r[1] + u * s + v * c, .55 + rnd() * .35, z === 'kt' && rnd() < .7]); }); }); }
      // Hàng cây hoa viền quảng trường Empire Square
      E.qt.forEach((p, i) => { const q = E.qt[(i + 1) % 4], c = E.cot, l = Math.hypot(q[0] - p[0], q[1] - p[1]); for (const k of [.93, .84]) for (let u = 2; u < l; u += low ? 9 : 5) { const x = p[0] + (q[0] - p[0]) * u / l, y = p[1] + (q[1] - p[1]) * u / l; if (Math.abs(u - l / 2) > 5) T.push([c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k, .7 + rnd() * .3, i % 2 === 0 && k < .9]); } });
      const ge = new IcosahedronGeometry(1.15, 0), p = ge.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 1.15) / 2.3, a = .13 + t * .24, b = .24 + t * .27, d = .1 + t * .1; C.push(a, b, d); } ge.setAttribute('color', new Float32BufferAttribute(C, 3));
      inst(ge, vm, T, (v, i, I) => { o3.position.set(v[0] - OX, v[2] * 1.9, v[1] - OY); o3.rotation.set(0, rnd() * 6.28, 0); o3.scale.set(v[2], v[2] * 1.25, v[2]); v[3] ? I.setColorAt(i, cT.setRGB(3.2 + rnd() * .7, 1.35 + rnd() * .35, 3.9 + rnd() * .9)) : I.setColorAt(i, cT.setHSL(.19 + rnd() * .11, .2 + rnd() * .25, .66 + rnd() * .3)); }); }
    // Ô tô đỗ dọc ngõ, chỉ dựng trên máy tính
    if (!low) { const T = []; for (const [z, L] of Object.entries(E.kn)) if (z !== 'lhk' && z !== 'ven') L.forEach(r => { const a = r[4] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); [[r[5], 1], [r[6], -1]].forEach(([q, sg]) => { if (!q) return; const v = sg * (r[3] / 2 + 1.75); for (let u = -r[2] / 2 + 2; u < r[2] / 2 - 2; u += 2.1) if (rnd() < .13) T.push([r[0] + u * c - v * s, r[1] + u * s + v * c, a]); }); });
      inst(mergeGeometries([new BoxGeometry(1.55, .42, .72).translate(0, .36, 0), new BoxGeometry(.85, .32, .64).translate(-.08, .72, 0)]), mat(low, { roughness: .4 }), T, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[2], 0); o3.scale.setScalar(1); I.setColorAt(i, cT.set(['#f4f4f2', '#2b2f33', '#a8adb0', '#b23a32', '#2f5f93', '#e8e6df'][rnd() * 6 | 0])); }); }
    /* Royal Wave Park: núi đá có hàng cột, thác nước, nhà hàng mái lá, cầu sắc màu, máng trượt */
    const da = mat(low, { color: 0xb08f66, roughness: .95, flatShading: true }), cot = mat(low, { color: 0xe0ad62, roughness: .7, emissive: 0xff8a2a, emissiveIntensity: 0 }); night.push([cot, 'emissiveIntensity', 0, .5]);
    { const [x, y] = E.nui, hon = (px, py, r, h) => { const e = new Mesh(new IcosahedronGeometry(r, low ? 0 : 1), da); put(e, px, h, py, rnd() * 6); e.scale.set(1, .75 + rnd() * .6, .8 + rnd() * .4); };
      for (let i = 0; i < (low ? 26 : 54); i++) { const t = rnd() * 6.283, d = Math.sqrt(rnd()); hon(x + Math.cos(t) * d * 11.5, y + Math.sin(t) * d * 11, 1.9 + (1 - d) * 3 + rnd() * 1.5, (1 - d) * 3.6); }
      E.suon.forEach(([p, q]) => { const n = low ? 4 : 7; for (let i = 0; i < n; i++) { const t = i / (n - 1); hon(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, 2.1 - t * 1.1 + rnd() * .5, .5 - t * .3); } });
      // Hai vòng cột đá trên đỉnh, xà ngang nối đầu cột
      const vong = (cx, cy, r, n, h, y0) => { for (let i = 0; i < n; i++) { const t = i / n * 6.283 + .5; put(new Mesh(new CylinderGeometry(.48, .62, h, 7), cot), cx + Math.cos(t) * r, y0 + h / 2, cy + Math.sin(t) * r); } const e = new Mesh(new TorusGeometry(r, .55, 4, n).rotateX(Math.PI / 2), cot); put(e, cx, y0 + h, cy, -.5); };
      vong(x + 2.2, y + 1.5, 2.9, 5, 8.2, 5.2); vong(x - 4.6, y + 3, 2.2, 4, 5.2, 4.4); put(new Mesh(new CylinderGeometry(3.4, 3.8, 1, 12), cot), x + 2.2, 5.1, y + 1.5); for (const [a, b] of [[-3, -6], [5, -5.4]]) { put(new Mesh(new CylinderGeometry(.5, .65, 4.6, 7), cot), x + a, 5.4, y + b); put(new Mesh(new CylinderGeometry(1.5, 1.1, .6, 9), cot), x + a, 7.9, y + b); }
      const [wc, wx] = mkc(64, 128); wx.fillStyle = '#bfe9f2'; wx.fillRect(0, 0, 64, 128); for (let i = 0; i < 60; i++) { wx.fillStyle = `rgba(255,255,255,${.25 + rnd() * .5})`; wx.fillRect(rnd() * 64, rnd() * 60, 1 + rnd() * 2, 30 + rnd() * 90); } const th = new Mesh(new PlaneGeometry(6.4, 6), mat(low, { map: tex(wc), roughness: .3, side: DoubleSide, emissive: 0x66d0ff, emissiveIntensity: 0 })); night.push([th.material, 'emissiveIntensity', 0, .35]); th.position.set(E.thac[0] - OX, 2.9, E.thac[1] - OY); th.rotation.set(-.25, Math.PI + E.thac[2], 0, 'YXZ'); S.add(th); }
    { const la = mat(low, { color: 0xa9693c, roughness: .95 }), la2 = mat(low, { color: 0xc4955a, roughness: .95 }), tg = mat(low, { color: 0xe9d3a8, emissive: 0xffb04a, emissiveIntensity: 0 }); night.push([tg, 'emissiveIntensity', 0, 1]); E.la.forEach(([x, y, r, vom], i) => { put(new Mesh(new CylinderGeometry(r * .8, r * .8, r * .42, 14), tg), x, r * .21, y); if (vom) { const e = put(new Mesh(new SphereGeometry(r * 1.15, 18, 8, 0, 6.3, 0, 1.571), la2), x, r * .34, y); e.scale.y = .78; } else put(new Mesh(new ConeGeometry(r * 1.15, r * .95, 14), i % 3 === 1 ? la2 : la), x, r * .42 + r * .47, y); }); }
    // Cầu: mặt cầu và các vòm
    const ve = ['#e2493c', '#f08a2c', '#f5cf3a', '#4fae63', '#2f95d3', '#6a5bc0'], cau = (a, b, y0, w, c, n, r0, mau) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), t = Math.atan2(dz, dx), N = 8; for (let i = 0; i < N; i++) { const u = (i + .5) / N, h = y0 * Math.sin(Math.PI * u) + .9; B(a[0] + dx * u, a[1] + dz * u, t, l / N + .25, w, h - .5, h, c, '#efe9dc'); }
      const G = []; for (let i = 0; i < n; i++) { const u = (i + .5) / n, h = y0 * Math.sin(Math.PI * u) + .7, R = r0 * (.62 + .38 * Math.abs(Math.sin(u * Math.PI * 2.5))), g = new TorusGeometry(R, .16, low ? 4 : 6, low ? 10 : 18, Math.PI).rotateY(Math.PI / 2 - t).translate(a[0] + dx * u - OX, h, a[1] + dz * u - OY), m = col(mau[i % mau.length]), C = []; for (let j = 0; j < g.attributes.position.count; j++) C.push(...m); g.setAttribute('color', new Float32BufferAttribute(C, 3)); G.push(g); }
      if (G.length) { const m = mat(low, { vertexColors: true, roughness: .45, emissive: 0xffffff, emissiveIntensity: 0 }); m.emissive.set(0xffa64a); night.push([m, 'emissiveIntensity', 0, .28]); const e = new Mesh(mergeGeometries(G), m); e.castShadow = true; S.add(e); } };
    E.cau.forEach(([a, b], i) => cau(a, b, 2.2, 3.2, '#d8cfbd', i ? 9 : 20, i ? 2.3 : 3.6, i === 1 ? ['#f4efe2', '#e7d7b4'] : i ? ['#f4f6f6', '#9fd6de'] : ve));
    cau(...E.cauDT, 4.2, 4.6, '#c9b79a', 11, 3.4, ['#e06a9c', '#f2b544', '#e9e2d4']); cau(...E.cauS, 4, 3.4, '#d6c7ae', 16, 3, ve);
    E.cauV.forEach(([a, b]) => cau(a, b, 1.5, 2, '#e8dcc4', 0, 0, ve));
    // Cổng vào công viên: hai trụ đá và xà gỗ
    { const [x, y, a] = E.cong, c = Math.cos(a), sn = Math.sin(a); for (const o of [-3.4, 3.4]) { B(x + c * o, y + sn * o, a, 1.5, 1.5, 0, 6, '#c9a26a', '#a67f4c'); B(x + c * o, y + sn * o, a, 2.2, 2.2, 0, 1.2, '#a67f4c'); } B(x, y, a, 9, 1, 5.6, 6.6, '#8a5f38', '#a9763f'); }
    // Máng trượt: thả từ tháp xuống nước
    { const tt = mat(low, { color: 0x9a6b3f, roughness: .9 }); E.truot.forEach(([x, y, tx, ty, h], i) => { const D2 = [tx - x, ty - y], n = [-D2[1] * .2, D2[0] * .2], P = [0, .1, .25, .4, .55, .7, .85, 1].map(t => { const o = Math.sin(t * 6.283 * (i % 2 ? 1 : .5)) * (i % 3 ? 1 : -1); return new Vector3(x + D2[0] * t + n[0] * o - OX, h * (1 - t) ** 1.2 + .6, y + D2[1] * t + n[1] * o - OY); }); const e = new Mesh(new TubeGeometry(new CatmullRomCurve3(P), low ? 12 : 26, .62, 5), mat(low, { color: ['#2f74c9', '#e23b34', '#f2c32f', '#2aa57a', '#e8772e', '#2f9ccf'][i % 6], roughness: .35 })); e.castShadow = true; S.add(e); if (i % 2 === 0) { put(new Mesh(new BoxGeometry(2.4, h, 2.4), tt), x, h / 2, y, .4); put(new Mesh(new ConeGeometry(2.4, 2, 4), mat(low, { color: 0xa9693c })), x, h + 1.4, y, .4 + Math.PI / 4); } }); }
    // Ô nhiều màu trên bãi cát quanh biển tạo sóng
    { const O = []; E.o.forEach(([x, y, r]) => { for (let i = 0; i < (low ? 7 : 16); i++) O.push([x + (rnd() - .5) * r * 2, y + (rnd() - .5) * r * 1.4]); }); inst(new ConeGeometry(1.15, .6, 8).translate(0, 1.5, 0), mat(low, { roughness: .8 }), O, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, rnd() * 6, 0); o3.scale.setScalar(.9 + rnd() * .4); I.setColorAt(i, cT.set(['#e8453c', '#ffc42e', '#2fa8d8', '#ffffff', '#f2792b', '#3fae6a'][i % 6])); }); }
    // Little Hong Kong: chòi mái đỏ và dây đèn lồng căng qua ba con phố
    { const do_ = mat(low, { color: 0xc8352c, roughness: .7, emissive: 0xff3a20, emissiveIntensity: 0 }), P = [], ch = new ConeGeometry(2, 1.3, 8); night.push([do_, 'emissiveIntensity', 0, .75]); const K = E.kn.lhk; for (let i = 0; i + 1 < K.length; i += 2) { const A = K[i], C = K[i + 1], a = (A[4] + C[4]) / 2 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = (A[0] + C[0]) / 2, y = (A[1] + C[1]) / 2, h = Math.hypot(A[0] - C[0], A[1] - C[1]) / 2 - 2.6; for (const u of [-.3, .05, .36]) { const px = x + u * A[2] * c, py = y + u * A[2] * s; put(new Mesh(ch, do_), px, 3.1, py); put(new Mesh(new CylinderGeometry(1.3, 1.4, 2.5, 8), cot), px, 1.25, py); } for (let u = -A[2] / 2 + 3; u < A[2] / 2 - 2; u += 4) for (let v = -h; v <= h; v += 1.3) P.push([x + u * c - v * s, y + u * s + v * c, 4.3 + Math.abs(v) / h * .7]); } inst(new SphereGeometry(.34, 6, 5), do_, P, (v, i, I) => { o3.position.set(v[0] - OX, v[2], v[1] - OY); o3.rotation.set(0, 0, 0); o3.scale.set(1, 1.2, 1); I.setColorAt(i, cT.set('#ffffff')); }); }
    /* Tháp biểu tượng Ánh sáng giữa quảng trường, cao khoảng 50 m */
    { const [x, y] = E.cot, am = mat(low, { color: 0xe9dcc0, roughness: .5, emissive: 0xffb347, emissiveIntensity: 0 }), v = mat(low, { color: 0xd6a33c, roughness: .35, metalness: .5, emissive: 0xffb347, emissiveIntensity: 0 }); night.push([am, 'emissiveIntensity', 0, .55], [v, 'emissiveIntensity', 0, 1]); put(new Mesh(new CylinderGeometry(3.6, 4.4, 1.6, 8), am), x, .8, y); put(new Mesh(new CylinderGeometry(.85, 1.5, 13.4, 8), am), x, 8.2, y); for (const h of [4, 8, 12]) put(new Mesh(new CylinderGeometry(1.75, 1.75, .35, 8), v), x, h, y); put(new Mesh(new CylinderGeometry(1.9, .8, 1.5, 8), v), x, 15.4, y); put(new Mesh(new ConeGeometry(.5, 2.6, 6), v), x, 17.4, y); }
    // K-Town: chòi kính hình cánh hoa giữa quảng trường. The Venice: tháp đồng hồ
    { const [x, y] = E.ktq, kinh = mat(low, { color: 0x8fd3dc, roughness: .15, metalness: .3, emissive: 0x59c7d8, emissiveIntensity: 0 }), g = mat(low, { color: 0xe06a3c, roughness: .6, side: DoubleSide, emissive: 0xff7a3a, emissiveIntensity: 0 }); night.push([kinh, 'emissiveIntensity', 0, .7], [g, 'emissiveIntensity', 0, .5]); put(new Mesh(new CylinderGeometry(3.4, 3.4, 2, 12), kinh), x, 1, y); put(new Mesh(new ConeGeometry(4.4, 1.6, 12, 1, true), g), x, 2.9, y);
      const [a, b] = E.dong, br = mat(low, { color: 0xb4553a, roughness: .8, emissive: 0xff9a4a, emissiveIntensity: 0 }), kem = mat(low, { color: 0xf2e6cf, roughness: .7, emissive: 0xffc06a, emissiveIntensity: 0 }); night.push([br, 'emissiveIntensity', 0, .28], [kem, 'emissiveIntensity', 0, .6]); put(new Mesh(new BoxGeometry(3.6, 17, 3.6), br), a, 8.5, b, .4); put(new Mesh(new BoxGeometry(4.2, 4, 4.2), kem), a, 19, b, .4); put(new Mesh(new BoxGeometry(4.8, .6, 4.8), kem), a, 21.2, b, .4); put(new Mesh(new ConeGeometry(3, 6, 4), mat(low, { color: 0x3f7f72, roughness: .7 })), a, 24.5, b, .4 + Math.PI / 4); }
    // Vincom: dải gờ mặt tiền, sảnh kính ở góc vòng xuyến, giếng trời và thiết bị trên mái
    { const P = E.bl.find(b => b[1] === 'mall')[3], H = 10, c = P.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]); P.forEach((p, i) => { const q = P[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.atan2(q[1] - p[1], q[0] - p[0]); for (const h of [2.3, 4.7]) B((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, t, l + .5, .7, h, h + .28, '#c9b28a'); for (let u = 5; u < l - 3; u += 5) B(p[0] + (q[0] - p[0]) * u / l, p[1] + (q[1] - p[1]) * u / l, t, .5, .6, 0, 7.1, '#e6dccb'); });
      const t = Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]), co = Math.cos(t), si = Math.sin(t), at = (u, v) => [c[0] + u * co - v * si, c[1] + u * si + v * co]; for (const [u, v, L, W] of [[-20, 21, 16, 4], [0, 21, 16, 4], [20, 21, 16, 4], [-20, -21, 16, 4], [20, -21, 16, 4]]) { const q = at(u, v); B(q[0], q[1], t, L, W, H, H + .8, '#9fc9d2', '#bfe3ea'); } for (let i = 0; i < 16; i++) { const q = at(-29 + (i % 8) * 8.2, i < 8 ? -28.5 : 28.5); B(q[0], q[1], t, 3, 2.2, H, H + 1.2, '#c4c8c9', '#d6d9d9'); }
      const kg = mat(low, { color: 0x86bccb, roughness: .12, metalness: .35, emissive: 0xffd28a, emissiveIntensity: 0 }); night.push([kg, 'emissiveIntensity', 0, .8]); put(new Mesh(new CylinderGeometry(7.5, 7.5, 11, 28), kg), P[1][0] - 2, 5.5, P[1][1] + 2); put(new Mesh(new CylinderGeometry(8.2, 8.2, .5, 28), mat(low, { color: 0xf3ede0 })), P[1][0] - 2, 11.2, P[1][1] + 2);
      const [sc, sx] = mkc(512, 96); sx.fillStyle = '#b3202a'; sx.fillRect(0, 0, 512, 96); sx.fillStyle = '#fff'; sx.font = '700 58px "Be Vietnam Pro", Arial, sans-serif'; sx.textAlign = 'center'; sx.textBaseline = 'middle'; sx.fillText('VINCOM MEGA MALL', 256, 51, 480); const bm = new MeshBasicMaterial({ map: tex(sc) }); [[2, 3], [1, 2], [0, 1]].forEach(([i, j]) => { const p = P[i], q = P[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = (mx - c[0]), ny = (my - c[1]), n = Math.hypot(nx, ny), e = new Mesh(new PlaneGeometry(17, 2.5), bm); e.position.set(mx + nx / n * .7 - OX, 5.95, my + ny / n * .7 - OY); e.rotation.y = Math.atan2(nx, ny); S.add(e); }); }
    // Cổng chào đầu đại lộ Kinh Đô
    { const [a, b] = E.kd, t = Math.atan2(b[1] - a[1], b[0] - a[0]); for (const p of [a, b]) { for (const o of [-6.4, 6.4]) B(p[0] - Math.sin(t) * o, p[1] + Math.cos(t) * o, t, 1.6, 1.6, 0, 6.4, '#eadfc8', '#c9a24a'); } }
    // Nhà trong khu dân cư hiện hữu: khối nhỏ, mái nhiều màu
    { const H = []; (E.lang || []).forEach(P => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n = (x1 - x0) * (y1 - y0) / (low ? 90 : 42); for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), q = P; let c = false; for (let a = 0, b = q.length - 1; a < q.length; b = a++) if ((q[a][1] > y) !== (q[b][1] > y) && x < (q[b][0] - q[a][0]) * (y - q[a][1]) / (q[b][1] - q[a][1]) + q[a][0]) c = !c; if (c) H.push([x, y, rnd() < .6 ? .25 : 1.8]); } });
      const I = new InstancedMesh(new BoxGeometry(1, 1, 1).translate(0, .5, 0), new MeshLambertMaterial(), H.length); H.forEach((v, i) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, v[2] + rnd() * .3, 0); o3.scale.set(2.6 + rnd() * 2.2, 2 + rnd() * 2.6, 2 + rnd() * 1.4); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); I.setColorAt(i, cT.set(['#c6bda9', '#b5ab98', '#a5695a', '#cfc6b6', '#98a0a4', '#b08a74', '#8b5d50'][rnd() * 7 | 0])); }); I.castShadow = I.receiveShadow = true; S.add(I); }
    const e = new Mesh(V.build(), mat(low, { vertexColors: true, roughness: .8 })); e.castShadow = e.receiveShadow = true; S.add(e);
  },
  // Vùng quanh khu: Ocean Park 3, Ecopark, sông Bắc Hưng Hải, sông Hồng
  xq: {
    tam: [600, 660], vanh: [640, 470], mep: () => false,
    out: ext => { const V35 = [[-1448, 804], [-696, 711], [18, 520]], E2 = [[832, 269], [900, 218], [975, 145], [1093, 39], [1192, -46], [1260, -527], [1700, -2600]]; return [[16, ext(V35, 2600)], [16, E2], [11, [[534, 420], [505, 350], [452, 222], [330, -72], [300, -160]]], [8, [[1156, 960], [1320, 1010], [1900, 1180], [3600, 1500]]], [7, [[270, 428], [255, 392], [215, 250], [150, 60]]]]; },
    river: [[-4700, -4300], [-3568, -3041], [-2939, -1873], [-2222, -1335], [-1640, -796], [-2313, 372], [-2582, 998], [-2300, 2200], [-2041, 3779], [-1900, 5200]],
    canal: [[-3600, -300], [-1844, -448], [-1448, -503], [-1260, -418], [-1072, -362], [-854, -333], [-577, -378], [-340, -380], [-120, -260], [15, -160], [149, -151], [303, -132], [507, -91], [597, -108], [640, -162], [701, -170], [777, -110], [889, 8], [1014, 152], [1151, 310], [1289, 454], [1420, 760], [1581, 1053], [2100, 1900], [3000, 3400]],
    lanes: [[[-775, 443], [-696, 711], [-563, 1053], [-300, 1900], [-200, 3600]], [[1007, -527], [1185, -345], [1492, -22], [1616, 130], [1789, 289], [1967, 423], [2145, 530], [2489, 681], [4600, 1500]], [[1007, -527], [600, -1100], [-200, -1700], [-1400, -2500]], [[-1260, -418], [-1100, 300], [-900, 760]], [[1040, 742], [1300, 700], [1616, 560], [1967, 423]], [[345, 1090], [420, 1500], [380, 2300], [700, 3600]], [[880, 1098], [1050, 1400], [1600, 1900]]],
    lang: [[-110, 640, 120], [-60, 860, 125], [40, 1010, 120], [-250, 760, 130], [180, 1180, 120], [420, 1230, 120], [700, 1230, 125], [960, 1190, 120], [1180, 1110, 105], [1130, 760, 110], [1160, 560, 110], [1080, 420, 95], [1030, 300, 90], [1300, 880, 120], [-130, 380, 110], [-260, 520, 110], [1290, 640, 100], [1180, 180, 100]],
    thua: (x, y) => x > -300 && x < 1100 && y > -500 && y < 480, // chừa chỗ cho Ocean Park 3
    ecoCum: [[-250, -170, 6], [-120, -250, 5], [40, -190, 6], [170, -80, 6], [250, 60, 5], [120, 110, 5], [-40, 20, 5], [-190, 60, 5], [60, 230, 5], [200, 240, 4], [-120, 210, 4]],
    den: [-260, 900, 90, 380], quang: [[ECO[0] - 200, ECO[1], 1150, 160], [-1900, -2200, 3000, 460]],
    cum: OP3().thap,
    ve({ g, k, X, Y, P, det, rnd, pick }) {
      const q = OP3(); P(q.ranh, 1); g.fillStyle = '#9fa08a'; g.fill(); q.cong.forEach(p => { P(p, 1); g.fillStyle = '#7f9d58'; g.fill(); }); q.nuoc.forEach(p => { P(p, 1); g.fillStyle = '#4f97a5'; g.fill(); });
      if (det) q.day.forEach(([x, y, L, a]) => { g.save(); g.translate(X(x), Y(y)); g.rotate(a); g.fillStyle = '#c9c2b2'; g.fillRect(-(L / 2 + 1.5) * k, -6 * k, (L + 3) * k, 12 * k); g.fillStyle = '#7b9159'; g.fillRect(-L / 2 * k, -4.6 * k, L * k, 9.2 * k); g.restore(); });
    },
    veDem({ g, k, X, Y, rnd, pick }) { OP3().day.forEach(([x, y, L, a]) => { const c = Math.cos(a), s = Math.sin(a); for (let u = -L / 2; u < L / 2; u += 5) for (const v of [-6, 6]) { if (rnd() < .45) continue; g.globalAlpha = .4 + rnd() * .5; g.fillStyle = pick(['#ffca7a', '#ffb65c', '#ffe2b0']); g.fillRect(X(x + u * c - v * s), Y(y + u * s + v * c), Math.max(1, 1.5 * k), Math.max(1, 1.5 * k)); } }); g.globalAlpha = 1; },
    them({ S, night, low, rnd, o3, cT }) {
      // Dãy nhà Ocean Park 3: khối dài thân kem, mái xám
      const D = OP3().day, g = new BoxGeometry(1, 1, 1).translate(0, .5, 0), n = g.attributes.normal, C = []; for (let i = 0; i < n.count; i++) { const t = n.getY(i) > .5 ? [.42, .44, .47] : [.95, .92, .86]; C.push(...t); } g.setAttribute('color', new Float32BufferAttribute(C, 3));
      const m = new MeshLambertMaterial({ vertexColors: true, emissive: 0xffa860, emissiveIntensity: 0 }); night.push([m, 'emissiveIntensity', 0, .03]); const I = new InstancedMesh(g, m, D.length); D.forEach(([x, y, L, a], i) => { o3.position.set(x - OX, -.6, y - OY); o3.rotation.set(0, -a, 0); o3.scale.set(L, 5.6 + rnd() * .8, 7.4); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); I.setColorAt(i, cT.set(['#ffffff', '#fbf3e6', '#f4eadc', '#eef0f0'][rnd() * 4 | 0])); }); I.castShadow = !low; S.add(I);
    }
  },
  TYPES: { a: 'mọi loại', 0: 'Studio', 1: '1PN và 1PN+1', 2: '2PN và 2PN+1', 3: '3PN trở lên', lk: 'liền kề', sh: 'shophouse', bt: 'biệt thự' },
  HANG: [['a', 'Mọi loại'], ['0', 'Studio'], ['1', '1PN, 1PN+1'], ['2', '2PN, 2PN+1'], ['3', '3PN trở lên']],
  HANGTT: [['lk', 'Liền kề'], ['sh', 'Shophouse'], ['bt', 'Biệt thự']],
  gia: 'giá rao', dv: 'nơi', khu2: true,
  chung: () => 'cả dự án',
  chuEco: 'Căn tầng cao ở mặt tây và tây bắc có thể nhìn xa sang Ecopark, cách khoảng 4–5,5 km, đẹp nhất lúc lên đèn. Trước mặt là khu thấp tầng và cao tốc nên tầm nhìn thoáng, đổi lại mặt tây hứng nắng chiều.',
  ten: (n, hep) => n.replace('LUMIÈRE ', '').replace(/^The /, '').replace('Masteri ', '').replace(' Square', hep ? '' : ' Square'),
  bong: [640, 500], gh: [590, 460], toaEco: 'TR-N3',
  nha: (hep, tl) => hep ? [1500, [560, 640], [.16, .62, .76]] : [tl > 1.6 ? 930 : 990, [610, 650], [-.16, .47, .86]],
  tam: { am: [[590, 640], [620, 650]], nk: [[600, 640], [600, 640]] },
  goc: { song: [[905, 800, 112], [806, 566, 6]], ngoc: [[1040, 965, 105], [890, 790, 2]], empire: [[552, 905, 92], [430, 690, 6]], kinhdo: [[662, 842, 30], [556, 600, 6]], venice: [[520, 560, 88], [660, 345, 4]] },
  land: ['royal-wave', 'vincom', 'ho-ngoc-trai', 'the-venice', 'k-town'],
  nkz: { ep: 'tr' },
  marks: E => [['Ecopark, cách 4–5,5 km', E[0], E[1], 74, 2], ['Royal Wave Park', 821, 600, 22, 1], ['Hồ Ngọc Trai', 800, 850, 3, 1], ['Empire Park', 441, 690, 3, 1], ['Silk Park', 166, 655, 3], ['The Venice', 690, 320, 9, 1], ['Vincom Mega Mall', 506, 478, 12, 1], ['Vinschool', 200, 545, 9], ['Vinmec', 1055, 954, 14], ['Đại lộ Kinh Đô Ánh Sáng', 560, 612, 3, 1], ['Vành đai 3.5', 268, 470, 3, 2], ['Cao tốc Hà Nội – Hải Phòng', 150, 676, 3, 2], ['Đại lộ San Hô', 617, 610], ['Đường Đại Dương', 560, 846], ['Đường Biển Xanh', 333, 602], ['Ocean Park 3', 470, 170, 8, 1]],
  matnha: (t, low) => matnha(low),
  khoinha(t, D, low) { const E = D.env, z = t.z, [f, r] = dung(z, [...(E.kn[z] || []), ...(z === 'san-ho' ? E.kn['pho-bien'] || [] : [])], low, z === 'ngoc-trai' ? E.nt : null), [h, v] = ranh(E.ranh[z]); return [f, r, 7.5, [], h, v]; }
};

/* Ocean Park 3 ở phía bắc Vành đai 3.5: đặt đúng vị trí, hình khối là minh họa */
var op3;
function OP3() {
  if (op3) return op3;
  let sd = 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, inP = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const ranh3 = [[153, -61], [315, -108], [519, -71], [628, -75], [690, -60], [700, 10], [619, 27], [811, 77], [954, 241], [840, 285], [812, 236], [690, 292], [520, 362], [449, 434], [334, 405], [251, 160], [162, 113]], cong = [[[482, 146], [572, 116], [633, 265], [548, 314]], [[300, -95], [360, -96], [390, -40], [330, -30]]], nuoc = [[[505, 160], [560, 142], [606, 250], [560, 282]], [[312, -84], [345, -86], [366, -52], [336, -46]], [[655, 20], [668, -40], [690, -52], [692, 4]]];
  const day = [], rai = (P, L, hg, dg, tru = []) => { const a = AV, c = Math.cos(a), s = Math.sin(a), xs = P.map(v => v[0]), ys = P.map(v => v[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2; for (let i = -40; i <= 40; i++) for (let j = -16; j <= 16; j++) { const u = j * (L + 7), v = i * hg, x = cx + u * c - v * s, y = cy + u * s + v * c, ok = (px, py) => inP(P, px, py) && !tru.some(t => inP(t, px, py)); if (ok(x, y) && ok(x - c * L * .45, y - s * L * .45) && ok(x + c * L * .45, y + s * L * .45)) day.push([x, y, L * (.92 + rnd() * .1), a]); } };
  rai(ranh3, 44, 13.5, 0, cong);
  const thap = [[610, 190, 50, .3], [640, 215, 50, 1.2], [666, 178, 50, .8], [742, 120, 52, .4], [772, 142, 52, 1.1], [800, 176, 52, .5], [560, 20, 46, .9], [590, 42, 46, .2]];
  return op3 = { ranh: ranh3, cong, nuoc, day, thap };
}
