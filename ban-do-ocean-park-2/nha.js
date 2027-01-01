// Nhà thấp tầng Ocean Park 2 và Ocean Park 3: liền kề, shophouse, song lập, đơn lập dựng theo từng dãy trên tổng mặt bằng.
// Mặt tiền vẽ bằng canvas, gom vào một tấm ảnh dùng chung cho mọi phân khu nên nhẹ máy.
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, Color, ShapeUtils, Vector2 } from 'three';
import { Geo, OX, OY, inP } from '../ban-do-ocean-park-1/scene.js';

let seed = 19; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const col = h => { const c = new Color(h); return [c.r, c.g, c.b]; };
// Các dải trong tấm mặt tiền, tính từ trên xuống: [y, cao]
const AW = 1024, AH = 1696, B = { A: [0, 320], M: [320, 80], N: [400, 80], S: [480, 352], X: [832, 352], V: [1184, 208], E: [1392, 144], R: [1536, 160] };
const vt = (b, t) => 1 - (B[b][0] + B[b][1] * (1 - t)) / AH; // t = 0 ở chân dải, 1 ở đỉnh

let bo = null;
export function matnha(low) {
  if (bo) return bo;
  const q = low ? .5 : 1, mk = k => { const c = document.createElement('canvas'); c.width = AW * k; c.height = AH * k; const g = c.getContext('2d'); g.scale(k, k); return [c, g]; }, [c, x] = mk(q), [l, n] = mk(q), [d, m] = mk(q * .5), [r, o] = mk(q * .5);
  x.fillStyle = '#fff'; x.fillRect(0, 0, AW, AH); o.fillStyle = '#00e600'; o.fillRect(0, 0, AW, AH); m.fillStyle = '#05070c'; m.fillRect(0, 0, AW, AH); n.fillStyle = '#05070c'; n.fillRect(0, 0, AW, AH);
  // Hắt đèn đường lên chân nhà
  for (const b of ['A', 'S', 'X', 'V', 'E']) { const [y, h] = B[b], g = n.createLinearGradient(0, y + h, 0, y); g.addColorStop(0, '#5c3c16'); g.addColorStop(.35, '#2c1d0c'); g.addColorStop(1, '#0c0a0c'); n.fillStyle = g; n.fillRect(0, y, AW, h); }
  const warm = ['#ffd98c', '#ffc769', '#ffe9bd', '#ffbf5c', '#f6d9a4'];
  const win = (X, Y, w, h, p = .42, arch) => {
    x.save(); x.beginPath(); if (arch) { x.moveTo(X, Y + h); x.lineTo(X, Y + w / 2); x.arc(X + w / 2, Y + w / 2, w / 2, Math.PI, 0); x.lineTo(X + w, Y + h); x.closePath(); } else x.rect(X, Y, w, h);
    x.lineWidth = 4; x.strokeStyle = '#fdfbf6'; x.stroke(); const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, '#4a5f6e'); g.addColorStop(.5, '#8fa9b8'); g.addColorStop(.56, '#50677a'); g.addColorStop(1, '#2c3a46'); x.fillStyle = g; x.fill(); x.clip(); x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(X + w / 2 - .8, Y, 1.6, h); x.fillRect(X, Y + h * .34, w, 1.4); x.restore();
    o.fillStyle = '#003000'; o.fillRect(X, Y, w, h); if (rnd() < p) { const k = warm[rnd() * 5 | 0]; n.fillStyle = k; n.fillRect(X, Y, w, h); n.fillStyle = 'rgba(40,24,6,.55)'; n.fillRect(X + w / 2 - 1, Y, 2, h); if (rnd() < .35) { m.fillStyle = '#8c6c3e'; m.fillRect(X, Y, w, h); } } else { n.fillStyle = '#141a26'; n.fillRect(X, Y, w, h); } };
  const gio = (X, Y, w, h = 5, k = .2) => { x.fillStyle = '#fffdf8'; x.fillRect(X, Y, w, h); x.fillStyle = `rgba(40,34,26,${k})`; x.fillRect(X, Y + h, w, 3.5); };
  const lan = (X, Y, w, h) => { x.fillStyle = 'rgba(70,64,56,.28)'; x.fillRect(X, Y, w, h); x.fillStyle = '#fffdf7'; x.fillRect(X, Y, w, 2.5); x.fillRect(X, Y + h - 2.5, w, 2.5); for (let i = 2; i < w; i += 6) x.fillRect(X + i, Y, 2.2, h); };
  for (let i = 0; i < 8; i++) {
    const X = i * 128, k = i % 4;
    /* A: liền kề tân cổ điển, 4 tầng dưới mái */
    { const Y = B.A[0]; x.fillStyle = ['#ffffff', '#f7f2e9', '#fbf8f2', '#f2ede4'][k]; x.fillRect(X, Y, 128, 320); x.fillStyle = 'rgba(70,60,48,.3)'; x.fillRect(X, Y, 2, 320); x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(X + 3, Y, 7, 320); x.fillRect(X + 118, Y, 7, 320);
      gio(X, Y, 128, 8, .3); for (const y of [86, 168, 246]) gio(X, Y + y, 128, 5);
      if (k === 1) { win(X + 22, Y + 24, 84, 54, .5); win(X + 22, Y + 104, 84, 56, .5); lan(X + 16, Y + 150, 96, 17); } else if (k === 3) { win(X + 40, Y + 22, 48, 58, .5, 1); win(X + 40, Y + 102, 48, 60, .5, 1); lan(X + 30, Y + 150, 68, 17); } else { win(X + 20, Y + 24, 34, 54); win(X + 74, Y + 24, 34, 54); win(X + 20, Y + 104, 34, 56); win(X + 74, Y + 104, 34, 56); lan(X + 14, Y + 150, 46, 17); lan(X + 68, Y + 150, 46, 17); }
      win(X + 20, Y + 184, 34, 54); win(X + 74, Y + 184, 34, 54);
      // Tầng trệt: cửa chính và cửa kính rộng
      x.fillStyle = '#d9d0c0'; x.fillRect(X + 2, Y + 251, 124, 69); win(X + 14, Y + 262, 52, 56, .6); x.fillStyle = k % 2 ? '#5a4030' : '#3f474d'; x.fillRect(X + 78, Y + 264, 32, 56); n.fillStyle = '#ffdf9a'; n.fillRect(X + 70, Y + 262, 5, 9); n.fillRect(X + 113, Y + 262, 5, 9); }
    /* M, N: mái dốc đá xám và ngói nâu, có cửa sổ mái */
    for (const [b, c1, c2] of [['M', '#566069', '#434c54'], ['N', '#8f5f4b', '#774c3b']]) { const Y = B[b][0], g = x.createLinearGradient(0, Y, 0, Y + 80); g.addColorStop(0, c2); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(X, Y, 128, 80); x.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 8; y < 80; y += 9) x.fillRect(X, Y + y, 128, 1.6); x.fillStyle = '#e9e5dc'; x.fillRect(X, Y, 128, 4); x.fillStyle = 'rgba(20,20,20,.35)'; x.fillRect(X, Y, 2, 80); for (const u of k === 1 ? [64] : [37, 91]) { x.fillStyle = '#f6f3ec'; x.fillRect(X + u - 15, Y + 20, 30, 54); win(X + u - 9, Y + 30, 18, 40, .35); } }
    /* S: shophouse K-Town, 5 tầng hiện đại: gạch nâu, xám đậm, trắng */
    { const Y = B.S[0], w = ['#e9e3d8', '#9c7360', '#6f7276', '#f4f1ea', '#b08a72', '#dcd6cb', '#585c61', '#c9a98c'][i]; x.fillStyle = w; x.fillRect(X, Y, 128, 352); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(X, Y, 2, 352); for (const y of [0, 66, 132, 198, 264]) { x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(X, Y + y, 128, 4); } for (const y of [14, 80, 146, 212]) { win(X + 14, Y + y, k % 2 ? 100 : 60, 46, .55); if (k % 2 === 0) { x.fillStyle = 'rgba(60,40,28,.55)'; for (let j = 0; j < 6; j++) x.fillRect(X + 84 + j * 6, Y + y - 4, 3, 54); } }
      x.fillStyle = '#2e3236'; x.fillRect(X, Y + 268, 128, 84); win(X + 8, Y + 296, 112, 54, .95); const bi = ['#c23b32', '#e0a12c', '#2f7d6b', '#3b5f93', '#b5482f', '#7a4a8a', '#d06a3a', '#2f6f8f'][i]; x.fillStyle = bi; x.fillRect(X + 10, Y + 276, 108, 15); n.fillStyle = bi; n.fillRect(X + 10, Y + 276, 108, 15); m.fillStyle = bi; m.globalAlpha = .6; m.fillRect(X + 10, Y + 276, 108, 15); m.globalAlpha = 1; }
    /* X: phố Venice, cửa vòm, gờ trắng; màu tường nhuộm riêng từng nhà */
    { const Y = B.X[0]; x.fillStyle = '#ffffff'; x.fillRect(X, Y, 128, 352); x.fillStyle = 'rgba(70,50,30,.35)'; x.fillRect(X, Y, 2, 352); gio(X, Y, 128, 10, .3); for (const y of [76, 146, 214]) gio(X, Y + y, 128, 5); for (const y of [20, 88, 156]) for (const u of k === 2 ? [20, 52, 84] : [24, 74]) win(X + u, Y + y, k === 2 ? 24 : 30, 50, .5, 1); lan(X + 12, Y + 130, 104, 15); x.fillStyle = '#efe6d6'; x.fillRect(X, Y + 222, 128, 130); for (const u of [12, 70]) win(X + u, Y + 238, 46, 112, .95, 1); }
    /* R: mái bằng nhìn từ trên: tường chắn, chòi thang, bồn nước, cục nóng */
    { const Y = B.R[0]; x.fillStyle = ['#b9b5ab', '#aaa79f', '#c4bfb3', '#b1aca2'][k]; x.fillRect(X, Y, 128, 160); x.strokeStyle = '#ece8df'; x.lineWidth = 7; x.strokeRect(X + 2, Y + 2, 124, 156); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(X + 24, Y + 74, 58, 62); x.fillStyle = '#e4dfd4'; x.fillRect(X + 18, Y + 66, 56, 60); if (i % 3 === 0) { x.fillStyle = '#6f9a55'; x.fillRect(X + 84, Y + 14, 32, 50); } x.fillStyle = '#d7dde0'; x.beginPath(); x.arc(X + 100, Y + 104, 11, 0, 7); x.fill(); x.fillStyle = '#8d9296'; x.fillRect(X + 90, Y + 132, 20, 12); x.fillRect(X + 24, Y + 22, 22, 13); }
  }
  for (let i = 0; i < 4; i++) { const X = i * 256;
    /* V: mặt trước biệt thự */
    { const Y = B.V[0]; x.fillStyle = ['#ffffff', '#faf6ee', '#fdfbf6', '#f5f0e6'][i]; x.fillRect(X, Y, 256, 208); gio(X, Y, 256, 7, .28); gio(X, Y + 74, 256); gio(X, Y + 140, 256); for (const u of [18, 74, 148, 204]) { win(X + u, Y + 20, 34, 46); win(X + u, Y + 86, 34, 48); } win(X + 18, Y + 152, 78, 54, .6); win(X + 160, Y + 152, 78, 54, .6); x.fillStyle = '#4c3a2e'; x.fillRect(X + 112, Y + 150, 32, 58); x.fillStyle = '#fff'; for (const u of [104, 146]) x.fillRect(X + u, Y + 142, 6, 66); lan(X + 104, Y + 124, 48, 16); n.fillStyle = '#ffdf9a'; n.fillRect(X + 98, Y + 156, 5, 9); n.fillRect(X + 153, Y + 156, 5, 9); }
    /* E: mặt hông ít cửa */
    { const Y = B.E[0]; x.fillStyle = '#fbf8f1'; x.fillRect(X, Y, 256, 144); gio(X, Y, 256, 5, .2); gio(X, Y + 50, 256, 4, .12); gio(X, Y + 98, 256, 4, .12); for (const u of [40, 116, 192]) for (const y of [14, 62, 108]) if (rnd() < .7) win(X + u, Y + y, 24, 30, .4); }
  }
  const T = (cv, srgb) => { const t = new CanvasTexture(cv); t.wrapS = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
  return bo = { map: T(c, 1), rough: T(r), lit: T(l, 1), dim: T(d, 1) };
}

// Kiểu nhà từng phân khu: tường, mái dốc (M xám, N nâu), màu mái biệt thự
const KIEU = {
  'san-ho': { w: ['#ffffff', '#f8f6f2', '#f3f4f4'], m: 'M', r: ['#59646d', '#4d5860'] }, 'ngoc-trai': { w: ['#ffffff', '#faf7f0'], m: 'M', r: ['#4b5660', '#566069'] },
  'hai-au': { w: ['#f6e3d2', '#f3d8c4', '#f8ebdd'], m: 'N', r: ['#8f5f4b', '#7f5342'] }, 'dao-dua': { w: ['#f2e2c8', '#eed9b8', '#f6ead6'], m: 'N', r: ['#96644c', '#85573f'] },
  'co-xanh': { w: ['#f9f2e2', '#f4ead4', '#fbf7ec'], m: 'M', r: ['#5d6870', '#6b7478'] }, 'cha-la': { w: ['#f7efe0', '#fbf6ec', '#f0e4cf'], m: 'N', r: ['#8c6450', '#a07058'] },
  'sao-bien': { w: ['#fbf6ea', '#f3ecdc', '#ffffff'], m: 'M', r: ['#55616b', '#64707a'] }, 'kinh-do': { w: ['#f5ecd8', '#efe2c6', '#faf4e6'], m: 'M', r: ['#4a545c', '#566068'] }, 'pho-bien': { w: ['#ffffff', '#f6f1e6'], m: 'M', r: ['#59646d'] },
  kt: { w: ['#f6e6d2', '#ecd5ba', '#fbf1e2', '#e2c8aa'], s: 'S', h: 6.5 }, lhk: { w: ['#fbf1dc', '#f6e7ca', '#fff8ea'], m: 'M', r: ['#4d565e', '#5a646c'] }, ven: { w: ['#f3d27a', '#e9a06c', '#f4e7c8', '#a9cfe0', '#e7b9a4', '#f0c987', '#c9dcc4', '#f6efe0', '#d98f78', '#9fc1d9'], s: 'X', h: 6.4 },
  // Ocean Park 3: f = mái bằng
  'vinh-xanh': { w: ['#ffffff', '#faf7f0', '#f4f1ea'], m: 'M', r: ['#5a656e', '#6a747c'] }, 'dao-ngoc': { lw: 3.3, ld: 4.6, w: ['#fbf6ea', '#ffffff', '#f3ecdc'], m: 'M', r: ['#5b6a78', '#6d7a86'] },
  'vinh-tay': { w: ['#f5e3b8', '#f0d8a4', '#f8eccf'], m: 'M', r: ['#4f5a62'] }, 'thoi-dai': { w: ['#f3dcae', '#efe0c0', '#f7ead0'], m: 'N', r: ['#85573f', '#96644c'] },
  'anh-duong': { w: ['#ffffff', '#f2efe9', '#e9e2d6', '#dfe3e5'], m: 'M', f: 1, h: 5.5, r: ['#454f57', '#525c64'] }, 'thien-duong': { w: ['#ffffff', '#efe9df', '#e6ddcf', '#f6f3ee'], m: 'M', f: 1, h: 5.5, r: ['#4b555d'] }, bien: { w: ['#ffffff', '#eef1f2', '#e4e0d8', '#f4efe6'], m: 'M', f: 1, h: 5.3, r: ['#4b555d'] },
  'fullton-edition': { w: ['#efe8dc', '#e3d8c8', '#f7f2ea'], m: 'M', r: ['#4a4f54', '#5a5f64'] }, 'fullton-regal': { w: ['#e9dfce', '#f3ecdf', '#dccfbb'], m: 'M', r: ['#4c443e', '#5d544c'] }
};

/* Dựng một phân khu từ các dãy [x, y, dài, rộng, góc, [[loại, dài]…] mặt trước, […] mặt sau] */
export function dung(z, ROWS, low, lo) {
  const F = new Geo(), R = new Geo(), K = KIEU[z], W = K.w.map(col), RC = (K.r || ['#555']).map(col), gop = low ? 3 : 1;
  const quad = (a, b, c, d, n, band, u0, u1, v0, v1, co, ao) => { F.quad(a, b, c, d, n, [u0, vt(band, v0), u1, vt(band, v0), u1, vt(band, v1), u0, vt(band, v1)], co); if (ao) { const L = F.c.length; for (let j = L - 12; j < L - 6; j++) F.c[j] *= ao; } };
  const tri = (a, b, c, n, co) => { const k = R.p.length / 3; for (const v of [a, b, c]) { R.p.push(...v); R.n.push(...n); R.c.push(...co); R.u.push(0, 0); } R.i.push(k, k + 1, k + 2); };
  ROWS.forEach(([x, y, L, D, a, r1, r2]) => {
    const t = a * Math.PI / 180, ux = Math.cos(t), uz = Math.sin(t), nx = -uz, nz = ux, X = x - OX, Z = y - OY, doi = r1 && r2, P = (u, v, h) => [X + ux * u + nx * v, h, Z + uz * u + nz * v];
    [[r1, 1], [r2, -1]].forEach(([runs, s]) => { if (!runs) return;
      const yard = K.s ? .55 : .75, f = s * (D / 2 - yard), b = doi ? 0 : -s * (D / 2 - .5), N = [nx * s, 0, nz * s], NB = [-nx * s, 0, -nz * s], tot = runs.reduce((q, e) => q + e[1], 0);
      // Hai đầu mút theo chiều nhìn từ phía trước để mặt quay ra ngoài
      const fr = (u0, u1, v, h0, h1, v2 = v) => s > 0 ? [P(u0, v, h0), P(u1, v, h0), P(u1, v2, h1), P(u0, v2, h1)] : [P(u1, v, h0), P(u0, v, h0), P(u0, v2, h1), P(u1, v2, h1)];
      let o = -L / 2;
      runs.forEach(([ty, l0]) => { const l = l0 * L / tot, u0 = o; o += l;
        if (ty === 0 || K.s) { // nhà liền tường
          const w = K.s === 'X' ? 2.5 : K.s ? 2 : z === 'kinh-do' ? 2.3 : 2.03, n = Math.max(1, Math.round(l / w)), st = l / n, H0 = K.h || (z === 'kinh-do' ? 5.3 : 4.9);
          for (let i = 0; i < n; i += gop) { const c = Math.min(gop, n - i), p = u0 + i * st, q = p + c * st, cao = H0 + (K.s ? (rnd() * 3 | 0) * .45 - .4 : (i % 7 === 3 || i === 0 || i + c >= n ? .32 : 0) + (rnd() - .5) * .16), tk = W[K.s === 'X' ? (i / 2 | 0) * 7 % W.length : rnd() * W.length | 0], k = .93 + rnd() * .1, co = tk.map(v => Math.min(1, v * k)), e = rnd() * 8 | 0, band = K.s || 'A';
            quad(...fr(p, q, f, .1, cao), N, band, e / 8, (e + c) / 8, 0, 1, co, .7);
            if (!doi) quad(...fr(q, p, b, .1, cao), NB, band, e / 8, (e + c) / 8, 0, 1, co, .7);
            let g = f, top = cao;
            if (!K.s && !K.f) { g = f - s * .62; top = cao + 1.2; const nn = [nx * s * .88, .47, nz * s * .88]; quad(...fr(p, q, f, cao, top, g), nn, K.m, e / 8, (e + c) / 8, 0, 1, [1, 1, 1]); }
            quad(...fr(p, q, g, top, top, b), [0, 1, 0], 'R', e / 8, (e + c) / 8, 0, 1, [1, 1, 1]);
            if (!low && !K.s && rnd() < .3) { const cw = (p + q) / 2, cv = b + (g - b) * .35, h2 = top + .75, hw = .42; const Q = [[cw - hw, cv - hw], [cw + hw, cv - hw], [cw + hw, cv + hw], [cw - hw, cv + hw]].map(v => { const m = P(v[0], v[1], 0); return [m[0], m[2]]; }); R.ring(Q, top, h2, [.86, .84, .8]); R.cap(Q, h2, [.62, .6, .57]); }
            // Đầu hồi và chỗ hai nhà lệch cao độ
            for (const [u, sg] of [[p, -1], [q, 1]]) { if (!(sg < 0 && i === 0) && !(sg > 0 && i + c >= n)) continue; const M = [ux * sg, 0, uz * sg], A1 = P(u, f, .1), A2 = P(u, b, .1), C1 = P(u, f, cao), C2 = P(u, b, cao), G1 = P(u, g, top), G2 = P(u, b, top), dao = s * sg > 0; quad(...(dao ? [A1, A2, C2, C1] : [A2, A1, C1, C2]), M, 'E', 0, .5, 0, 1, co, .72); if (top > cao) quad(...(dao ? [C1, C2, G2, G1] : [C2, C1, G1, G2]), M, 'E', 0, .1, .9, 1, [.5, .5, .52].map((v, j) => K.m === 'N' ? [.56, .4, .33][j] : v)); } }
        } else { // song lập và đơn lập: nhà riêng, mái dốc bốn phía
          const don = ty === 2, n = Math.max(1, Math.round(l / (don ? 4.9 : 6.2))), st = l / n, w = Math.min(don ? 3.9 : 5.3, st - .75), dp = Math.min(don ? 3.6 : 3.3, Math.abs(f - b) - .6);
          for (let i = 0; i < n; i++) { const c = u0 + (i + .5) * st, v1 = f - s * .25, v2 = v1 - s * dp, H = (don ? 4.3 : 4.15) + rnd() * .25; nhaRieng(c, v1, v2, w, H, s, don); } }
      });
      function nhaRieng(c, v1, v2, w, H, s2, don) {
        const co = W[rnd() * W.length | 0].map(v => v * (.95 + rnd() * .05)), rc = RC[rnd() * RC.length | 0].map(v => v * (.9 + rnd() * .2)), p = c - w / 2, q = c + w / 2, e = (rnd() * 4 | 0) / 4, M1 = [ux, 0, uz], M0 = [-ux, 0, -uz];
        quad(...fr(p, q, v1, .1, H), N, 'V', e, e + .25, 0, 1, co, .74); quad(...fr(q, p, v2, .1, H), NB, 'E', e, e + .25, 0, 1, co, .7);
        for (const [u, sg, M] of [[p, -1, M0], [q, 1, M1]]) quad(...(s2 * sg > 0 ? [P(u, v1, .1), P(u, v2, .1), P(u, v2, H), P(u, v1, H)] : [P(u, v2, .1), P(u, v1, .1), P(u, v1, H), P(u, v2, H)]), M, 'E', .3, .5, 0, 1, co, .7);
        const ov = .22, T = H + (don ? 1.7 : 1.55), d = Math.abs(v1 - v2) / 2, vm = (v1 + v2) / 2, rl = Math.max(.25, w / 2 - d * .8), A = P(p - ov, v1 + s2 * ov, H), Bq = P(q + ov, v1 + s2 * ov, H), C = P(q + ov, v2 - s2 * ov, H), E = P(p - ov, v2 - s2 * ov, H), G = P(c - rl, vm, T), I = P(c + rl, vm, T), sl = d / Math.hypot(d, T - H);
        const nF = [nx * s2 * .75, .66, nz * s2 * .75], nB = [-nx * s2 * .75, .66, -nz * s2 * .75]; const Qd = (a1, a2, a3, a4, n) => R.quad(...(s2 > 0 ? [a1, a2, a3, a4] : [a2, a1, a4, a3]), n, [0, 0, 0, 0, 0, 0, 0, 0], rc);
        Qd(A, Bq, I, G, nF); Qd(C, E, G, I, nB); if (s2 > 0) { tri(Bq, C, I, [ux * .75, .66, uz * .75], rc); tri(E, A, G, [-ux * .75, .66, -uz * .75], rc); } else { tri(C, Bq, I, [ux * .75, .66, uz * .75], rc); tri(A, E, G, [-ux * .75, .66, -uz * .75], rc); }
        if (!low) { // khối sảnh nhô ra, mái tam giác
          const bw = .75, v0 = v1 + s2 * .32, h2 = H + .25, kw = co.map(v => Math.min(1, v * 1.03)); quad(...fr(c - bw, c + bw, v0, .1, h2), N, 'V', e + .0977, e + .1523, 0, 1, kw, .8); for (const sg of [-1, 1]) { const u = c + sg * bw; quad(...(s2 * sg > 0 ? [P(u, v0, .1), P(u, v1, .1), P(u, v1, h2), P(u, v0, h2)] : [P(u, v1, .1), P(u, v0, .1), P(u, v0, h2), P(u, v1, h2)]), sg > 0 ? M1 : M0, 'E', .02, .08, .5, .8, kw); }
          const a1 = P(c - bw - .1, v0, h2), a2 = P(c + bw + .1, v0, h2), a3 = P(c, v0, h2 + .75), g1 = P(c, vm, h2 + .75), b1 = P(c - bw - .1, v1 - s2 * .5, h2), b2 = P(c + bw + .1, v1 - s2 * .5, h2); if (s2 > 0) tri(a1, a2, a3, N, kw); else tri(a2, a1, a3, N, kw); Qd(a2, b2, g1, a3, [ux * .6, .8, uz * .6]); Qd(b1, a1, a3, g1, [-ux * .6, .8, -uz * .6]);
        }
      }
    });
  });
  // Biệt thự đơn lập Ngọc Trai, Đảo Ngọc: [x, y, góc]; lw, ld là bề ngang và chiều sâu nhà
  (lo || []).forEach(([x, y, a]) => {
    const t = a * Math.PI / 180, ux = Math.cos(t), uz = Math.sin(t), nx = -uz, nz = ux, X = x - OX, Z = y - OY, w = K.lw || 4.3, d = K.ld || 3.7, H = 4.2 + rnd() * .3, co = W[rnd() * W.length | 0], rc = RC[rnd() * RC.length | 0].map(v => v * (.9 + rnd() * .2)), P = (u, v, h) => [X + ux * u + nx * v, h, Z + uz * u + nz * v], e = (rnd() * 4 | 0) / 4;
    const S4 = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]], NN = [[nx, 0, nz], [ux, 0, uz], [-nx, 0, -nz], [-ux, 0, -uz]];
    for (let i = 0; i < 4; i++) { const p = S4[i], q = S4[(i + 1) % 4]; quad(P(...p, .1), P(...q, .1), P(...q, H), P(...p, H), NN[i], i % 2 ? 'E' : 'V', e, e + .25, 0, 1, co, .74); }
    const ov = .25, T = H + 1.8, rl = .5, E4 = S4.map(([u, v]) => P(u + Math.sign(u) * ov, v + Math.sign(v) * ov, H)), G = P(-rl, 0, T), I = P(rl, 0, T), z8 = [0, 0, 0, 0, 0, 0, 0, 0];
    R.quad(E4[0], E4[1], I, G, [nx * .7, .7, nz * .7], z8, rc); R.quad(E4[2], E4[3], G, I, [-nx * .7, .7, -nz * .7], z8, rc); tri(E4[1], E4[2], I, [ux * .7, .7, uz * .7], rc); tri(E4[3], E4[0], G, [-ux * .7, .7, -uz * .7], rc);
    if (!low && !K.lw) { const Q = (u0, u1, v0, v1) => [[u0, v1], [u1, v1], [u1, v0], [u0, v0]].map(v => { const m = P(v[0], v[1], 0); return [m[0], m[2]]; }), q = Q(w / 2, w / 2 + 1.1, -d / 2 + .3, d / 2 - .6); R.ring(q, .1, 1.9, co); R.cap(q, 1.9, [.8, .78, .73]); }
  });
  return [F.build(), R.build()];
}

/* Ranh phân khu: khối tàng hình để bấm chọn và viền sáng khi đang chọn */
export function ranh(P) {
  const q = P.map(p => [p[0] - OX, p[1] - OY]), H = new Geo(), V = new Geo(), ar = q.reduce((a, p, i) => { const n = q[(i + 1) % q.length]; return a + p[0] * n[1] - n[0] * p[1]; }, 0);
  H.ring(q, 0, 5); { const k = H.p.length / 3; q.forEach(p => { H.p.push(p[0], 5, p[1]); H.n.push(0, 1, 0); H.c.push(1, 1, 1); H.u.push(0, 0); }); ShapeUtils.triangulateShape(q.map(p => new Vector2(...p)), []).forEach(t => { const [a, b, c] = t.map(i => q[i]), up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; H.i.push(...(up ? t : [t[0], t[2], t[1]]).map(i => k + i)); }); }
  q.forEach((p, i) => { const n = q[(i + 1) % q.length], dx = n[0] - p[0], dz = n[1] - p[1], l = Math.hypot(dx, dz), ox = -dz / l, oz = dx / l, w = ar > 0 ? 1.5 : -1.5; V.quad([p[0], .55, p[1]], [n[0], .55, n[1]], [n[0] + ox * w, .55, n[1] + oz * w], [p[0] + ox * w, .55, p[1] + oz * w], [0, 1, 0], [0, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1]); V.quad([p[0], .1, p[1]], [n[0], .1, n[1]], [n[0], 2.2, n[1]], [p[0], 2.2, p[1]], [ox, 0, oz], [0, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1]); });
  return [H.build(), V.build()];
}
export { inP };
