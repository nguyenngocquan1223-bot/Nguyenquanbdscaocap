// Vincom Mega Mall Ocean City, sân trước, ngã tư Vành đai 3.5 với Đại lộ Bốn Mùa và tòa văn phòng đang xây bên kia đường, dùng chung cho bản đồ Ocean Park 2 và Ocean Park 3.
// Tọa độ theo bản đồ Ocean Park 2: viền tòa nhà và sân theo OpenStreetMap, mái, bồn cây và đường theo ảnh vệ tinh, mặt tiền theo ảnh chụp.
// Bản đồ Ocean Park 3 cộng thêm [dx, dy].
import { Mesh, MeshBasicMaterial, ShapeUtils, Vector2, DoubleSide } from 'three';
import { Geo, OX, OY, inP } from '../ban-do-ocean-park-1/scene.js';

// Viền tòa nhà: từ góc đông nam đi theo mặt nam, tây, bắc rồi đông. Điểm CONG[0] tới CONG[1] là mặt kính cong nhìn ra ngã tư
const VIEN = [[535.3, 501.8], [530.8, 492.7], [529.3, 491.2], [527.1, 490], [525.2, 489.4], [489.9, 477.5], [485.2, 476.9], [475.4, 481.2], [474.7, 481.2], [462.4, 453.8], [462.5, 453.2], [479, 446], [480.6, 447.7], [489.2, 445.5], [496.3, 444.7], [500.4, 444.6], [505.5, 445], [508.7, 442.9], [511.4, 441.9], [514.2, 441.3], [517.1, 441.3], [519.5, 441.9], [521.4, 442.6], [523.9, 444], [526.6, 446.7], [528.3, 449.2], [529.8, 452.9], [531.5, 455.3], [535, 458.1], [540.2, 463.2], [542.9, 467], [548.5, 478.5], [553.3, 487.7], [554.6, 491.2], [554.3, 492.6], [553.4, 493.6]], CONG = [16, 26];
export const SAN = [[473.2, 483.2], [460.6, 454], [458.8, 452], [457, 447], [457.3, 445], [459.4, 443.2], [461.9, 442.6], [463.8, 443.3], [476.8, 440.3], [495.4, 435.9], [512.9, 431.8], [517.1, 430.2], [526.2, 428.1], [528.8, 428.5], [530.9, 430.9], [537.8, 446.6], [545.7, 464.5], [556.8, 488.5], [557.1, 492.1], [555.8, 494.3], [539, 501.8], [525.6, 507.8], [522.4, 499.9], [495.9, 512.1], [484.6, 487.6], [476.9, 490.9]];
const BAIXE = [[474.6, 483], [487, 478.4], [526, 490.6], [534.4, 502.8], [525.6, 507.4], [521.6, 498.6], [514, 493.6], [506, 489.6], [496, 489.6], [486, 484.6], [477, 489.6]], VUON = [[486.6, 485], [496, 490.2], [506, 490.2], [514, 494.2], [520.8, 499], [520, 502.3], [498, 512]];
const BON = [[[497.3, 435.6], [503, 433.8], [509, 432.2], [514, 431.4], [515, 432.6], [512, 435], [505, 437], [499.5, 437.4]], [[479.3, 439.4], [485, 437.8], [491, 436.4], [494.6, 436.6], [495.4, 439], [492, 440.5], [485, 441.8], [479.5, 441.6]], [[457.9, 446], [460, 444], [467, 442.4], [474, 441.4], [474.2, 443.4], [468, 445.6], [464.5, 444.8], [461, 446], [460.5, 449.5], [458.4, 449.6]], [[530.6, 439.6], [533, 439.2], [534.6, 443.6], [532.4, 444.2]], [[534.6, 447.4], [537, 448], [539.6, 453], [536.4, 453.4]]];
// Tim Vành đai 3.5 từ phố phía tây Vincom tới cầu Đông Tây, và hai dải công viên giữa Đại lộ San Hô, Đại lộ Bốn Mùa
const TIM = [[450.4, 434.6], [523.4, 418.4], [559.9, 409.4], [601.3, 396.8]], DAI = [[[543.4, 435.5], [561.5, 477.5], 7.6], [[529, 402.3], [518.4, 379.5], 9.4]], NGA = [[517.1, 410.9], [521, 427.2], [527, 427.4], [531.6, 430], [552.6, 423.6], [556.4, 418.9], [552.2, 402], [542.8, 405.4], [521.3, 411.5]];
// Mái: hai khối hộp ở hai đầu, khối giữa lắp pin mặt trời, vòm sau mặt kính
const HOP = [[[459.5, 457.1], [473.1, 451.1], [483.4, 473.2], [470.4, 479.3]], [[528.4, 485.1], [542.6, 479.1], [547.7, 491.8], [534, 497.9]]], GIUA = [[481.4, 460.7], [482.7, 456.6], [492.7, 453.4], [501.3, 453.6], [520.9, 462.1], [525.6, 465], [532.7, 472.9], [530.6, 478.6], [525.9, 481.4], [486.3, 468.6]], VOM = [[501.3, 454.4], [503.1, 449.4], [506.3, 448.6], [511, 448.4], [516.3, 449.6], [520, 452.2], [522.4, 455], [520.9, 462.1], [507, 458.6]];
const PIN = [[486.8, 461.8, 11], [494, 462.1, 14.6], [502.2, 465, 14.6], [513.2, 469.8, 14.2], [521.6, 471.8, 14.2], [527.9, 475.2, 9.4]];
// Dãy shophouse hình chữ L ôm vườn sau trung tâm thương mại
export const DAY = [[486.4, 502, 29, 5.2, 64, [[0, 29]], 0], [508.6, 509.8, 26.4, 5, -24, [[0, 26.4]], 0]];

// Tòa văn phòng Vinhomes đang xây, ngay phía bắc điểm bắn pháo hoa: mặt bằng theo ảnh vệ tinh, cao chừng 20 m như trong ảnh chụp đêm 31/12/2025. Báo ghi khi xong cao 30 tầng
const VP = [[506.5, 402], [481, 410], [472, 395.3], [491, 385.6]], CTR = [[509, 411.6], [482, 417], [469.8, 396], [490.8, 382.6], [513.5, 401]];

const doi = (L, dx, dy) => L.map(p => [p[0] + dx, p[1] + dy]);
// Đường song song cách tim đường o đơn vị
const lech = (P, o) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / l * o, p[1] + (b[0] - a[0]) / l * o]; });

/* Vẽ lên tấm nền, sau khi đã vẽ đường */
export function nen({ g, k, X, Y, path, fill, spline }, dx = 0, dy = 0) {
  const D = L => doi(L, dx, dy), net = (P, w, c, dash) => { path(g, P); g.strokeStyle = c; g.lineWidth = w * k; g.lineCap = dash ? 'butt' : 'round'; if (dash) g.setLineDash(dash.map(v => v * k)); g.stroke(); g.setLineDash([]); g.lineCap = 'round'; };
  // Sân lát đá, vòng lát quanh mặt kính, bồn cây
  const S = D(SAN), [cx, cy] = [X(517 + dx), Y(452 + dy)]; fill(S, '#dfd5c4'); g.save(); path(g, S, 1); g.clip(); g.strokeStyle = 'rgba(176,156,126,.5)'; g.lineWidth = .5 * k; for (const r of [15, 18.5, 22, 25.5]) { g.beginPath(); g.arc(cx, cy, r * k, 0, 7); g.stroke(); } g.restore(); path(g, S, 1); g.strokeStyle = '#c9bea9'; g.lineWidth = .7 * k; g.stroke();
  fill(D(BAIXE), '#7d8184'); fill(D(VUON), '#83a860'); fill(D([[494.5, 497], [501, 495.5], [505.4, 499.6], [502, 504.5], [496, 504]]), '#dccfae'); net(D([[488.6, 487.4], [493, 499], [498.4, 509.6]]), 1, '#e9e1cf'); net(D([[518, 501], [505, 499.6]]), 1, '#e9e1cf');
  fill(D(CTR), '#c8bb9f'); fill(D(VP), '#a9a498');
  BON.forEach(b => { fill(D(b), '#79a154'); path(g, D(b), 1); g.strokeStyle = '#efe8da'; g.lineWidth = .6 * k; g.stroke(); });
  path(g, D(VIEN), 1); g.strokeStyle = 'rgba(60,62,58,.4)'; g.lineWidth = 2.4 * k; g.stroke();
  // Vạch chia làn, lòng ngã tư, vạch sang đường
  const T = spline(D(TIM), false); for (const o of [-2.85, 2.85]) net(lech(T, o), .3, '#eceae2', [2.4, 2.8]);
  for (const [a, b, w] of DAI) { const P = D([a, b]), m = [(a[0] + b[0]) / 2 + 1.6 + dx, (a[1] + b[1]) / 2 - .7 + dy]; net(P, w + 1, '#d3ccbc'); net(P, w, '#7ba457'); net(spline([P[0], m, P[1]], false), 1.5, '#ead9bd'); }
  fill(D(NGA), '#62676b'); g.fillStyle = '#e9e7df';
  for (const [x, y, ux, uy, n] of [[520.3, 419.1, .217, .976, 8.6], [553.6, 411, .239, .971, 8.6], [532.1, 408.9, .906, -.423, 9.6], [540.7, 428.4, .919, -.395, 8.4]]) { g.save(); g.translate(X(x + dx), Y(y + dy)); g.rotate(Math.atan2(uy, ux)); for (let u = -n; u <= n; u += 1.25) g.fillRect((u - .32) * k, -1.25 * k, .64 * k, 2.5 * k); g.restore(); }
}
// Đêm: đèn hắt trên sân
export function dem({ n, nk, RX, RY }, dx = 0, dy = 0) { n.beginPath(); SAN.forEach((p, i) => n[i ? 'lineTo' : 'moveTo']((p[0] + dx - RX) * nk, (p[1] + dy - RY) * nk)); n.closePath(); n.fillStyle = '#7d5526'; n.fill(); }
// Chỗ không được mọc cây ngẫu nhiên
export function chiem({ op, o }, dx = 0, dy = 0) { for (const P of [SAN, NGA, CTR]) { op(doi(P, dx, dy), 1); o.fill(); o.lineWidth = 2; o.stroke(); } }
// Cây trên dải phân cách, bồn cây, hai dải công viên giữa đường và vườn sau
export function cay({ tp, low, rnd, along }, dx = 0, dy = 0) {
  const q = low ? 1.7 : 1, rai = (P, n, s) => { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let i = 0; i < n / q; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (inP(P, x, y)) tp.push([x + dx, y + dy, s + rnd() * .3]); } };
  along([TIM[0], [517, 419.8]], 0, 4.4 * q, (x, y) => tp.push([x + dx, y + dy, .5 + rnd() * .3])); along([[555, 410.6], TIM[2], TIM[3]], 0, 3 * q, (x, y) => tp.push([x + dx, y + dy, .3 + rnd() * .12]));
  BON.forEach((b, i) => rai(b, i < 3 ? 22 : 6, .6)); rai(VUON, 46, .65);
  for (const [a, b, w] of DAI) for (const o of [-1, 1]) along([a, b], o * w * .36, 4 * q, (x, y) => tp.push([x + dx + rnd() - .5, y + dy + rnd() - .5, .75 + rnd() * .35]));
}

/* Khối nhà. Mặt đứng dùng một tấm ảnh hai dải: nửa trên là kính xanh có đố, nửa dưới là tấm ốp hình thoi xám bạc */
export function khoi({ S, mat, low, night, col, tex, mkc, box, spline, rnd }, dx = 0, dy = 0) {
  const P = L => L.map(p => [p[0] + dx - OX, p[1] + dy - OY]), V = new Geo(), T = new Geo(), Z = new Array(8).fill(0), H = 8.3, B = (x, y, a, L, w, y0, y1, m, n) => box(V, V, x + dx - OX, y + dy - OY, a, L, w, y0, y1, col(m), col(n || m));
  const mai = (L, y, c) => { const Q = P(L), k = V.p.length / 3; Q.forEach(p => { V.p.push(p[0], y, p[1]); V.n.push(0, 1, 0); V.c.push(...c); V.u.push(0, 0); }); ShapeUtils.triangulateShape(Q.map(p => new Vector2(...p)), []).forEach(t => { const [a, b, d] = t.map(i => Q[i]), up = (b[1] - a[1]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[1] - a[1]) > 0; V.i.push(...(up ? t : [t[0], t[2], t[1]]).map(i => k + i)); }); };
  // Một mảng tường đứng hoặc nghiêng từ p sang q, mặt quay ra ngoài; v0, v1 là chân và đỉnh trong tấm ảnh
  const mang = (G, p, q, p2, q2, y0, y1, u0, u1, v0, v1, c) => { const x = q[0] - p[0], z = q[1] - p[1], l = Math.hypot(x, z) || 1; G.quad([q[0], y0, q[1]], [p[0], y0, p[1]], [p2[0], y1, p2[1]], [q2[0], y1, q2[1]], [z / l, 0, -x / l], G === T ? [u1, v0, u0, v0, u0, v1, u1, v1] : Z, c || [1, 1, 1]); };
  const N = VIEN.length, Q = P(VIEN), trang = col('#eceae4'); let u = 0;
  VIEN.forEach((_, i) => { const p = Q[i], q = Q[(i + 1) % N], l = Math.hypot(q[0] - p[0], q[1] - p[1]) / 12.8, u1 = u + l;
    if (i < 8) { mang(V, p, q, p, q, 0, 2.3, 0, 0, 0, 0, col('#a5a7a6')); mang(V, p, q, p, q, 2.3, H, 0, 0, 0, 0, col('#d9d5cb')); } // mặt sau: nơi nhập hàng
    else if (i < CONG[0] || i >= CONG[1]) { mang(T, p, q, p, q, 0, 3.1, u, u1, .5, .68); mang(T, p, q, p, q, 3.1, H, u, u1, 0, .5); }
    u = u1; if (i < CONG[0] || i >= CONG[1]) mang(V, p, q, p, q, H, H + .5, 0, 0, 0, 0, trang); });
  mai(VIEN, H, col('#b5aba4'));
  // Mặt kính cong ngả ra ngoài, dải lượn màu vàng ngang thân, viền trắng trên đỉnh, hàng chữ đỏ
  const C = spline(P(VIEN.slice(CONG[0], CONG[1] + 1)), false, low ? 1 : 2), ra = o => lech(C, -o), dai = [0]; C.forEach((p, i) => { if (i) dai.push(dai[i - 1] + Math.hypot(p[0] - C[i - 1][0], p[1] - C[i - 1][1])); });
  const L = dai[dai.length - 1], K = 8.9, R2 = ra(1.7), R3 = ra(2.1), R4 = ra(1.2), y = i => 2.6 + 2 * Math.sin(Math.PI * dai[i] / L) ** 1.5, vang = col('#e2a93f'), t = i => ra(1.7 * y(i) / K)[i], tn = i => ra(1.7 * y(i) / K + .5)[i];
  for (let i = 0; i + 1 < C.length; i++) { const a = dai[i] / 12.8, b = dai[i + 1] / 12.8;
    mang(T, C[i], C[i + 1], R2[i], R2[i + 1], 0, K, a, b, .5, 1); mang(V, R3[i], R3[i + 1], R3[i], R3[i + 1], K - .1, K + .45, 0, 0, 0, 0, trang);
    const p = tn(i), q = tn(i + 1), r = t(i), s = t(i + 1), y0 = y(i), y1 = y(i + 1), n = [q[1] - p[1], 0, p[0] - q[0]], l = Math.hypot(...n); V.quad([q[0], y1 - .3, q[1]], [p[0], y0 - .3, p[1]], [p[0], y0 + .3, p[1]], [q[0], y1 + .3, q[1]], n.map(v => v / l), Z, vang); V.quad([q[0], y1 + .3, q[1]], [p[0], y0 + .3, p[1]], [r[0], y0 + .3, r[1]], [s[0], y1 + .3, s[1]], [0, 1, 0], Z, vang); }
  { const M = [...R3, ...[...C].reverse()].map(p => [p[0] + OX - dx, p[1] + OY - dy]); mai(M, K + .45, trang); for (let i = C.length - 1; i > 0; i--) mang(V, C[i], C[i - 1], C[i], C[i - 1], H, K + .45, 0, 0, 0, 0, trang); }
  { const G = new Geo(), a = .2, b = .8, o = []; C.forEach((_, i) => { const f = (dai[i] / L - a) / (b - a); if (f > -.06 && f < 1.06) o.push([R4[i], f]); }); for (let i = 0; i + 1 < o.length; i++) { const [p, f] = o[i], [q, h] = o[i + 1]; G.quad([p[0], K + .55, p[1]], [q[0], K + .55, q[1]], [q[0], K + 2.55, q[1]], [p[0], K + 2.55, p[1]], [0, 0, 1], [1 - f, 0, 1 - h, 0, 1 - h, 1, 1 - f, 1], [1, 1, 1]); }
    // Chữ viết xuôi khi đứng ngoài đường nhìn vào
    const [c, x] = mkc(1024, 112); x.font = '700 104px "Times New Roman", "Noto Serif", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#d3203c'; x.fillText('VINCOM MEGA MALL', 512, 60, 1012); const m = new MeshBasicMaterial({ map: tex(c), transparent: true, side: DoubleSide, toneMapped: false, depthWrite: false }); S.add(new Mesh(G.build(), m)); }
  // Cửa chính giữa mặt kính
  { const i = C.length >> 1, p = C[i], a = C[i - 1], b = C[i + 1], g = Math.atan2(b[1] - a[1], b[0] - a[0]), n = ra(.4)[i]; box(V, V, n[0], n[1], g, 4.4, 1.6, 0, 2.3, col('#c3c6c7')); const e = ra(1.25)[i]; box(V, V, e[0], e[1], g, 3.4, .1, 0, 1.9, col('#33474d')); }
  // Mái
  for (const h of HOP) { V.ring(P(h), H, 10, col('#dedad1')); V.cap(P(h), 10, col('#f2f0e9')); } V.ring(P(GIUA), H, 9.7, col('#dcd8cf')); mai(GIUA, 9.7, col('#eeece5')); V.ring(P(VOM), H, 10.4, col('#dcd8cf')); mai(VOM, 10.4, col('#f4f2ec'));
  { const a = 17.5 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); for (const [px, py, d] of PIN) for (const e of [-1, 0, 1]) B(px - s * e * d / 3, py + c * e * d / 3, a, 6.9, d / 3 - .45, 9.7, 9.95, '#55617a', e ? '#26344f' : '#2c3b58'); }
  for (let i = 0, n = 0; i < 500 && n < (low ? 16 : 44); i++) { const x = 460 + rnd() * 94, z = 444 + rnd() * 56; if (![[2.2, 0], [-2.2, 0], [0, 2.2], [0, -2.2]].every(([a, b]) => inP(VIEN, x + a, z + b) && ![...HOP, GIUA, VOM].some(q => inP(q, x + a, z + b)))) continue; n++; B(x, z, n % 3 ? .3 : 1.15, 1.8 + rnd() * 1.2, 1.3, H, H + .7 + rnd() * .6, '#bfc2c3', n % 2 ? '#d6d8d8' : '#a3a8aa'); }
  for (let i = 0; i < 5; i++) { const f = .14 + i * .18, x = 525.2 + (489.9 - 525.2) * f, z = 489.4 + (477.5 - 489.4) * f; B(x - .05, z + .15, .325, 3.2, .3, 0, 1.9, '#6f7679'); }
  // Tòa văn phòng đang xây: khung sàn bê tông còn để trống, lưới xanh quanh mấy tầng trên, lõi thang nhô khỏi mái
  { const c = VP.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]), no = o => P(VP.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] + (p[0] - c[0]) / l * o, p[1] + (p[1] - c[1]) / l * o]; })), W = no(-.5), R = no(0), R5 = no(.5), t = (q, i, y0, y1, m) => mang(V, q[i], q[(i + 1) % 4], q[i], q[(i + 1) % 4], y0, y1, 0, 0, 0, 0, col(m));
    for (let i = 0; i < 4; i++) { for (let j = 0; j < 5; j++) { t(W, i, j * 1.36, j * 1.36 + 1, '#6f6d67'); t(R, i, j * 1.36 + 1, j * 1.36 + 1.36, '#cbc7bd'); } t(R5, i, 3.9, 7.7, '#5d9c84'); }
    mai(VP, 6.8, col('#bfbab0')); B(489.5, 398, -.47, 8.6, 6.2, 6.8, 9.4, '#a7a39a', '#b9b5ac'); for (let i = -2; i < 3; i++) for (let j = -1; j < 2; j++) if (i || j) B(489.3 + i * 5.1 + j * 2.9, 398.2 - i * 1.7 + j * 5.2, -.3, .5, .5, 6.8, 8, '#a8a095'); }
  // Tấm ảnh mặt đứng
  const q = low ? 1 : 2, [c, g] = mkc(512 * q, 256 * q), [l, n] = mkc(256, 128); g.scale(q, q); n.scale(.5, .5); n.fillStyle = '#05080c'; n.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 16; i++) for (const [h0, h] of [[0, 42], [42, 42], [84, 44]]) { g.fillStyle = ['#28626d', '#2f6f79', '#235863', '#37808a'][rnd() * 4 | 0]; g.fillRect(i * 32, h0, 32, h); g.fillStyle = 'rgba(190,225,230,.16)'; g.beginPath(); g.moveTo(i * 32, h0 + h); g.lineTo(i * 32 + 20, h0); g.lineTo(i * 32 + 30, h0); g.lineTo(i * 32 + 10, h0 + h); g.fill(); g.fillStyle = '#16434c'; g.fillRect(i * 32, h0, 1.6, h); g.fillRect(i * 32, h0, 32, 1.4); n.fillStyle = h0 > 80 ? ['#ffe2ad', '#ffd28a', '#fff0d0'][rnd() * 3 | 0] : rnd() < .6 ? ['#2b6f86', '#3f8ba0', '#d9a860'][rnd() * 3 | 0] : '#10323d'; n.fillRect(i * 32 + 1, h0 + 1, 30, h - 2); }
  g.fillStyle = '#878e91'; g.fillRect(0, 128, 512, 128); for (let j = -1; j < 5; j++) for (let i = -1; i < 17; i++) for (const [a, b] of [[0, 0], [16, 16]]) { const x = i * 32 + a, z = 128 + j * 32 + b; if (z + 32 < 128) continue; for (const [e, f] of [[1.5, '#d9dcdc'], [30.5, '#b3b8ba']]) { g.fillStyle = f; g.beginPath(); g.moveTo(x + 16, Math.max(128, z + 1.5)); g.lineTo(x + e, Math.max(128, z + 16)); g.lineTo(x + 16, Math.max(128, z + 30.5)); g.fill(); } }
  const m = mat(low, { map: tex(c, 1), roughness: .3, metalness: .2, side: DoubleSide, emissive: 0xffffff, emissiveMap: tex(l, 1), emissiveIntensity: 0 }), m2 = mat(low, { vertexColors: true, roughness: .75, side: DoubleSide, emissive: 0xffb877, emissiveIntensity: 0 }); night.push([m, 'emissiveIntensity', 0, .9], [m2, 'emissiveIntensity', 0, .02]);
  for (const [a, b] of [[T, m], [V, m2]]) { const e = new Mesh(a.build(), b); e.castShadow = e.receiveShadow = true; S.add(e); }
}
