// Dựng cảnh: mặt đất, nước, cây, nhà, tòa căn hộ. Mọi hoa văn vẽ bằng canvas nên không phải tải ảnh.
import { Mesh, MeshStandardMaterial, MeshLambertMaterial, MeshBasicMaterial, PlaneGeometry, ShapeGeometry, Shape, Path, BufferGeometry, Float32BufferAttribute, CanvasTexture, RepeatWrapping, SRGBColorSpace, InstancedMesh, Object3D, Color, SphereGeometry, IcosahedronGeometry, CylinderGeometry, ConeGeometry, BackSide, PMREMGenerator, Scene, DoubleSide, Points, PointsMaterial, AdditiveBlending } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { noikhu } from './noikhu.js';
import { surround } from './xungquanh.js';
import { CF } from 'khu'; // phần riêng của từng bản đồ, xem khu.js trong thư mục mỗi bản đồ
import { nap, lau } from './nhip.js';

export const [OX, OY] = CF.O, FL = 1.45, TH = 8.2;
const [RX, RY, RW, RH] = CF.R; // vùng mặt đất vẽ chi tiết
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = (c, rep, srgb = true) => { const t = new CanvasTexture(c); if (rep) t.wrapS = t.wrapT = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };

export const STYLE = CF.STYLE, SITE = CF.SITE;

/* Bộ gom hình: nhiều khối thành một lưới */
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, n, uv, col) { const k = this.p.length / 3; for (const v of [a, b, c, d]) this.p.push(...v); for (let j = 0; j < 4; j++) { this.n.push(...n); this.c.push(...col); } this.u.push(...uv); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  ring(pts, y0, y1, col = [1, 1, 1], su = 12.8, sv = 8 * FL, ao) {
    let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar > 0) pts = [...pts].reverse();
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); if (l < .01) return; const m = Math.max(.25, Math.round(l / su * 4) / 4); this.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], [-dz / l, 0, dx / l], [0, y0 / sv, m, y0 / sv, m, y1 / sv, 0, y1 / sv], col); if (ao) { const n = this.c.length, f = y => .5 + .5 * Math.min(1, y / 22); [y0, y0, y1, y1].forEach((y, k) => { for (let j = 0; j < 3; j++) this.c[n - 12 + k * 3 + j] *= f(y); }); } });
  }
  cap(pts, y, col = [1, 1, 1]) { let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar > 0) pts = [...pts].reverse(); const k = this.p.length / 3; pts.forEach(p => { this.p.push(p[0], y, p[1]); this.n.push(0, 1, 0); this.c.push(...col); this.u.push(0, 0); }); for (let i = 1; i < pts.length - 1; i++) this.i.push(k, k + i, k + i + 1); }
  build() { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g; }
}
export const inP = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// iPhone chạy iOS 15 chưa có lệnh vẽ chữ nhật bo góc
CanvasRenderingContext2D.prototype.roundRect ||= function (x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
export const rect = (x, z, a, L, W) => { const c = Math.cos(a), s = Math.sin(a), h = L / 2, w = W / 2; return [[-h, w], [h, w], [h, -w], [-h, -w]].map(([u, v]) => [x + u * c - v * s, z + u * s + v * c]); };
const col = h => { const c = new Color(h); return [c.r, c.g, c.b]; };
const box = (F, R, x, z, a, L, W, y0, y1, c, rc) => { const p = rect(x, z, a, L, W); if (F !== R && y1 > 24) { F.ring(p, y0, 23.2, c, undefined, undefined, 1); F.ring(p, 23.2, y1, c); } else F.ring(p, y0, y1, c); R.cap(p, y1, rc || c); };

// Một ban công: lan can, sàn và hai má; đặt lặp lại cho từng căn
export const balcony = () => { const g = new Geo(), w = [1, 1, 1], d = [.8, .8, .8]; g.quad([-.5, 0, 1], [.5, 0, 1], [.5, .42, 1], [-.5, .42, 1], [0, 0, 1], new Array(8).fill(0), w); g.quad([-.5, .42, 1], [.5, .42, 1], [.5, .42, 0], [-.5, .42, 0], [0, 1, 0], new Array(8).fill(0), d); g.quad([-.5, 0, 0], [-.5, 0, 1], [-.5, .42, 1], [-.5, .42, 0], [-1, 0, 0], new Array(8).fill(0), d); g.quad([.5, 0, 1], [.5, 0, 0], [.5, .42, 0], [.5, .42, 1], [1, 0, 0], new Array(8).fill(0), d); return g.build(); };

/* Mặt đứng: 8 tầng x 4 khoang, có ban công, lan can, sàn tầng; kèm hai bản đèn đêm */
export async function facade([wall, pier, glass, rail], full, low) {
  const S = 512, F = 64, M = 128, mk = K => { const a = mkc(S * K, S * K); a[1].scale(K, K); return a; }, K2 = low ? 1 : 2, [c, x] = mk(2), [r, y] = low ? mkc(1, 1) : mk(K2), [l, q] = mk(K2), [d, z] = mk(K2); // điện thoại: bản đèn đêm nhỏ hơn cho nhẹ bộ nhớ, không dùng bản độ nhám
  x.fillStyle = wall; x.fillRect(0, 0, S, S); y.fillStyle = '#00e800'; y.fillRect(0, 0, S, S); q.fillStyle = '#2b1905'; q.fillRect(0, 0, S, S); z.fillStyle = '#05070d'; z.fillRect(0, 0, S, S);
  const win = (X, Y, w, h) => { const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, glass); g.addColorStop(.45, '#86a3b5'); g.addColorStop(.52, glass); g.addColorStop(1, '#222d35'); x.fillStyle = g; x.fillRect(X, Y, w, h); x.fillStyle = 'rgba(255,255,255,.65)'; x.fillRect(X + w / 2 - .7, Y, 1.4, h); y.fillStyle = '#002400'; y.fillRect(X, Y, w, h);
    const k = rnd(); q.fillStyle = k < .78 ? ['#ffd98c', '#ffc25a', '#ffeec4', '#ffcf78'][k * 40 % 4 | 0] : '#2a1a08'; q.fillRect(X, Y, w, h); if (rnd() < .4) { z.fillStyle = ['#d9a65c', '#ffd592', '#a87a3c', '#c7d3dc'][rnd() * 4 | 0]; z.fillRect(X, Y, w, h); } };
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    if (!i && lau()) await nap();
    const X = i * M, Y = j * F;
    // Khoang thứ hai và một dải hẹp mang màu nhấn, đúng kiểu mảng dọc của các tòa trong khu
    if (i === 1) { x.fillStyle = pier; x.fillRect(X, Y, 60, F); } if (i === 3) { x.fillStyle = pier; x.fillRect(X + 116, Y, 12, F); }
    if (full && i % 2) win(X + 4, Y + 6, 54, 56); else win(X + 14, Y + 15, 34, 36);
    x.fillStyle = 'rgba(22,28,34,.72)'; x.fillRect(X + 60, Y + 9, 56, 55); win(X + 64, Y + 13, 48, 42);
    x.fillStyle = full ? 'rgba(190,220,235,.75)' : rail; x.fillRect(X + 57, Y + 44, 62, 14); if (!full) { x.fillStyle = 'rgba(60,70,78,.4)'; for (let k = 0; k < 14; k++) x.fillRect(X + 59 + k * 4.4, Y + 47, 1.3, 9); }
    q.fillStyle = 'rgba(96,56,14,.75)'; q.fillRect(X + 57, Y + 44, 62, 14); z.fillStyle = 'rgba(8,10,16,.8)'; z.fillRect(X + 57, Y + 44, 62, 14);
    if (i % 2 === 0) { x.fillStyle = pier; x.fillRect(X, Y, 5, F); }
    x.fillStyle = 'rgba(255,255,255,.6)'; x.fillRect(X, Y, M, 3); x.fillStyle = 'rgba(0,0,0,.26)'; x.fillRect(X, Y + 3, M, 3);
  }
  return { map: tex(c, 1), rough: tex(r, 1, false), lit: tex(l, 1), dim: tex(d, 1) };
}

const FIN = CF.FIN;
/* Một tòa: các cánh có hốc lồi lõm, đế tầng dịch vụ, viền mái, phòng kỹ thuật */
export function towerGeo(t) {
  const F = new Geo(), R = new Geo(), B = [], H = t.f * FL, st = STYLE[t.z], cw = col(st[0]), cp = col(st[1]), cc = col(t.z === 'zen' ? '#dcd9d2' : st[4]), cz = col(st[4]), roof = col('#b9b6ae'), stone = col('#d8cdba'), W1 = [1, 1, 1], multi = t.b.length > 1;
  t.b.forEach((b, bi) => {
    const x = (b[0] + b[2]) / 2 - OX, z = (b[1] + b[3]) / 2 - OY, dx = b[2] - b[0], dz = b[3] - b[1], a = Math.atan2(dz, dx), W = b[4] || TH + 1.5, L = Math.hypot(dx, dz) + (b[4] ? -.1 * bi : multi ? TH * .8 : 0), ux = Math.cos(a), uz = Math.sin(a);
    const h = H - (bi % 2 ? 2 * FL : 0);
    box(F, R, x, z, a, L, W - 2.9 * Math.min(1, W / 9.7), 0, h, W1, roof); box(R, R, x, z, a, L + .1, W - 2.8 * Math.min(1, W / 9.7), h, h + .9, cc, roof);
    const n = Math.max(2, Math.round(L / 8.5)), s = L / n;
    for (let i = 0; i < n; i++) { const o = (i + .5) * s - L / 2, hh = h + ((i + bi) % 2 ? 1.2 : 3.4), X = x + ux * o, Z = z + uz * o, w = s * .62;
      box(F, R, X, Z, a, w, W, 0, hh - 1.1, W1, roof);
      { const nc = Math.max(1, Math.round(w / 12.8 * 4)); for (const sd of [-1, 1]) for (let q = 0; q < nc; q++) { const u = ((q + .6875) / nc - .5) * w * sd, v = sd * W / 2; const bx = X + ux * u - uz * v, bz = Z + uz * u + ux * v; for (let y = 4 * FL; y < hh - 2; y += FL) B.push(bx, y + FL * .2, bz, a, sd, w / nc * .5); } } box(R, R, X, Z, a, w + .5, W + .5, hh - 1.1, hh, cc, roof);
      if (i % 2 === 0) box(R, R, X, Z, a, w * .45, 3, hh, hh + 2.6, cw, roof);
      // Lam dọc và khung mái của các dự án có nét riêng
      if (FIN[t.z] && i % 2 === 0) for (const e of [-1, 1]) box(R, R, X + ux * e * w / 2, Z + uz * e * w / 2, a, .55, W + 1.2, 3, hh + (FIN[t.z] > 1 ? 3 : .6), t.z === 'zen' && i % 4 === 0 ? cz : cp, roof);
      if (FIN[t.z] > 1) box(R, R, X, Z, a, w + .6, W + 1.2, hh + 3, hh + 3.6, cc, col('#8b8680')); }
    // Viền màu ở hai đầu hồi
    for (const e of [-1, 1]) box(R, R, x + ux * e * L / 2, z + uz * e * L / 2, a, .7, 2.6, 0, h + 1.6, t.z === 'zen' ? cz : cp, roof);
    box(R, R, x, z, a, L + 2.4, W + 2.5, 0, 2.7, stone, col('#a9b48f')); box(R, R, x, z, a, L + 3, W + 3.1, 2.7, 3.1, cc, col('#9aa87f'));
  });
  return [F.build(), R.build(), H, B];
}

const TN = { river: 1, silk: 1 }; // nước bờ cỏ tự nhiên: trồng cây thường, không chòi lá
const spline = (P, closed = true, k = 6) => { const o = [], n = P.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const g = j => closed ? P[(j + n) % n] : P[Math.max(0, Math.min(n - 1, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), m = .32; for (let s = 0; s < k; s++) { const t = s / k, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(q => (2 * t3 - 3 * t2 + 1) * b[q] + (t3 - 2 * t2 + t) * (c[q] - a[q]) * m + (-2 * t3 + 3 * t2) * c[q] + (t3 - t2) * (d[q] - b[q]) * m)); } } if (!closed) o.push(P[n - 1]); return o; };

const HEAVY = ['roughness', 'metalness', 'roughnessMap', 'normalMap', 'envMapIntensity'];
export const mat = (low, p) => { if (!low) return new MeshStandardMaterial(p); const q = { ...p }; HEAVY.forEach(k => delete q[k]); return new MeshLambertMaterial(q); };
/* Nhà xe nổi 5 tầng, dựng theo ảnh thật: lan can từng tầng một màu, tháp dốc xoắn ở góc, xe đỗ bên trong.
   The Ocean View và S2 có bể bơi mái kính trên nóc; S1 có chỗ đỗ xe trên nóc. p: 4 góc, cạnh đầu là cạnh dài */
export function nhaxe(low) {
  const V = new Geo(), IN = new Geo(), N = new Geo(), K = new Geo(), W3 = col('#f4f2ea'), FH = 1.75, T = 5, H = FH * T;
  const carc = ['#f4f4f2', '#2b2f33', '#a8adb0', '#b23a32', '#2f5f93', '#e8e6df'].map(col);
  const add = (p, nm) => {
    const ha = nm.includes('Hải Âu'), s1 = ha || nm.includes('S1') || nm.includes('CCTP'), a = Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]), L = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), D = Math.hypot(p[3][0] - p[0][0], p[3][1] - p[0][1]), cx = (p[0][0] + p[2][0]) / 2, cz = (p[0][1] + p[2][1]) / 2, c = Math.cos(a), s = Math.sin(a), P = (u, v) => [cx + u * c - v * s, cz + u * s + v * c];
    const bands = ['#1f5f4c', '#2f9a5b', '#54b04f', '#a4cf3f', '#f4b62c'], bo = (k, r) => { const l = L / 2 - k, d = D / 2 - k, o = [], n = low ? 3 : 5; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([x, y, q]) => { for (let i = 0; i <= n; i++) { const t = (q + i / n) * Math.PI / 2; o.push(P(x * (l - r) + Math.cos(t) * r, y * (d - r) + Math.sin(t) * r)); } }); return o; };
    const o1 = bo(0, 3), o2 = bo(1.1, 2.2), pk = (G, u, v, x, z, y0, y1, k, t) => box(G, G, P(u, v)[0], P(u, v)[1], a, x, z, y0, y1, k, t || k), flat = (G, u, v, x, z, y, k) => G.cap(rect(...P(u, v), a, x, z), y, k);
    for (let i = 0; i < T; i++) { const y = i * FH; if (i) V.cap(o1, y + .1, W3); IN.ring(o2, y, y + FH, [1, 1, 1]); V.ring(o1, y + (i ? .05 : 0), y + .9, col(bands[i])); V.ring(o1, y + .9, y + 1.02, W3); }
    // Cột và xe lộ ra giữa các dải lan can
    const ed = (n, fn) => { for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5; fn(t * (L - 6), D / 2, 0); fn(t * (L - 6), -D / 2, 0); } const m = Math.max(2, Math.round(n * D / L)); for (let i = 0; i < m; i++) { const t = (i + .5) / m - .5; fn(L / 2, t * (D - 6), 1); fn(-L / 2, t * (D - 6), 1); } };
    ed(Math.round(L / 4.2), (u, v) => { const k = (q, e) => q - Math.sign(q) * (Math.abs(Math.abs(q) - e) < .01 ? .35 : 0); pk(V, k(u, L / 2), k(v, D / 2), .5, .5, 0, H, W3); });
    for (let i = 1; i < T; i++) ed(Math.round(L / (low ? 4.4 : 2.3)), (u, v, q) => { if (rnd() < .3) return; const e = q ? [u - Math.sign(u) * .95, v] : [u, v - Math.sign(v) * .95]; pk(K, e[0], e[1], q ? 1 : 1.7, q ? 1.7 : 1, i * FH + .55, i * FH + 1.45, carc[rnd() * 6 | 0]); });
    // Mái
    V.ring(o1, H, H + .55, col(bands[4])); V.cap(bo(.25, 2.8), H + .3, s1 ? col('#8fcf78') : col('#d9d5ca'));
    const el = (u, v, r) => Array.from({ length: low ? 14 : 22 }, (_, i) => P(u + Math.cos(i / (low ? 14 : 22) * 6.283) * r, v + Math.sin(i / (low ? 14 : 22) * 6.283) * r));
    // Tháp dốc xoắn cho xe lên xuống: nhà Hải Âu có hai tháp ở hai đầu
    const xoan = (u, v) => { for (let i = 0; i < T; i++) { const r = el(u, v, 4.6), y = i * FH; V.ring(r, y, y + .95, col(bands[i])); IN.ring(el(u, v, 3.9), y + .95, y + FH, [1, 1, 1]); V.cap(r, y + .5, W3); } V.ring(el(u, v, 4.6), H, H + .7, col(bands[4])); V.cap(el(u, v, 4.6), H + .35, col('#cfc9bb')); V.ring(el(u, v, 1.5), H + .35, H + .9, W3); V.cap(el(u, v, 1.5), H + .9, col('#8f958f')); };
    if (!s1) xoan(L / 2 - 1.5, -D / 2 + 1.5); else if (ha) [-1, 1].forEach(e => xoan(e * (L / 2 - 1.5), -D / 2 + 1.5));
    if (s1) { const bay = (v, n, w) => { flat(V, -1, v, w, 3.3, H + .36, col('#5fae4b')); for (let i = 0; i <= n; i++) flat(V, -1 - w / 2 + i * w / n, v, .2, 3.1, H + .42, W3); for (let i = 0; i < n; i++) if (!ha && rnd() < .55) pk(K, -1 - w / 2 + (i + .5) * w / n, v, .95, 1.9, H + .42, H + 1.2, carc[rnd() * 6 | 0]); }, n = Math.round((L - 7) / 1.5); [-D / 2 + 2.4, -D * .14, D * .14, D / 2 - 2.4].forEach((v, i) => bay(v, i % 3 ? n - 3 : n, (i % 3 ? n - 3 : n) * 1.5)); pk(V, L / 2 - 2.2, 1, 2.6, D * .42, H + .3, H + 2.6, W3, col('#7fa7cf')); }
    else {
      // Bể bơi trong nhà mái kính cong, vườn và sân chơi trên mái
      const bl = L * .62, bw = D * .46, u0 = -L * .06, v0 = -D * .1, n = low ? 8 : 14, r = bw / 2; pk(V, u0, v0, bl, bw, H + .3, H + 1.9, W3); N.cap(rect(...P(u0, v0), a, bl * .86, bw * .6), H + 1.95, [.35, .85, .95]);
      for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n, pt = (t, e) => { const q = P(u0 + e * bl / 2, v0 + Math.cos(t) * r); return [q[0], H + 1.9 + Math.sin(t) * r * .62, q[1]]; }, m = (t0 + t1) / 2, nn = [-s * Math.cos(m), Math.sin(m), c * Math.cos(m)]; N.quad(pt(t0, -1), pt(t0, 1), pt(t1, 1), pt(t1, -1), nn, new Array(8).fill(0), i % 2 ? [.42, .8, .84] : [.33, .7, .76]); }
      for (const e of [-1, 1]) { const q = []; for (let i = 0; i <= n; i++) { const t = Math.PI * i / n, z = P(u0 + e * bl / 2, v0 + Math.cos(t) * r); q.push([z[0], H + 1.9 + Math.sin(t) * r * .62, z[1]]); } const m = P(u0 + e * bl / 2, v0); for (let i = 0; i < n; i++) N.quad([m[0], H + 1.9, m[1]], q[i], q[i + 1], q[i + 1], [e * c, 0, e * s], new Array(8).fill(0), [.5, .8, .84]); }
      for (let i = 0; i <= 7; i++) { const u = u0 + (i / 7 - .5) * bl; for (let j = 0; j < n; j++) { const t0 = Math.PI * j / n, t1 = Math.PI * (j + 1) / n, g = (t, k) => { const q = P(u + k, v0 + Math.cos(t) * (r + .12)); return [q[0], H + 1.95 + Math.sin(t) * (r + .12) * .62, q[1]]; }; V.quad(g(t0, -.16), g(t0, .16), g(t1, .16), g(t1, -.16), [0, 1, 0], new Array(8).fill(0), W3); } }
      flat(V, u0 - 1, D * .32, L * .72, D * .24, H + .36, col('#62a84a')); [['#e8503a', -.3], ['#ffd23f', -.12], ['#3fa3d8', .08], ['#f58fae', .24]].forEach(([k, u]) => { pk(V, u * L, D * .32, 1.5, 1.5, H + .4, H + 1.5, col(k)); }); pk(V, L * .36, D * .28, L * .14, D * .26, H + .3, H + 2, W3);
    }
    // Biển chữ P
    const sg = s1 ? [-L / 2 + 2, D / 2 - .4] : [-L / 2 + 3.2, D / 2 - .2]; pk(V, sg[0], sg[1], .5, .5, H, H + 2, col('#d8dbe0')); bien.push([...P(...sg), H + 4.4, a]);
  };
  const bien = [], night = [];
  return { add, night, build() {
    const vm = mat(low, { vertexColors: true, roughness: .75, side: DoubleSide }), im = mat(low, { color: 0x2f3a3d, roughness: .9, side: DoubleSide, emissive: 0xffdf9e, emissiveIntensity: 0 }), nm = mat(low, { vertexColors: true, roughness: .12, metalness: .25, side: DoubleSide, emissive: 0x2fb6c9, emissiveIntensity: 0 }), km = mat(low, { vertexColors: true, roughness: .35 });
    const [pc, px] = mkc(128, 128); px.fillStyle = '#1463c8'; px.beginPath(); px.roundRect(2, 2, 124, 124, 22); px.fill(); px.lineWidth = 7; px.strokeStyle = '#fff'; px.stroke(); px.fillStyle = '#fff'; px.font = '800 92px Arial, sans-serif'; px.textAlign = 'center'; px.textBaseline = 'middle'; px.fillText('P', 66, 69);
    const sm = new MeshBasicMaterial({ map: tex(pc), transparent: true, side: DoubleSide, toneMapped: false }); night.push([im, 'emissiveIntensity', 0, .8], [nm, 'emissiveIntensity', 0, .55]);
    const o = [[V, vm], [IN, im], [N, nm], [K, km]].map(([g, m]) => { const e = new Mesh(g.build(), m); e.castShadow = g !== IN; e.receiveShadow = true; return e; });
    for (const [x, z, y, a] of bien) for (const r of [0, Math.PI]) { const e = new Mesh(new PlaneGeometry(5, 5), sm); sm.side = 0; e.position.set(x, y, z); e.rotation.y = -a + r; o.push(e); }
    return o;
  } };
}
export async function world(S, R, D, low) {
  const E = D.env, water = E.water.map(([k, p, h]) => [k, spline(p), (h || []).map(q => spline(q))]), roads = E.roads.map(([w, p, gom]) => [w, spline(p, false), gom]).sort((a, b) => a[0] - b[0]), hw = spline(E.hw, false);
  const night = []; // [đối tượng, thuộc tính, ngày, đêm]
  /* 1. Mặt đất */
  const GW = Math.round(Math.min(low ? 2048 : 4096, Math.sqrt((low ? 3.38e6 : 13.5e6) * RW / RH))), k = GW / RW, GH = Math.round(RH * k), [gc, g] = mkc(GW, GH);
  const X = x => (x - RX) * k, Y = y => (y - RY) * k;
  const path = (c, P, close) => { c.beginPath(); P.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); if (close) c.closePath(); };
  const blot = async (c, n, cols, a, r0, r1) => { for (let i = 0; i < n; i++) { if (i % 64 === 0 && lau()) await nap(); c.globalAlpha = a * (.4 + rnd() * .6); c.fillStyle = cols[rnd() * cols.length | 0]; c.beginPath(); c.ellipse(rnd() * GW, rnd() * GH, (r0 + rnd() * (r1 - r0)) * k, (r0 + rnd() * (r1 - r0)) * k * .6, rnd() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; };
  g.fillStyle = '#71864f'; g.fillRect(0, 0, GW, GH); await blot(g, 900, ['#5f7745', '#84925f', '#9c9a70', '#53703f', '#8b9163'], .16, 5, 26); await blot(g, 7000, ['#4c6638', '#8b9a64', '#5c7642'], .28, .4, 1.6);
  g.lineJoin = g.lineCap = 'round';
  const fill = (P, c) => { path(g, P, 1); g.fillStyle = c; g.fill(); };
  E.lots.forEach(p => { fill(p, '#8f9c70'); path(g, p, 1); g.strokeStyle = '#d6cfbf'; g.lineWidth = 2.2 * k; g.stroke(); });
  const ctx = { g, k, X, Y, path, fill, spline, rect, E, D, rnd, low }; await nap(); CF.nen && CF.nen(ctx); await nap();
  // Bãi cát quanh hồ
  const BO = { river: ['#8c9a68', 5, '#7c8f58'], lagoon: ['#f6ead0', 24, '#c9c08f'], canal: ['#f6ead0', 6, '#c9c08f'], pearl: ['#d9dcc4', 2.4, '#8fa46a'], silk: ['#93a873', 3, '#7d9460'], wave: ['#f3e2bd', 3.5, '#e8d6ae'] };
  water.forEach(([n, p, h]) => [p, ...h].forEach((p, i) => { path(g, p, 1); const s = BO[n] || ['#f6ead0', 11, '#c9c08f']; if (i) { g.fillStyle = n === 'lagoon' ? '#efe3c6' : '#7d9a58'; g.fill(); } g.strokeStyle = s[2]; g.lineWidth = (s[1] + 3) * k; g.stroke(); g.strokeStyle = s[0]; g.lineWidth = s[1] * k; g.stroke(); g.strokeStyle = 'rgba(120,150,130,.55)'; g.lineWidth = 2 * k; g.stroke(); }));
  if (lau()) await nap();
  E.house.forEach(h => { path(g, rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 2.6, h[3] + 3.4), 1); g.fillStyle = '#c4bdab'; g.fill(); });
  E.house.forEach(h => { path(g, rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 1.2, h[3] + 1.8), 1); g.fillStyle = '#7d9460'; g.fill(); });
  // Sân vườn, bể bơi, sân thể thao trong cụm tòa
  const T = Object.fromEntries(D.t.map(t => [t.k, t.c])), cen = ks => ks.reduce((a, q) => [a[0] + T[q][0] / ks.length, a[1] + T[q][1] / ks.length], [0, 0]);
  const cl = CF.cl;
  cl.forEach((ks, i) => { const [x, y] = cen(ks), a = (i % 2 ? -.6 : .55); path(g, rect(x, y, a, 26, 20), 1); g.fillStyle = '#789c57'; g.fill(); });
  // Nền cỏ và lối dạo nối các tiện ích nội khu cùng một dự án
  if (lau()) await nap();
  const NK = E.nk; NK.forEach(q => { path(g, rect(q[1], q[2], q[5] * Math.PI / 180, q[3] + 6, q[4] + 6), 1); g.strokeStyle = g.fillStyle = '#789c57'; g.lineWidth = 3 * k; g.stroke(); g.fill(); });
  g.strokeStyle = '#ece3d0'; g.lineWidth = 1.5 * k; NK.forEach((q, i) => NK.map((z, j) => [Math.hypot(z[1] - q[1], z[2] - q[2]), j]).filter(z => z[1] !== i && NK[z[1]][7] === q[7] && z[0] < 34).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([d, j]) => { const z = NK[j], m = i % 2 ? .16 : -.16; g.beginPath(); g.moveTo(X(q[1]), Y(q[2])); g.quadraticCurveTo(X((q[1] + z[1]) / 2 + (z[2] - q[2]) * m), Y((q[2] + z[2]) / 2 - (z[1] - q[1]) * m), X(z[1]), Y(z[2])); g.stroke(); }));
  // Đường: vỉa hè, nhựa, dải phân cách, vạch kẻ
  await nap();
  const line = (P, w, c, dash) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash ? dash.map(v => v * k) : []); g.lineCap = dash ? 'butt' : 'round'; g.stroke(); g.setLineDash([]); };
  roads.forEach(([w, p]) => line(p, w + 3.6, '#d3ccbc')); line(hw, 21, '#9aa07f'); roads.forEach(([w, p]) => line(p, w, '#62676b'));
  roads.forEach(([w, p]) => { if (w >= 7) { line(p, 1.5, '#6b8449'); line(p, w * .55, 'rgba(0,0,0,0)'); } else if (w >= 4) line(p, .35, '#eceae2', [2.4, 2.8]); });
  if (lau()) await nap();
  line(hw, 17, '#74797c'); line(hw, 15.6, '#63686c'); line(hw, 1.4, '#b9bdb8'); [-3.9, 3.9, -7, 7].forEach(o => { const q = hw.map((p, i) => { const a = hw[Math.max(0, i - 1)], b = hw[Math.min(hw.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / l * o, p[1] + (b[0] - a[0]) / l * o]; }); line(q, .35, '#eceae2', Math.abs(o) < 5 ? [4, 5] : null); });
  await nap(); CF.nen2 && CF.nen2(ctx); await nap();
  // Bóng tiếp đất dưới chân công trình. Safari làm nhòe bóng rất chậm, nên gộp mọi hình cùng kiểu vào một nét vẽ để chỉ đổ bóng một lần
  g.shadowColor = 'rgba(20,28,24,.75)'; g.shadowBlur = 5 * k; g.fillStyle = '#8d8877';
  g.beginPath(); for (const t of D.t) t.b.forEach(b => { rect((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.atan2(b[3] - b[1], b[2] - b[0]), Math.hypot(b[2] - b[0], b[3] - b[1]) + (b[4] ? 4 : 9), b[4] ? b[4] + 4 : TH + 5).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); g.closePath(); }); g.fill(); g.shadowBlur = 0; g.shadowColor = 'transparent';
  // Cắt theo ranh sa bàn
  await nap();
  const site = spline(SITE, true, 5); g.globalCompositeOperation = 'destination-in'; g.shadowColor = '#000'; g.shadowBlur = 16 * k; path(g, site, 1); g.fillStyle = '#000'; g.fill(); g.shadowBlur = 0; g.shadowColor = 'transparent'; g.globalCompositeOperation = 'source-over';
  // Đèn đường ban đêm
  await nap();
  const nw = 1024, nk = nw / RW, [nc, n] = mkc(nw, Math.round(RH * nk)), np = (L, w, c, b) => { n.beginPath(); L.forEach(P => P.forEach((p, i) => n[i ? 'lineTo' : 'moveTo']((p[0] - RX) * nk, (p[1] - RY) * nk))); n.strokeStyle = c; n.lineWidth = w * nk; n.shadowColor = '#ff9a3c'; n.shadowBlur = b * nk; n.stroke(); }; n.fillStyle = '#000'; n.fillRect(0, 0, nw, nc.height); n.lineCap = 'round'; for (const w of new Set(roads.map(r => r[0]))) { if (lau()) await nap(); np(roads.filter(r => r[0] === w).map(r => r[1]), w * .7, w > 6 ? '#b8732c' : '#6e4218', 14); } np([hw], 12, '#b0702f', 18);
  for (const nuoc of [false, true]) { n.fillStyle = n.shadowColor = nuoc ? '#1f8fa8' : '#7a5a2a'; n.shadowBlur = 5 * nk; n.beginPath(); NK.forEach(q => { if (/pool|pond|yoga|splash|jap/.test(q[0]) !== nuoc) return; const r = Math.min(q[3], q[4]) * .5 * nk, x = (q[1] - RX) * nk, y = (q[2] - RY) * nk; n.moveTo(x + r, y); n.arc(x, y, r, 0, 7); }); n.fill(); }
  await nap(); CF.dem && CF.dem({ n, nk, RX, RY, E }); await nap();
  const gm = mat(low, { map: tex(gc), roughness: .95, transparent: true, emissive: 0xffffff, emissiveMap: tex(nc), emissiveIntensity: 0 }); night.push([gm, 'emissiveIntensity', 0, .62]);
  const gp = new Mesh(new PlaneGeometry(RW, RH), gm); gp.rotation.x = -Math.PI / 2; gp.position.set(RX + RW / 2 - OX, 0, RY + RH / 2 - OY); gp.receiveShadow = true; S.add(gp);
  await nap(); await surround(S, D, low, night, hw, roads, inP, SITE);

  await nap();
  /* 2. Nước */
  const [wc, wx] = mkc(256, 256), im = wx.createImageData(256, 256), song = new Float64Array(65536), lay = (x, y) => song[(y & 255) * 256 + (x & 255)];
  // sin(A + B) = sinA·cosB + cosA·sinB: tính sẵn 256 giá trị mỗi chiều thay vì gọi sin 400 nghìn lần
  for (const [a, b, c, p] of [[2, 3, 1, 0], [5, -2, .7, 1], [-3, 7, .5, 2], [9, 5, .35, 3], [-11, 8, .25, 4], [6, -14, .2, 5]]) { const u = Math.PI / 128, B = f => Float64Array.from({ length: 256 }, (_, i) => f(i)), sx = B(i => Math.sin(a * i * u + p)), cx = B(i => Math.cos(a * i * u + p)), sy = B(i => Math.sin(b * i * u)), cy = B(i => Math.cos(b * i * u)); if (lau()) await nap(); for (let y = 0, i = 0; y < 256; y++) for (let x = 0; x < 256; x++, i++) song[i] += c * (sx[x] * cy[y] + cx[x] * sy[y]); }
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { if (!x && lau()) await nap(); const dx = lay(x - 1, y) - lay(x + 1, y), dy = lay(x, y - 1) - lay(x, y + 1), i = (y * 256 + x) * 4; im.data[i] = 128 + dx * 150; im.data[i + 1] = 128 + dy * 150; im.data[i + 2] = 235; im.data[i + 3] = 255; } wx.putImageData(im, 0, 0);
  const nt = tex(wc, 1, false); nt.repeat.set(1 / 75, 1 / 75);
  const [bc, bx] = mkc(1024, Math.round(1024 * RH / RW)), bk = 1024 / RW, WC = { lake: ['#1d6480', '#2f8696', '#8fc4bd'], canal: ['#246f83', '#38909a', '#8fc4bd'], sanho: ['#25727a', '#3b9190', '#93c6b8'], river: ['#3a6f66', '#517f6f', '#87a88d'], lagoon: ['#1787a3', '#2fadba', '#a4ddd6'], pearl: ['#237e97', '#3f9fae', '#9ad3cc'], silk: ['#33808c', '#4f9c9e', '#a2cdbd'], wave: ['#27b6cf', '#5fd0dc', '#d5f3f0'] };
  for (const [n2, p] of water) { if (lau()) await nap(); const pp2 = () => { bx.beginPath(); p.forEach((v, i) => bx[i ? 'lineTo' : 'moveTo']((v[0] - RX) * bk, (v[1] - RY) * bk)); bx.closePath(); }; bx.save(); bx.lineJoin = 'round'; pp2(); bx.fillStyle = WC[n2][0]; bx.lineWidth = 4; bx.strokeStyle = WC[n2][2]; bx.stroke(); bx.fill(); bx.clip(); const m = n2 === 'lagoon' ? 34 : 18; for (let i = 0; i < 9; i++) { bx.globalAlpha = .16; bx.strokeStyle = WC[n2][i < 5 ? 1 : 2]; bx.lineWidth = m * (1 - i / 9.5) * 2 * bk; pp2(); bx.stroke(); } bx.restore(); }
  const bt = tex(bc); bt.repeat.set(1 / RW, 1 / RH); bt.offset.set((OX - RX) / RW, 1 - (OY - RY) / RH);
  const wm = (c) => { const m = mat(low, { color: c, map: bt, roughness: .1, metalness: .1, normalMap: nt, envMapIntensity: 1 }); if (!low) m.normalScale.set(.13, .13); return m; }, wo = wm(0xffffff); wo.emissive = new Color(0xb06a8c); night.push(...(low ? [] : [[wo, 'envMapIntensity', .9, 2.4]]), [wo, 'emissiveIntensity', 0, .05]);
  for (const [, p, h] of water) { if (lau()) await nap(); const ve = (s, p) => { p.forEach((q, i) => s[i ? 'lineTo' : 'moveTo'](q[0] - OX, -(q[1] - OY))); return s; }, s = ve(new Shape(), p); s.holes = h.map(q => ve(new Path(), q)); const m = new Mesh(new ShapeGeometry(s), wo); m.rotation.x = -Math.PI / 2; m.position.y = .22; m.receiveShadow = true; S.add(m); }

  await nap();
  /* 3. Lưới chiếm chỗ, để cây và xe không mọc xuyên nhà */
  const [oc, o] = mkc(RW, RH); o.fillStyle = '#fff'; o.strokeStyle = '#fff'; const op = (P, cl2) => { o.beginPath(); P.forEach((p, i) => o[i ? 'lineTo' : 'moveTo'](p[0] - RX, p[1] - RY)); if (cl2) o.closePath(); };
  o.fillRect(0, 0, RW, RH); o.globalCompositeOperation = 'destination-out'; op(site, 1); o.fill(); o.globalCompositeOperation = 'source-over'; o.lineWidth = 8; o.stroke();
  water.forEach(([, p, h]) => { op(p, 1); o.fill(); h.forEach(q => { o.globalCompositeOperation = 'destination-out'; op(q, 1); o.fill(); o.globalCompositeOperation = 'source-over'; o.lineWidth = 3; o.stroke(); }); op(p, 1); o.lineWidth = 3; o.stroke(); }); roads.forEach(([w, p]) => { op(p); o.lineWidth = w + 2.2; o.stroke(); }); op(hw); o.lineWidth = 21; o.stroke();
  D.t.forEach(t => t.b.forEach(b => { op(rect((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.atan2(b[3] - b[1], b[2] - b[0]), Math.hypot(b[2] - b[0], b[3] - b[1]) + (b[4] ? 7 : 14), b[4] ? b[4] + 7 : TH + 8), 1); o.fill(); })); E.bl.forEach(b => { op(b[3], 1); o.fill(); o.lineWidth = 4; o.stroke(); }); E.house.forEach(h => { op(rect(h[0], h[1], h[4] * Math.PI / 180, h[2] + 1.6, h[3] + 1.6), 1); o.fill(); }); NK.forEach(q => { op(rect(q[1], q[2], q[5] * Math.PI / 180, q[3] + 4.5, q[4] + 4.5), 1); o.fill(); });
  CF.chiem && CF.chiem({ op, o, rect, E });
  const od = o.getImageData(0, 0, RW, RH).data, free = (x, y) => { if (!inP(SITE, x, y)) return false; const a = Math.round(x - RX), b = Math.round(y - RY); return a < 0 || b < 0 || a >= RW || b >= RH || od[(b * RW + a) * 4 + 3] < 60; };

  await nap();
  /* 4. Cây */
  const tint = (ge, c, c2) => { const p = ge.attributes.position, a = new Color(c), b = new Color(c2 || c), out = []; ge.computeBoundingBox(); const y0 = ge.boundingBox.min.y, y1 = ge.boundingBox.max.y; for (let i = 0; i < p.count; i++) { const q = a.clone().lerp(b, (p.getY(i) - y0) / (y1 - y0 || 1)); out.push(q.r, q.g, q.b); } ge.setAttribute('color', new Float32BufferAttribute(out, 3)); return ge.index ? ge.toNonIndexed() : ge; };
  const dt = low ? 0 : 1, blob = (r, x, y, z) => { const q = new IcosahedronGeometry(r, dt); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const h = Math.sin(p.getX(i) * 9 + p.getZ(i) * 7) * .09 + 1; p.setXYZ(i, p.getX(i) * h + x, p.getY(i) * .85 * h + y, p.getZ(i) * h + z); } return tint(q, '#1d351c', '#6c8a45'); };
  const tree = mergeGeometries(low ? [tint(new CylinderGeometry(.12, .2, 1.3, 3, 1, true).translate(0, .6, 0), '#6b5540'), blob(1.5, 0, 2, 0)] : [tint(new CylinderGeometry(.12, .2, 1.3, 5).translate(0, .6, 0), '#6b5540'), blob(1.15, 0, 2.2, 0), blob(.85, .7, 1.75, .35), blob(.8, -.55, 1.8, -.5)]); tree.computeVertexNormals();
  const fr = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, c = Math.cos(a), s = Math.sin(a), q = new BufferGeometry(), w = .28; q.setAttribute('position', new Float32BufferAttribute([0, 3.9, 0, c * 1.1 - s * w, 4.15, s * 1.1 + c * w, c * 1.1 + s * w, 4.15, s * 1.1 - c * w, c * 1.1 - s * w, 4.15, s * 1.1 + c * w, c * 2, 3.3, s * 2, c * 1.1 + s * w, 4.15, s * 1.1 - c * w], 3)); q.setAttribute('uv', new Float32BufferAttribute(new Array(12).fill(0), 2)); q.computeVertexNormals(); fr.push(tint(q, '#3a6330', '#7f9d50')); }
  const palm = mergeGeometries([tint(new CylinderGeometry(.11, .19, 4, 5).translate(0, 2, 0), '#8a745a'), ...fr]);
  const tp = [], pp = [], add = (x, y, s) => { if (free(x, y)) tp.push([x, y, s]); }, along = (P, off, step, fn) => { let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!l) continue; for (acc += l; acc >= step; acc -= step) { const t = 1 - (acc - step) / l, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; fn(a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off, Math.atan2(b[1] - a[1], b[0] - a[0])); } } };
  const q = low ? 1.7 : 1;
  for (const [w, p] of roads) { if (lau()) await nap(); [-1, 1].forEach(s => along(p, s * (w / 2 + 2.7), 5.4 * q, (x, y) => add(x + rnd() - .5, y + rnd() - .5, .95 + rnd() * .55))); } along(hw, 13, 6 * q, (x, y) => add(x, y, 1.1 + rnd() * .5)); along(hw, -13, 6 * q, (x, y) => add(x, y, 1.1 + rnd() * .5));
  for (const [n2, p] of water) { if (lau()) await nap(); const c = [...p, p[0]]; [-1, 1].forEach(s => along(c, s * (n2 === 'canal' ? 5 : n2 === 'lagoon' ? 9 : 6), 8.5 * q, (x, y) => { if (free(x, y)) (TN[n2] ? tp : pp).push([x, y, .95 + rnd() * .5]); })); }
  const scat = (P, den) => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), n3 = (x1 - x0) * (y1 - y0) * den / q; for (let i = 0; i < n3; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inP(P, x, y)) add(x, y, .8 + rnd() * .7); } };
  for (const p of E.lots) { if (lau()) await nap(); scat(p, .017); } if (E.uni) scat(E.uni, .03); E.house.forEach(h => { if (rnd() < .7 / q) add(h[0] + (rnd() - .5) * 7, h[1] + (rnd() - .5) * 7, .5 + rnd() * .35); });
  const vil = [];
  await nap(); CF.cay({ add, scat, inP, rnd, low, tp, pp, free, along, roads, E });
  const o3 = new Object3D(), cT = new Color(), inst = (ge, m, L, fn) => { const I = new InstancedMesh(ge, m, L.length); L.forEach((v, i) => { fn(v, i, I); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); }); I.castShadow = true; I.receiveShadow = !low; S.add(I); return I; };
  // Bản chia nhịp của inst, dùng cho hàng nghìn cây
  const instA = async (ge, m, L, fn) => { const I = new InstancedMesh(ge, m, L.length); for (let i = 0; i < L.length; i++) { if (i % 64 === 0 && lau()) await nap(); fn(L[i], i, I); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); } I.castShadow = true; I.receiveShadow = !low; S.add(I); return I; };
  const vm = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }), vt = new MeshLambertMaterial({ vertexColors: true });
  const put = (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, rnd() * 6.28, 0); o3.scale.setScalar(v[2] * 1.25); I.setColorAt(i, cT.setHSL(.17 + rnd() * .13, .16 + rnd() * .26, .62 + rnd() * .32)); };
  await nap(); const nk0 = await noikhu(NK, Geo, OX, OY, low); nk0.meshes.forEach(m => S.add(m)); night.push(...nk0.night); nk0.palms.forEach(([x, z, s]) => { if (!low || rnd() < .6) pp.push([x + OX, z + OY, s]); });
  await instA(tree, vt, tp, put); await instA(palm, vm, pp, put);

  await nap();
  /* 5. Nhà thấp tầng: tường kem, mái dốc */
  const hg = new Geo(), hb = rect(0, 0, 0, 1, 1), wl = col('#f1e9dc'); hg.ring(hb, 0, .62, wl); const ev = rect(0, 0, 0, 1.12, 1.16), rf = col('#ffffff');
  [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([a, b]) => { const A = ev[a], B = ev[b], rg = [[-.22, 0], [.22, 0], [.22, 0], [-.22, 0]], C = rg[b], Dd = rg[a], dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), n2 = [-dz / l * .6, .8, dx / l * .6]; hg.quad([A[0], .6, A[1]], [B[0], .6, B[1]], [C[0], 1, C[1]], [Dd[0], 1, Dd[1]], n2, [0, 0, 0, 0, 0, 0, 0, 0], [.999, .999, .999]); });
  const houseG = hg.build(), tones = ['#9aa3aa', '#8b949c', '#a9a59d', '#b98a72', '#7f8a94'];
  // instanceColor chỉ nhuộm mái: tường giữ màu nhờ hai lưới riêng
  const wg = new Geo(); wg.ring(hb, 0, .62, wl); const rg2 = houseG.clone(); rg2.setIndex([...houseG.index.array].slice(24)); const hm = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }); const hp = (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[4] * Math.PI / 180, 0); o3.scale.set(v[2], 5.4 * (v[5] || 1), v[3]); I.setColorAt(i, cT.set(I.userData.r ? v[5] ? ['#b0674c', '#a35a44', '#8b949c', '#c0b7a8'][rnd() * 4 | 0] : tones[(v[0] / 90 + v[1] / 120 | 0) % 5] : '#ffffff').multiplyScalar(.92 + rnd() * .14)); };
  if (E.house.length) { const HS = [...E.house, ...vil], A = new InstancedMesh(wg.build(), hm, HS.length), B = new InstancedMesh(rg2, hm, HS.length); B.userData.r = 1; for (const I of [A, B]) { for (let i = 0; i < HS.length; i++) { if (i % 64 === 0 && lau()) await nap(); hp(HS[i], i, I); o3.updateMatrix(); I.setMatrixAt(i, o3.matrix); } I.castShadow = true; I.receiveShadow = !low; S.add(I); } }

  await nap();
  /* 6. Công trình riêng */
  const gen = await facade(['#f3efe6', '#cfc8ba', '#4f6473', '#f3efe6'], false, low), F = new Geo(), V = new Geo(), GL = new Geo(), w3 = [1, 1, 1], L2 = P => P.map(p => [p[0] - OX, p[1] - OY]), ins = (P, d) => { const c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * (1 - d / l), c[1] + (p[1] - c[1]) * (1 - d / l)]; }); };
  const vault = [], xe = nhaxe(low);
  const khoi = ([nm, ty, fl, P, q0 = -.72]) => { if (ty === 'rieng') return; /* khu.js tự dựng */ const p = L2(P), H = fl * FL * 1.15;
    if (ty === 'school' || ty === 'uni') { const rc = ty === 'uni' ? col('#b9bcbb') : [col('#e07b3a'), col('#4a7fb5'), col('#d9d4c8')][nm.length % 3], c = p.reduce((a, v) => [a[0] + v[0] / 4, a[1] + v[1] / 4], [0, 0]); p.forEach((a, i) => { if (i === 3 && ty === 'school') return; const b = p[(i + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), an = Math.atan2(dz, dx), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, dl = Math.hypot(c[0] - mx, c[1] - mz), wd = Math.min(6.5, l * .3); box(F, V, mx + (c[0] - mx) / dl * 3.6, mz + (c[1] - mz) / dl * 3.6, an, l - 5, wd, 0, H, w3, rc); });
      if (nm === 'VinUni') { const iv = col('#f7f3ea'), gr = col('#cfd0cb'); [[17, 0, 11], [13, 11, 15], [9.5, 15, 23], [7, 23, 29], [4.6, 29, 34]].forEach(([w, a, b]) => { box(w > 9 ? F : V, V, c[0], c[1], .5, w, w, a, b, w > 9 ? w3 : iv, gr); box(V, V, c[0], c[1], .5, w + .8, w + .8, b - .5, b, iv, gr); }); vault.push(['cone', c[0], 39, c[1], 2.2, 10, '#f3ead6'], ['cone', c[0], 45.5, c[1], .7, 5, '#e0b04a']); } }
    else if (ty === 'park') xe.add(p, nm);
    else if (ty === 'office') { const mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], A1 = [p[0], mid(p[0], p[1], .5), mid(p[3], p[2], .5), p[3]], B1 = [mid(p[0], p[1], .56), p[1], p[2], mid(p[3], p[2], .56)]; [[A1, H], [B1, H * .8]].forEach(([q3, h]) => { GL.ring(q3, 0, h, w3, 12, 12); V.cap(q3, h, col('#8fa6b5')); GL.ring(ins(q3, 1.6), h, h + 3.5, w3, 12, 12); V.cap(ins(q3, 1.6), h + 3.5, col('#b9cbd6')); }); }
    else if (ty === 'mall') { V.ring(p, 0, H * .72, col('#f6f3ec')); GL.ring(ins(p, 2.5), H * .72, H, w3); V.cap(p, H * .72, col('#dcd8cd')); V.cap(ins(p, 2.5), H, col('#e9ecec')); vault.push(['vault', (p[0][0] + p[2][0]) / 2, H, (p[0][1] + p[2][1]) / 2, 50, 12, q0]); }
    else { if (ty === 'shop' || ty === 'med') { const q3 = p, at = (u, w) => [0, 1].map(d => (q3[0][d] * (1 - u) + q3[1][d] * u) * (1 - w) + (q3[3][d] * (1 - u) + q3[2][d] * u) * w), an = Math.atan2(q3[1][1] - q3[0][1], q3[1][0] - q3[0][0]); for (let i = 0; i < 9; i++) { const c = at(.16 + (i % 3) * .34, .18 + (i / 3 | 0) * .32), g3 = i % 4 === 1; box(V, V, c[0], c[1], an, 6 + rnd() * 5, 4 + rnd() * 3, H, H + (g3 ? .5 : 1.8), col(g3 ? '#7fb35a' : '#e9e6de'), col(g3 ? '#7fb35a' : i % 3 ? '#4f86ad' : '#f3f1ea')); } } F.ring(p, 0, H); V.cap(p, H, col(ty === 'shop' ? '#a9b0b3' : '#d9d4c8')); } };
  for (const b of E.bl) { if (lau()) await nap(); khoi(b); } await nap();
  const fm = mat(low, { map: gen.map, roughnessMap: gen.rough, roughness: 1, vertexColors: true, emissive: 0xffffff, emissiveMap: gen.dim, emissiveIntensity: 0 }), vv = mat(low, { vertexColors: true, roughness: .8 }), [pc, px] = mkc(128, 128), gl = mat(low, { map: (() => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { px.fillStyle = ['#3f78a6', '#2f6592', '#5590bb', '#285a86'][rnd() * 4 | 0]; px.fillRect(i * 16, j * 16, 16, 16); px.fillStyle = 'rgba(205,225,238,.5)'; px.fillRect(i * 16, j * 16, 16, 2); px.fillRect(i * 16, j * 16, 1.5, 16); } return tex(pc, 1); })(), roughness: .1, metalness: .5, emissive: 0xffffff, emissiveMap: (() => { const [a, b] = mkc(128, 128); b.fillStyle = '#0b1626'; b.fillRect(0, 0, 128, 128); for (let i = 0; i < 64; i++) if (rnd() < .3) { b.fillStyle = rnd() < .7 ? '#ffcf86' : '#cfe3ff'; b.fillRect(i % 8 * 16 + 2, (i >> 3) * 16 + 4, 12, 8); } return tex(a, 1); })(), emissiveIntensity: 0 }); night.push([fm, 'emissiveIntensity', 0, 1.2], [gl, 'emissiveIntensity', 0, .8]);
  for (const [a, m] of [[F, fm], [V, vv], [GL, gl]]) { if (lau()) await nap(); const e = new Mesh(a.build(), m); e.castShadow = e.receiveShadow = true; S.add(e); }
  if (lau()) await nap(); xe.build().forEach(e => S.add(e)); night.push(...xe.night);
  const vg = mat(low, { color: 0x66cfd0, roughness: .12, metalness: .3, side: DoubleSide });
  vault.forEach(v => { let e; if (v[0] === 'cone') { e = new Mesh(new ConeGeometry(v[4], v[5], 4), new MeshLambertMaterial({ color: v[6] })); e.position.set(v[1], v[2], v[3]); e.rotation.y = .5 + Math.PI / 4; } else { e = new Mesh(new CylinderGeometry(1, 1, 1, 18, 1, false, 0, Math.PI), vg); e.scale.set(v[5] * .35, v[4], v[5] / 2); e.rotation.set(0, v[6], Math.PI / 2, 'YXZ'); e.position.set(v[1], v[2], v[3]); } e.castShadow = true; S.add(e); });

  await nap();
  /* 7. Xe trên đường */
  const cars = []; [...roads.filter(r => r[0] >= 5), [16, hw], [16, hw]].forEach(([w, p]) => [-1, 1].forEach(s => along(p, s * w * .27, 13, (x, y, a) => { if (rnd() < .55 && inP(SITE, x, y)) cars.push([x, y, a]); })));
  const cg = mergeGeometries([new CylinderGeometry(.71, .71, .5, 4, 1).rotateY(Math.PI / 4).scale(1.6, 1, .75).translate(0, .45, 0), new CylinderGeometry(.5, .66, .42, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .75).translate(-.1, .9, 0)]);
  inst(cg, mat(low, { roughness: .4 }), cars, (v, i, I) => { o3.position.set(v[0] - OX, 0, v[1] - OY); o3.rotation.set(0, -v[2], 0); o3.scale.setScalar(1); I.setColorAt(i, cT.set(['#f4f4f2', '#2b2f33', '#a8adb0', '#b23a32', '#2f5f93', '#e8e6df'][rnd() * 6 | 0])); });

  await nap();
  { const bo = CF.thuyen.map((v, i) => [...v, i * 1.7]); inst(mergeGeometries([new CylinderGeometry(.9, .5, .8, 6).scale(2.2, 1, 1), new ConeGeometry(1.5, 5, 3).scale(1, 1, .12).translate(0, 3, 0)]), mat(low, { roughness: .5 }), bo, (v, i, I) => { o3.position.set(v[0] - OX, .5, v[1] - OY); o3.rotation.set(0, v[2], 0); o3.scale.setScalar(1.15); I.setColorAt(i, cT.set(['#ffffff', '#ffd23f', '#ff7f50', '#ffffff'][i % 4])); }); }
  // Chòi lá trên bãi cát, đài biểu tượng đỏ đầu hồ San Hô
  const hut = []; water.forEach(([n2, p]) => { if (TN[n2] || n2 === 'pearl') return; along([...p, p[0]], n2 === 'lagoon' ? 5.5 : 3, n2 === 'lagoon' ? 8 : 16, (x, y) => { if (!inP(p, x, y) && inP(SITE, x, y)) hut.push([x, y]); }); along([...p, p[0]], n2 === 'lagoon' ? -5.5 : -3, n2 === 'lagoon' ? 8 : 16, (x, y) => { if (!inP(p, x, y) && inP(SITE, x, y)) hut.push([x, y]); }); });
  inst(mergeGeometries([tint(new ConeGeometry(1.35, .9, 8).translate(0, 1.9, 0), '#8a6a40', '#c79f62'), tint(new CylinderGeometry(.09, .09, 1.6, 4).translate(0, .8, 0), '#7a5f40')]), vt, hut, (v, i, I) => { o3.position.set(v[0] - OX, .15, v[1] - OY); o3.rotation.set(0, rnd() * 6, 0); o3.scale.setScalar(.9 + rnd() * .35); I.setColorAt(i, cT.set('#ffffff')); });
  await nap(); if (CF.rieng) await CF.rieng({ S, water, instA, mat, low, night, Geo, col, box, rect, tex, mkc, rnd, E, along, inst, spline, vm: vt, o3, cT, free, tree });
  // Đèn đường, đèn bờ hồ: chỉ hiện lúc hoàng hôn
  await nap();
  const lp = [], lamp = (x, y, h) => inP(SITE, x, y) && lp.push(x - OX, h, y - OY); roads.forEach(([w, p, gom]) => gom || along(p, w / 2 + 1.4, low ? 13 : 8.5, (x, y) => lamp(x, y, 3.2))); /* đường gom nằm sát đường chính, dùng chung đèn */ [-10, 10].forEach(o2 => along(hw, o2, 13, (x, y) => lamp(x, y, 4))); water.forEach(([n2, p]) => { if (!TN[n2]) [-7, 7].forEach(o2 => along([...p, p[0]], o2, n2 === 'lagoon' ? 7 : 10, (x, y) => { if (!inP(p, x, y)) lamp(x, y, 1.6); })); });
  nk0.lamps.forEach(([x, z, h]) => lp.push(x, h, z));
  const [ac, ax] = mkc(64, 64), ag = ax.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 'rgba(255,244,214,1)'], [.14, 'rgba(255,214,140,.9)'], [.4, 'rgba(255,160,60,.28)'], [1, 'rgba(255,140,40,0)']].forEach(v => ag.addColorStop(...v)); ax.fillStyle = ag; ax.fillRect(0, 0, 64, 64);
  const lg = new BufferGeometry(); lg.setAttribute('position', new Float32BufferAttribute(lp, 3)); const lm = new PointsMaterial({ map: tex(ac), size: low ? 40 : 30, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, fog: false }); const lpt = new Points(lg, lm); lpt.renderOrder = 6; lpt.frustumCulled = false; S.add(lpt); night.push([lm, 'opacity', 0, .85]);

  await nap();
  /* 8. Trời: bản ngày và bản chạng vạng */
  // Mây khối ban ngày; vệt mây hồng lúc hoàng hôn (theo ảnh hồ Ngọc Trai)
  const sky = async (st, day) => { const [c, x] = mkc(2048, 1024), q2 = x.createLinearGradient(0, 0, 0, 1024); st.forEach(([a, b]) => q2.addColorStop(a, b)); x.fillStyle = q2; x.fillRect(0, 0, 2048, 1024);
    const puff = (X0, Y2, r, sy, co, al) => { for (const X2 of [X0, X0 - 2048, X0 + 2048]) { if (X2 + r < 0 || X2 - r > 2048) continue; x.save(); x.translate(X2, Y2); x.scale(1, sy); const z = x.createRadialGradient(0, 0, 0, 0, 0, r); z.addColorStop(0, `rgba(${co},${al})`); z.addColorStop(1, `rgba(${co},0)`); x.fillStyle = z; x.fillRect(-r, -r, 2 * r, 2 * r); x.restore(); } }; // vẽ cả phần tràn qua mép, để hai mép ảnh trời khớp nhau
    const glow = (X2, Y2, r, a) => puff(X2, Y2, r, .7, day ? '255,244,214' : '255,170,90', a); glow(600, day ? 380 : 505, 420, day ? .5 : .45);
    if (day) for (let i = 0; i < 44; i++) { if (lau()) await nap(); const cx = rnd() * 2048, cy = 395 + rnd() * 88, k3 = .35 + (490 - cy) / 130; for (let j = 0; j < 16; j++) { const u = rnd() - .5; puff(cx + u * 150 * k3, cy - (1 - u * u * 4) * rnd() * 26 * k3, (9 + rnd() * 17) * k3, .75, '255,255,255', .3); } puff(cx, cy + 5 * k3, 62 * k3, .16, '150,172,196', .22); }
    else for (let i = 0; i < 70; i++) { if (lau()) await nap(); const cx = rnd() * 2048, cy = 300 + rnd() * 190; for (let j = 0; j < 7; j++) puff(cx + (rnd() - .5) * 260, cy + (rnd() - .5) * 16, 60 + rnd() * 90, .13, ['120,130,175', '170,140,160', '90,105,155', '210,160,140'][rnd() * 4 | 0], .1); }
    const t = tex(c); t.wrapS = RepeatWrapping; return t; };
  const ngay = await sky([[0, '#1f66b4'], [.34, '#3f8fd6'], [.43, '#7fbbea'], [.485, '#d6e8f2'], [.5, '#f3ead8'], [1, '#b9c7a6']], 1), toi = await sky([[0, '#0a1230'], [.25, '#14234c'], [.4, '#16254e'], [.455, '#243566'], [.482, '#4d5682'], [.499, '#bd8870'], [.506, '#46506f'], [1, '#141d38']]);
  await nap();
  const sg = new SphereGeometry(4200, 32, 24), s1 = new Mesh(sg, new MeshBasicMaterial({ map: ngay, side: BackSide, fog: false, toneMapped: false, depthWrite: false })), s2 = new Mesh(sg, new MeshBasicMaterial({ map: toi, side: BackSide, fog: false, toneMapped: false, transparent: true, opacity: 0, depthWrite: false }));
  s1.renderOrder = -2; s2.renderOrder = -1; S.add(s1, s2); night.push([s2.material, 'opacity', 0, 1]);
  for (const o of [s1, s2]) { await nap(); R.initTexture(o.material.map); } await nap();
  const es = new Scene(); es.add(new Mesh(sg, s1.material)); const pm = new PMREMGenerator(R); const e1 = pm.fromScene(es, 0, 1, 9000).texture; await nap(); const es2 = new Scene(), mm = new MeshBasicMaterial({ map: s2.material.map, side: BackSide }); es2.add(new Mesh(sg, mm)); const e2 = pm.fromScene(es2, 0, 1, 9000).texture; pm.dispose(); S.environment = e1;
  const [hc, hx] = mkc(128, 128), hg2 = hx.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 'rgba(255,190,80,.95)'], [.45, 'rgba(255,170,60,.5)'], [1, 'rgba(255,150,40,0)']].forEach(v => hg2.addColorStop(...v)); hx.fillStyle = hg2; hx.fillRect(0, 0, 128, 128);
  return { night, halo: tex(hc), e1, e2, water: nt, trees: tp.length + pp.length };
}
