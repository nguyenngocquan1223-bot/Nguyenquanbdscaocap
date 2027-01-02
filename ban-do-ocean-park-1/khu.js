// Phần riêng của bản đồ Ocean Park 1. Tọa độ theo bản vẽ tổng mặt bằng, 1 đơn vị khoảng 2,95 m.
import { Mesh, CylinderGeometry } from 'three';
import { matnha, dung, ranh } from '../ban-do-ocean-park-2/nha.js';

const RAD = Math.PI / 180, [OX, OY] = [650, 610], ECO = [354, 1843]; // Ecopark tính từ 20,958°B 105,937°Đ
export const CF = {
  O: [OX, OY], R: [80, 190, 1130, 890], eco: ECO,
  // Màu mặt đứng theo ảnh thật và phối cảnh từng dự án
  STYLE: {
    sap1: ['#f0e7da', '#8f7a6b', '#3d4a52', '#fbf7ef', '#a8988a'], sap2: ['#ece3d6', '#7f6d62', '#3b4850', '#f7f3ec', '#8f8075'],
    zen: ['#f4f2ee', '#3f454d', '#3f4e59', '#ffffff', '#e8862a'], pav: ['#f0e2c4', '#4a4d54', '#465660', '#fbf2dc', '#c99a4e'],
    zur: ['#f7f2e9', '#c3a27c', '#4a5b67', '#ffffff', '#b08a58'], bev: ['#e3e6e9', '#5f6e80', '#40525f', '#f6f8fa', '#7c8da0'],
    lon: ['#ecdcc8', '#8d5a46', '#46545c', '#f6ecdf', '#74503f'], par: ['#f3e9d6', '#85796a', '#475660', '#fdf8ec', '#56626e'],
    mwf: ['#c2b9b0', '#4b4644', '#3a4853', '#ded7cf', '#7d5a42'], sen: ['#dccab6', '#6b4433', '#3f4e58', '#efe4d6', '#6f4c39'],
    lop: ['#edf0f1', '#343d46', '#4f93bd', '#ffffff', '#343d46'], lak: ['#cbc2b8', '#514b48', '#3d4b55', '#e2dbd3', '#7f604b'],
    'ngoc-trai': ['', '', '', '#fff', '#2f6f9f'], 'san-ho': ['', '', '', '#fff', '#3f8f9b'], 'hai-au': ['', '', '', '#fff', '#7c6bb0'], 'sao-bien': ['', '', '', '#fff', '#d98a4a']
  },
  FIN: { zen: 1, sen: 1, mwf: 2, lak: 2, lop: 1, pav: 1 },
  // Ranh sa bàn: ôm khu đô thị và cao tốc, ngoài ranh là nền xanh
  SITE: [[100, 545], [108, 502], [165, 482], [285, 432], [380, 356], [525, 284], [655, 208], [692, 262], [1000, 510], [1195, 658], [1186, 848], [1000, 868], [862, 922], [760, 985], [620, 1030], [545, 1058], [518, 1055], [417, 940], [157, 636], [96, 570]],
  cl: [['S1.05', 'S1.06', 'S1.07'], ['S1.08', 'S1.09'], ['S1.01', 'S1.02', 'S1.03'], ['S1.10', 'S1.11', 'S1.12'], ['S2.02', 'S2.03', 'S2.05'], ['S2.06', 'S2.07', 'S2.08', 'S2.09'], ['S2.10', 'S2.11', 'S2.12'], ['S2.15', 'S2.16', 'S2.17'], ['S2.18', 'S2.19'], ['R1.01', 'R1.02', 'R1.03', 'R1.05'], ['P1', 'P2', 'P3', 'P4'], ['ZR1', 'ZR2', 'ZR3'], ['BE1', 'BE2', 'BE4'], ['LD1', 'LD2', 'LD3'], ['PR1', 'PR2', 'PR5', 'PR6'], ['M1', 'M2', 'M3'], ['H1', 'H2', 'H3'], ['L1', 'L2', 'L3'], ['LOP1', 'LOP2'], ['LOP3', 'LOP4'], ['SE1', 'SE2', 'SEP']],
  thuyen: [[700, 640], [742, 612], [812, 690], [832, 640], [770, 735], [690, 700], [800, 600], [845, 700], [640, 690], [940, 640], [965, 660]],
  // Khuôn viên VinUni và lối đi bên trong
  nen({ g, k, path, fill, spline, rect, E }) {
    // Bốn phân khu thấp tầng: nền, vỉa hè, sân vườn từng dãy. Viền nhà lấy từ OpenStreetMap
    Object.values(E.ranh).forEach(P => { fill(P, '#a9ab98'); path(g, P, 1); g.strokeStyle = '#d3ccbc'; g.lineWidth = 2 * k; g.stroke(); });
    const KN = Object.values(E.kn).flat(), NT = Object.values(E.nt).flat();
    KN.forEach(r => fill(rect(r[0], r[1], r[4] * RAD, r[2] + 2.6, r[3] + 2.4), '#cdc7b9')); NT.forEach(r => fill(rect(r[0], r[1], r[2] * RAD, r[3] + 2.6, r[4] + 3.4), '#cdc7b9'));
    KN.forEach(r => fill(rect(r[0], r[1], r[4] * RAD, r[2] + .8, r[3] + .6), '#86a065')); NT.forEach(r => fill(rect(r[0], r[1], r[2] * RAD, r[3] + 1.3, r[4] + 2), '#7f9d5d'));
    fill(E.uni, '#738b52'); path(g, E.uni, 1); g.strokeStyle = '#d6cfbf'; g.lineWidth = 2.6 * k; g.stroke();
    // Lối đi trong khuôn viên VinUni
    g.strokeStyle = '#d9d0bd'; g.lineWidth = 2 * k; [[[540, 742], [600, 800], [690, 840]], [[470, 880], [545, 820], [600, 800]], [[600, 800], [585, 880], [540, 915]], [[600, 800], [660, 790]]].forEach(p => { path(g, spline(p, false)); g.stroke(); });
  },
  // Sân vận động VinUni
  nen2({ g, k, X, Y }) {
    { const [x, y, a] = [598, 760, .55]; g.save(); g.translate(X(x), Y(y)); g.rotate(a); const oval = (w, h, c) => { g.beginPath(); g.roundRect(-w / 2 * k, -h / 2 * k, w * k, h * k, h / 2 * k); g.fillStyle = c; g.fill(); }; oval(46, 25, '#d9d2c3'); oval(43, 22, '#a9583f'); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = .3 * k; for (const v of [1.6, 3.2]) { g.beginPath(); g.roundRect((-21.5 + v) * k, (-11 + v) * k, (43 - 2 * v) * k, (22 - 2 * v) * k, 9 * k); g.stroke(); } oval(33, 12, '#5f8f47'); g.restore(); }
  },
  chiem({ op, o, rect, E }) { op(rect(598, 760, .55, 48, 27), 1); o.fill();
    for (const r of Object.values(E.kn).flat()) { op(rect(r[0], r[1], r[4] * RAD, r[2] + 1.6, r[3] + 1.6), 1); o.fill(); } for (const r of Object.values(E.nt).flat()) { op(rect(r[0], r[1], r[2] * RAD, r[3] + 1.4, r[4] + 1.4), 1); o.fill(); } },
  cay({ add, scat, inP, rnd, low, E }) {
    Object.values(E.ranh).forEach(P => scat(P, .02));
    // Khu đất trống giữa khu: để cỏ và vài bụi cây, không vẽ thành công viên
    const bare = [[330, 470], [400, 395], [505, 330], [560, 420], [545, 520], [480, 570], [400, 560]];
    for (let i = 0; i < (low ? 110 : 260); i++) { const cx = 110 + rnd() * 1080, cy = 220 + rnd() * 830; if (inP(bare, cx, cy)) continue; for (let j = 0; j < 12; j++) add(cx + (rnd() - .5) * 34, cy + (rnd() - .5) * 24, .8 + rnd() * .8); }
    scat(bare, .006);
  },
  // Đài biểu tượng đỏ đầu hồ San Hô
  rieng({ S, water, mat, low, night }) {
    { const p = water.find(w => w[0] === 'sanho')[1], a = p.reduce((m, v) => v[0] < m[0] ? v : m), rm = mat(low, { color: 0xd3261f, roughness: .5, emissive: 0x9a1410, emissiveIntensity: 0 }); night.push([rm, 'emissiveIntensity', 0, 1]); for (let i = 0; i < 6; i++) { const e = new Mesh(new CylinderGeometry(.5, .9, 9 + (i * 7 % 5), 7), rm); e.position.set(a[0] - 5 + Math.cos(i) * 1.6 - OX, 5, a[1] - 3 + Math.sin(i) * 1.6 - OY); e.rotation.set(Math.sin(i * 2) * .18, 0, Math.cos(i * 2) * .18); e.castShadow = true; S.add(e); } }
  },
  // Vùng quanh khu
  xq: {
    tam: [600, 640], vanh: [610, 470], mep: p => p[0] < 135 || p[0] > 1150 || p[1] < 245 || p[1] > 1010,
    river: [[-1150, -3800], [-1300, -1600], [-1080, -300], [-1000, 1150], [-560, 1750], [-420, 2600], [-900, 3700], [-700, 5200]],
    canal: [[-520, 1560], [-353, 1533], [120, 1480], [620, 1400], [1250, 1440], [2300, 1700], [5200, 2300]],
    lanes: [[[-2600, 300], [-900, 420], [40, 330], [420, 40], [900, -420], [1700, -1500], [2600, -3400]], [[-600, 1530], [-100, 1200], [260, 1010]], [[560, 1130], [900, 1700], [1100, 2700], [1000, 4600]], [[354, 2700], [330, 1900], [300, 1480], [120, 1100]], [[1240, 760], [1900, 900], [3200, 700], [5000, 900]], [[900, -420], [1500, 100], [2000, 900], [2300, 1700]], [[-900, 420], [-700, 1000], [-520, 1560]]],
    lang: [[-60, 330, 120], [-190, 560, 130], [40, 860, 105], [240, 1130, 120], [520, 1240, 110], [800, 1130, 105], [1010, 1010, 80], [1330, 560, 110], [1300, 890, 95], [1080, 330, 90], [840, 120, 110], [560, 60, 120], [300, 160, 130], [80, 40, 120], [1190, 1230, 120], [-60, 1190, 110], [720, 1480, 120]]
  },
  TYPES: { a: 'mọi loại', 0: 'Studio', 1: '1PN và 1PN+1', 2: '2PN và 2PN+1', 3: '3PN', lk: 'liền kề', sh: 'shophouse', bt: 'biệt thự' },
  HANG: [['a', 'Mọi loại'], ['0', 'Studio'], ['1', '1PN, 1PN+1'], ['2', '2PN, 2PN+1'], ['3', '3PN']],
  HANGTT: [['lk', 'Liền kề'], ['sh', 'Shophouse'], ['bt', 'Biệt thự']],
  gia: 'giá tham khảo', dv: 'nơi', khu2: true,
  chung: z => z.n.startsWith('The Sapphire') ? 'cả Sapphire 1 và 2' : 'cả phân khu',
  ten: (n, hep) => n.replace('LUMIÈRE ', '').replace(/^The /, '').replace('Masteri ', hep ? 'M. ' : 'Masteri '),
  bong: [600, 480], gh: [560, 430], toaEco: 'ZR2',
  nha: (hep, tl) => hep ? [1560, [590, 530], [-.2, .68, .72]] : [tl > 1.6 ? 960 : 1010, [590, 560], [-.3, .47, .83]],
  tam: { am: [[560, 560], [650, 575]], nk: [[470, 610], [455, 590]] },
  goc: { ho: [[905, 965, 118], [625, 640, 10]], bien: [[690, 850, 92], [935, 645, 4]] },
  land: ['ho-ngoc-trai', 'bien-ho', 'vincom', 'vinuni'],
  nkz: { s1: 'sap1', s2: 'sap2' },
  marks: ECO => [['Ecopark, cách 3–4 km', ECO[0], ECO[1], 74, 2], ['Hồ Ngọc Trai', 745, 735, 3, 1], ['Biển hồ nước mặn', 958, 650, 3, 1], ['Hồ San Hô', 262, 700], ['Vincom Mega Mall', 1060, 635, 9], ['VinUni', 580, 792, 42, 1], ['Cao tốc Hà Nội – Hải Phòng', 318, 840, 3, 2], ['Đại lộ 52m', 830, 448], ['Đường Lý Thánh Tông', 480, 318], ['TechnoPark', 438, 842, 66], ['Đại Tây Dương', 935, 485], ['Phòng khám Vinmec', 950, 768, 2]],
  matnha: (t, low) => matnha(low),
  async khoinha(t, D, low) { const E = D.env, z = t.z, [f, r] = await dung(z, E.kn[z] || [], low, E.nt[z]), [h, v] = ranh(E.ranh[z]); return [f, r, 7.5, [], h, v]; }
};
