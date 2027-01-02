// Bộ dựng chung của các bản đồ 3D. Phần riêng từng khu (màu, ranh, góc nhìn, chữ) nằm ở khu.js trong thư mục của khu đó.
// Đóng gói từ thư mục gốc, thay N bằng 1, 2 hoặc 3:
// npx esbuild ban-do-ocean-park-1/map.src.js --bundle --minify --format=iife --alias:khu=./ban-do-ocean-park-N/khu.js --outfile=ban-do-ocean-park-N/map.js
import { Scene, PerspectiveCamera, WebGLRenderer, Color, Fog, HemisphereLight, DirectionalLight, Mesh, MeshStandardMaterial, MeshBasicMaterial, Raycaster, Vector2, Vector3, RingGeometry, PlaneGeometry, InstancedMesh, Object3D, Points, PointsMaterial, BufferGeometry, Float32BufferAttribute, AdditiveBlending, ACESFilmicToneMapping, PCFShadowMap } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FL, OX, OY, STYLE, facade, towerGeo, world, balcony, mat } from './scene.js';
import { ECO } from './xungquanh.js';
import { CF } from 'khu';
import { nap, lau, dangLuot } from './nhip.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const vn = (x, d = 1) => x.toFixed(d).replace('.', ',');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPES = CF.TYPES, LOAI = Object.keys(TYPES).filter(k => k !== 'a');
// Khu thấp tầng (th) chỉ có khoảng giá rao, tòa căn hộ có giá trung bình
const dem = L => { const b = L.filter(t => t.th).length, a = L.length - b; return [a || !b ? a + ' tòa' : '', b ? b + ' khu thấp tầng' : ''].filter(Boolean).join(' và '); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const st = { type: 'a', lo: null, hi: null, view: false, vc: [], sel: null, dusk: null };
let D, map = null;

fetch('data.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(async d => {
  D = d; D.by = Object.fromEntries(D.t.map(t => [t.k, t]));
  wire(); update();
  try { map = await build3d(); $('#stage').classList.add('ready'); map.sync(); }
  catch (e) { $('#stage').classList.add('nogl'); $('#stage-msg').textContent = 'Trình duyệt này không mở được bản đồ 3D. Bộ lọc và danh sách tòa bên dưới vẫn dùng bình thường.'; }
  const u = new URLSearchParams(location.search), q = u.get('toa'), g = u.get('goc'); if (q && D.by[q]) select(q, true); if (g && map) map.view(g); else if (q && D.by[q] && map) map.canh(q, u.get('canh'));
}).catch(() => { $('#stage-msg').textContent = 'Chưa tải được dữ liệu bản đồ. Anh/Chị thử tải lại trang, hoặc xem bảng giá theo tòa bên dưới.'; });

const price = t => t.p[st.type];
const filtering = () => st.lo != null || st.hi != null || st.view;
// Đèn: null là tự động (đang lọc thì lên đèn), true/false là khách tự chọn và luôn được ưu tiên
const dusk = () => st.dusk ?? filtering();
const inR = p => (st.lo == null || p >= st.lo) && (st.hi == null || p <= st.hi);
const inK = p => p[1] === 'k' ? (st.lo == null || p[4] >= st.lo) && (st.hi == null || p[3] <= st.hi) : inR(p[0]);
// Hướng nhìn. t.vl là các cảnh thấy từ tòa: [khóa, mức, cách mấy mét, [[các mặt], từ tầng] hoặc câu chữ, điểm đứng xem thử, tầng bắt đầu lộ mặt hồ]
const MAT = ['bắc', 'đông bắc', 'đông', 'đông nam', 'nam', 'tây nam', 'tây', 'tây bắc'], MUC = ['', 'nhìn xa', 'nhìn rõ', 'nhìn gần'], PHU = ['eco', 'boi', 'cv'];
const canhT = (t, c) => t.vl.find(v => v[0] === c), cN = c => D.vc.find(v => v[0] === c);
const gop = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' và ' + a[a.length - 1] : a[0] || '';
const trongCau = n => /^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(n) ? n[0].toLowerCase() + n.slice(1) : n;
const hoa = s => s[0].toUpperCase() + s.slice(1);
const ganC = c => trongCau(cN(c)[2] || cN(c)[1]), tuT = n => n < 5 ? 'gần như mọi tầng' : 'từ khoảng tầng ' + n;
const cachM = m => !m ? '' : m < 15 ? ', ngay sát' : `, cách khoảng ${m < 995 ? Math.round(m / 10) * 10 + ' m' : vn(m / 1000) + ' km'}`;
const nuocTu = n => !n ? '' : '. Từ xa thấy tháp trượt, mái vòm trước; mặt hồ ' + (n > 90 ? 'gần như bị mái nhà phía trước che' : 'chỉ lộ một phần, từ khoảng tầng ' + n);
const taCanh = v => (typeof v[3] === 'string' ? v[3] : v[3].map(([a, n]) => `mặt ${gop(a.map(i => MAT[i]))} ${tuT(n)}`).join('; ')) + cachM(v[2]) + nuocTu(v[5]);
const LICH = ' Lịch bắn pháo hoa đổi theo từng đợt, nên hỏi lại trước khi đi xem.', LUU = { eco: ' Đẹp nhất lúc lên đèn, trời mù thì khó thấy.', phao: LICH, phao2: LICH, phao3: LICH };
// Câu nhắc lịch bắn chỉ hiện ở điểm đầu tiên trong danh sách. Ba điểm bắn pháo hoa: cầu Đông Tây (phao), tháp đồng hồ The Venice (phao2) và giữa lòng đường Vành đai 3.5 trước Vincom (phao3). Ở tháp thì chùm pháo nâng cao thêm 10 đơn vị để nở phía trên đỉnh tháp
const laPhao = c => /^phao\d?$/.test(c), NANG = { phao2: 10 };
// Cảnh thấy không chắc: [nhãn thay cho mức nhìn, câu dặn thêm]
const GHI = { 1: ['qua khe', ' Chỉ thấy qua khe giữa các tòa, chỗ bắn lệch vài chục mét là khuất.'], 2: ['sắp bị che', ' Tòa văn phòng đang xây sát điểm bắn, lên cao là che mất hướng này.'], 3: ['', ' Tòa văn phòng đang xây sát điểm bắn, lên cao là che mặt đông bắc.'] }, mucT = v => v[6] && GHI[v[6]][0] || MUC[v[1]];
// Mặt nào của tòa thấy cùng lúc các cảnh C, từ tầng nào
const tangM = (t, c, i) => { const v = canhT(t, c), g = v && typeof v[3] !== 'string' && v[3].find(g => g[0].includes(i)); return g ? g[1] : 99; };
const cungMat = (t, C) => MAT.map((_, i) => [i, Math.max(...C.map(c => tangM(t, c, i)))]).sort((a, b) => a[1] - b[1]).find(x => x[1] < 99);
const nhieuCanh = t => { const C = t.vl.map(v => v[0]).filter(c => !PHU.includes(c)); return MAT.map((_, i) => { const L = C.filter(c => tangM(t, c, i) < 99); return { i, L, n: Math.max(0, ...L.map(c => tangM(t, c, i))) }; }).sort((a, b) => b.L.length - a.L.length || a.n - b.n)[0]; };
const dep = t => !st.view || (st.vc.length ? st.vc.every(c => canhT(t, c)) : t.vr === 2);
// Phân khu thấp tầng có khoảng hở giữa các loại nhà (ví dụ liền kề 19–22, biệt thự từ 38 tỷ), nên khi xem mọi loại phải dò từng loại chứ không dò khoảng gộp
const THAP = ['lk', 'sh', 'bt'], hopGia = t => { const p = price(t); if (p && t.th && st.type === 'a') return THAP.some(k => t.p[k] && inK(t.p[k])); return p ? inK(p) : st.lo == null && st.hi == null && (!t.th || st.type === 'a'); };
const match = t => hopGia(t) && dep(t);
const nIn = t => t.l.filter(([p, c]) => (st.type === 'a' || String(c) === st.type) && inR(p)).length;
const gon = x => vn(x, x % 1 ? 1 : 0);
const lab = p => p ? p[1] === 'k' ? (p[3] === p[4] ? '' : gon(p[3]) + '–') + gon(p[4]) + ' tỷ' : (p[1] === 'o' ? '' : '≈') + vn(p[0]) + ' tỷ' : 'chưa có giá';
// Khu thấp tầng, khi xem mọi loại: tách nhà ở (liền kề, biệt thự) với shophouse. t.nh đổi chữ "Nhà ở" nơi chỉ có biệt thự thương mại
const doi = t => { const r = L => gon(Math.min(...L.map(q => q[3]))) + '–' + gon(Math.max(...L.map(q => q[4]))), N = [t.p.lk, t.p.bt].filter(Boolean); return [N.length && [t.nh || 'Nhà ở', r(N)], t.p.sh && ['Shop', r([t.p.sh])]].filter(Boolean); };
// Loại nhà đang xem không có ở nơi này (xem shophouse thì ẩn nhãn tòa căn hộ, xem 2PN thì ẩn nhãn khu thấp tầng)
const khac = t => st.type !== 'a' && !t.p[st.type] && ['lk', 'sh', 'bt'].includes(st.type) !== !!t.th || !!t.th && st.type !== 'a' && !t.p[st.type] && !!t.p.a;
const nhan = t => t.th && st.type === 'a' && t.p.a ? doi(t).map(q => q.join(' ')).join(' · ') + ' tỷ' : lab(price(t));
function rangeTxt() { const a = st.lo, b = st.hi, f = x => vn(x, x % 1 ? 1 : 0); return a == null && b == null ? '' : a == null ? `dưới ${f(b)} tỷ` : b == null ? `từ ${f(a)} tỷ` : `${f(a)}–${f(b)} tỷ`; }

function wire() {
  const dl = $('#amdlg'); $('#amx').onclick = () => dl.close(); dl.addEventListener('click', e => { if (e.target === dl) dl.close(); });
  // Trên điện thoại, cú chạm vừa mở hộp sinh thêm một cú bấm: bỏ qua để hộp không đóng ngay
  dl.addEventListener('click', e => { if (performance.now() - dlT < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
  $('#amprev').onclick = () => openAm(amI - 1); $('#amnext').onclick = () => openAm(amI + 1);
  $('#amsee').onclick = () => { dl.close(); $('#stage').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); st.amk = amI; map.mode('am'); map.see(amI); };
  $$('[data-type]').forEach(b => b.onclick = () => { st.type = b.dataset.type; update(); });
  $$('[data-r]').forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') === 'true'; const [a, c] = b.dataset.r.split('-'); st.lo = on || !a ? null : +a; st.hi = on || !c ? null : +c; $('#lo').value = st.lo ?? ''; $('#hi').value = st.hi ?? ''; update(); });
  const num = v => { const x = parseFloat(String(v).replace(',', '.')); return x > 0 ? x : null; };
  const go = () => { st.lo = num($('#lo').value); st.hi = num($('#hi').value); if (st.lo != null && st.hi != null && st.lo > st.hi) [st.lo, st.hi] = [st.hi, st.lo]; update(); };
  let tm; ['lo', 'hi'].forEach(i => $('#' + i).oninput = () => { clearTimeout(tm); tm = setTimeout(go, 350); });
  $('#fview').onchange = e => { st.view = e.target.checked; st.vc = []; update(); };
  $('#vcs').innerHTML = D.vc.map(([k, n, g]) => `<button type="button" class="fc" data-vc="${k}">${esc(g || n)} <small></small></button>`).join('');
  $$('[data-vc]').forEach(b => b.onclick = () => { const k = b.dataset.vc; st.vc = st.vc.includes(k) ? st.vc.filter(c => c !== k) : [...st.vc, k]; update(); });
  $('#reset').onclick = () => { st.type = 'a'; st.lo = st.hi = st.dusk = null; st.view = false; st.vc = []; $('#lo').value = $('#hi').value = ''; $('#fview').checked = false; update(); map && map.home(); };
  document.addEventListener('click', e => {
    const im = e.target.closest('[data-am]'); if (im) { openAm(+im.dataset.am); return; }
    const b = e.target.closest('[data-toa]'); if (b) { if ($('#amdlg').open) $('#amdlg').close(); e.preventDefault(); select(b.dataset.toa, true); if (b.closest('.belowmap')) $('#ban-do').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    const v = e.target.closest('[data-goc]'); if (v && map) { map.view(v.dataset.goc); const r = $('#stage').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) $('#stage').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); return; }
    const c = e.target.closest('[data-canh]'); if (c && map) { if (c.dataset.tu !== st.sel) select(c.dataset.tu, false); map.canh(c.dataset.tu, c.dataset.canh); const r = $('#stage').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) $('#stage').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); return; }
    // Thẻ hướng nhìn bên dưới: lọc sẵn mọi nơi thấy cảnh đó rồi đưa khách lên bản đồ
    const lc = e.target.closest('[data-loc]'); if (lc) { st.view = true; st.vc = [lc.dataset.loc]; $('#fview').checked = true; if (st.sel) st.sel = null; update(); map && map.home(); $('#ban-do').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    const t = e.target.closest('[data-settype]'); if (t) { st.type = t.dataset.settype; update(); return; }
    const xe = e.target.closest('[data-xe]'); if (xe) { openAm(+xe.dataset.xe); return; }
    const a = e.target.closest('[data-ask]'); if (a) { const g = document.querySelector('[name="ghi-chu"]'); if (g) g.value = 'Quan tâm ' + (D.by[a.dataset.ask].th ? '' : 'tòa ') + D.by[a.dataset.ask].n + (rangeTxt() ? ', tầm tiền ' + rangeTxt() : '') + (st.type !== 'a' ? ', ' + TYPES[st.type] : ''); }
    if (e.target.closest('#pclose')) { st.sel = null; panel(); map && map.sync(); if (matchMedia('(max-width: 1000px)').matches) $('#stage').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }
  });
  $('#mini').onclick = () => $('#panel').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function update() {
  $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === st.type));
  $$('[data-r]').forEach(b => { const [a, c] = b.dataset.r.split('-'); b.setAttribute('aria-pressed', (a ? +a : null) === st.lo && (c ? +c : null) === st.hi); });
  const gt = t => { const p = price(t); return p ? p[1] === 'k' ? p[3] : p[0] : 99; }, gan = t => Math.min(...st.vc.map(c => canhT(t, c)[1])) + (st.vc.length > 1 && cungMat(t, st.vc) ? 9 : 0), m = D.t.filter(match).sort((a, b) => (st.vc.length ? gan(b) - gan(a) : 0) || gt(a) - gt(b));
  // Nút chọn cảnh: mỗi nút ghi số nơi còn lại nếu chọn thêm cảnh đó
  $('#fvc').hidden = !st.view;
  if (st.view) $$('[data-vc]').forEach(b => { const k = b.dataset.vc, on = st.vc.includes(k), C = on ? st.vc : [...st.vc, k], n = D.t.filter(t => hopGia(t) && C.every(c => canhT(t, c))).length; b.setAttribute('aria-pressed', on); b.disabled = !n && !on; b.lastElementChild.textContent = n; });
  const f = filtering(), r = rangeTxt(); if (f && (st.nk || st.am) && map) map.mode('apt');
  const co = D.t.filter(t => t.p[st.type] || st.type === 'a'); $('#count').innerHTML = f ? `<b>${CF.khu2 ? dem(m) : m.length + '/' + D.t.length + ' tòa'}</b> phù hợp: ${[r && CF.gia + ' ' + TYPES[st.type] + ' ' + r, st.vc.length ? 'nhìn ra ' + gop(st.vc.map(ganC)) : st.view && 'có mặt nhìn gần hoặc nhìn rõ cảnh đẹp'].filter(Boolean).join(', ')}${st.view && !st.vc.length ? '. Chọn cảnh ở trên để lọc kỹ hơn, tính cả nơi nhìn xa.' : ''}` : `<b>${dem(CF.khu2 ? co : D.t)}</b>, đang xem ${CF.gia} ${TYPES[st.type]}`;
  // Gợi ý loại căn khác khi tầm tiền chưa khớp giá trung bình
  let h = '';
  if (r && m.length < 8) {
    const o = LOAI.filter(k => k !== st.type).map(k => [k, D.t.filter(t => t.p[k] && inK(t.p[k]) && dep(t)).length]).filter(x => x[1]);
    if (o.length) h = (m.length ? 'Muốn thêm lựa chọn? ' : `Không ${CF.dv} nào có ${CF.gia} ${TYPES[st.type]} ${r}. `) + `Với tầm này, thử xem: ${o.map(([k, n]) => `<button type="button" class="lk" data-settype="${k}">${TYPES[k]} (${n} ${CF.dv})</button>`).join(' ')}`;
    else if (!m.length) h = 'Chưa có tòa nào khớp. Anh/Chị nới khoảng giá hoặc bỏ lọc hướng nhìn.';
  }
  $('#hint').innerHTML = h; $('#hint').hidden = !h;
  $('#list').innerHTML = f ? m.map(t => { const p = price(t), n = r ? nIn(t) : 0; return `<li><button type="button" data-toa="${t.k}"><b>${esc(t.n)}</b><span class="lp">${nhan(t)}</span><small>${esc(D.z[t.z].e || D.z[t.z].n)}${r ? ` · ${t.l.length ? n + ' tin rao trong tầm' : p && p[1] === 'k' ? 'khoảng tham khảo' : 'chưa có tin riêng'}` : ''}</small>${st.view ? `<small class="lv">${esc(canhDs(t))}</small>` : ''}</button></li>`; }).join('') : '';
  $('#listbox h2').textContent = `${CF.khu2 ? 'Nơi' : 'Tòa'} phù hợp, ${st.vc.length ? 'nhìn gần xếp trước' : 'giá từ thấp đến cao'}`;
  $('#listbox').hidden = !f || !m.length;
  panel(); map && map.sync();
}

// Dòng hướng nhìn trong danh sách kết quả
function canhDs(t) {
  if (st.vc.length > 1) { const g = cungMat(t, st.vc); return g ? `Mặt ${MAT[g[0]]} thấy cả ${st.vc.length} cảnh, ${tuT(g[1])}` : t.th ? 'Mỗi cảnh ở một dãy khác nhau' : 'Mỗi cảnh ở một mặt khác nhau của tòa'; }
  const v = st.vc.length && canhT(t, st.vc[0]); if (v) return hoa((v[1] ? mucT(v) + ', ' : '') + taCanh(v));
  return 'Thấy ' + gop(t.vl.filter(v => v[1] > 1 && !PHU.includes(v[0])).map(v => ganC(v[0])));
}

function select(k, fly) { st.sel = k; panel(); if (map) { map.sync(); fly && map.fly(k); } }

function panel() {
  const el = $('#panel'), t = D.by[st.sel], mini = $('#mini');
  mini.hidden = !t; el.parentNode.classList.toggle('co-toa', !!t);
  if (!t) { el.innerHTML = $('#ptpl').innerHTML; return; }
  const z = D.z[t.z], p = price(t);
  mini.innerHTML = `<b>${esc(t.n)}</b> ${nhan(t).split(' · ').map(x => `<i>${x}</i>`).join(' · ')} <span>Xem ưu, nhược điểm ↓</span>`;
  const sib = CF.chung(z);
  const row = (k, n) => { const q = t.p[k]; if (!q) return `<tr><th>${n}</th><td colspan="2">Chưa có dữ liệu</td></tr>`;
    if (q[1] === 'k') return `<tr${k === st.type ? ' class="on"' : ''}><th>${n}</th><td><b>${lab(q)}</b></td><td><small>${esc(q[5] || 'khoảng tham khảo')}</small></td></tr>`;
    return `<tr${k === st.type ? ' class="on"' : ''}><th>${n}</th><td><b>${lab(q)}</b></td><td>${vn(q[3]) === vn(q[4]) ? vn(q[3]) : vn(q[3]) + '–' + vn(q[4])} tỷ<small>${q[1] === 'o' ? q[2] + ' tin của tòa' : q[2] + ' tin ' + sib}</small></td></tr>`; };
  // Khu thấp tầng: khoảng giá rao từng loại, kèm số tin và thời điểm
  const rowK = (k, n) => { const q = t.p[k]; return q ? `<tr${k === st.type ? ' class="on"' : ''}><th>${n}</th><td colspan="2"><b>${lab(q)}</b><small>${esc(q[5] || '')}</small></td></tr>` : ''; };
  const ul = a => '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
  const dv = m => Math.max(1, Math.round(m * 75 / 1000 / 20 * 60));
  const w = Object.entries(t.w).sort((a, b) => a[1] - b[1]).map(([n, m]) => `<li><span>${n}</span><b>${m <= 15 ? `${m} phút đi bộ` : `${dv(m)} phút đi xe`}</b></li>`).join('');
  const q = t.th ? null : nhieuCanh(t), nc = q && q.L.length > 1 ? `Mặt ${MAT[q.i]}, ${tuT(q.n)}, thấy cùng lúc ${esc(gop(q.L.map(ganC)))}.` : '';
  const own = t.p.a && t.p.a[1] === 'o', xe = D.am.map((q, i) => [i, q.xe && !q.cho ? phut(t, q) : 1e9]).sort((a, b) => a[1] - b[1])[0];
  el.innerHTML = `<div class="ph1"><div><p class="eyebrow">${esc(z.e || z.n)}</p><h2>${esc(t.n)}</h2></div><button type="button" id="pclose" aria-label="Đóng">×</button></div>
  <p class="pmeta">${t.mo ? esc(t.mo) : `${t.f} tầng${t.u ? ` · ${t.u.toLocaleString('vi-VN')} căn` : ''}`} · ${esc(z.h)}</p>
  ${t.ap ? `<p class="warn">${esc(typeof t.ap === 'string' ? t.ap : 'Vị trí tòa này trên bản đồ là gần đúng: tài liệu em có chỉ rõ lô đất, chưa rõ tòa nào đứng trước, tòa nào đứng sau.')}</p>` : ''}
  ${t.th ? `<table class="ptab ptk"><caption>Khoảng ${CF.gia}</caption><tbody>${CF.HANGTT.map(r => rowK(...r)).join('')}</tbody></table>` : `<table class="ptab"><caption>${t.p.a && t.p.a[1] === 'k' ? 'Mức giá dự kiến' : 'Giá rao trung bình'}</caption><tbody>${CF.HANG.map(r => row(...r)).join('')}</tbody></table>`}
  ${z.gia ? `<p class="warn">${esc(z.gia)}</p>` : own || t.th ? '' : !t.p.a ? '<p class="warn">Chủ đầu tư chưa công bố tên tòa này nên em chưa gắn giá.</p>' : `<p class="warn">Dấu ≈: tòa này quá ít tin rao nên dùng số của ${sib}.</p>`}
  <h3>${t.th ? 'Vị trí' : 'Hướng nhìn'} ${t.vr === 2 ? '<span class="tag2">Hướng đẹp</span>' : ''}</h3><p>${esc(t.v)}${t.th ? '' : ` <small>${t.vs === 'r' ? 'Theo ghi chú trong tin rao.' : 'Suy từ vị trí trên bản đồ, chưa kiểm tại căn.'}</small>`}</p>
  ${t.vl.length ? `<h3>Cảnh nhìn thấy${t.th ? '' : ', theo mặt và tầng'}</h3>${nc ? `<p class="nc">${nc}</p>` : ''}<ul class="vls">${t.vl.map((v, i) => `<li><b>${esc(cN(v[0])[1])}</b>${v[1] ? ` <span class="muc m${v[1]}">${mucT(v)}</span>` : ''}<span class="vx">${esc(hoa(taCanh(v)))}.${v[6] ? GHI[v[6]][1] : ''}${laPhao(v[0]) && t.vl.slice(0, i).some(u => laPhao(u[0])) ? '' : LUU[v[0]] || ''}${v[4] ? ` <button type="button" class="lk" data-canh="${v[0]}" data-tu="${t.k}" aria-label="Xem thử từ ban công: ${esc(cN(v[0])[1])}">Xem thử</button>` : ''}</span></li>`).join('')}</ul><p class="tiny">Em tính từ vị trí và chiều cao nhà trên bản đồ, có thể lệch vài tầng. Cây lớn hoặc nhà xây sau có thể che bớt, nên lên đúng căn để xem.</p>` : ''}
  <h3>Vì sao có giá này</h3><p>${esc(z.why)}</p>
  <div class="pc"><div class="pro"><h3>Ưu điểm</h3>${ul(z.pro)}</div><div class="con"><h3>Nhược điểm</h3>${ul(z.con)}</div></div>
  <h3>Chỗ để ô tô</h3><p class="oto">${z.xe ? esc(z.xe) : `${z.ham ? `<b>${z.ham} tầng hầm.</b>` : '<b>Em chưa có tài liệu ghi số tầng hầm.</b>'} Nhà để xe nhiều tầng gần nhất: <button type="button" class="lk" data-xe="${xe[0]}">${esc(D.am[xe[0]].n)}</button>, khoảng ${xe[1]} phút đi bộ. ${z.ham === 1 ? 'Nhà có ô tô nên hỏi ban quản lý còn suất gửi tháng không, rồi mới đặt cọc.' : 'Suất gửi tháng và mức phí cần hỏi ban quản lý tại thời điểm mua.'}${z.xeq ? ' ' + esc(z.xeq) : ''}`}</p>
  <h3>Cư dân được dùng</h3>${ul(z.am)}
  <h3>Đi lại trong khu</h3><ul class="walk">${w}</ul><p class="tiny">Ước tính từ bản đồ: đi bộ 4,5 km/giờ, xe 20 km/giờ, chưa tính thời gian chờ thang máy và gửi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">Hỏi căn ${t.th ? '' : 'tòa '}${esc(t.n)}</a>${z.u ? `<a class="btn btn-ghost" href="${z.u}">Trang ${esc(z.n)}</a>` : ''}</div>`;
  el.scrollTop = 0;
}

// Phút đi bộ ước tính: đường chim bay nhân 1,35, tỷ lệ 2,95 m mỗi đơn vị bản vẽ, 75 m mỗi phút
const phut = (t, q) => Math.max(1, Math.round(Math.hypot(t.c[0] - q.x, t.c[1] - q.y) * 2.95 * 1.35 / 75));
const amWalk = q => D.t.map(t => [t, phut(t, q)]).sort((a, b) => a[1] - b[1]).slice(0, 4);
let amI = 0, dlT = -999;
const ANH = '.webp?v=2'; // đổi ảnh tiện ích thì tăng số này, kèm số ở các index.html, vì máy khách giữ ảnh cũ 7 ngày
function openAm(i) {
  amI = (i + D.am.length) % D.am.length; const q = D.am[amI], d = $('#amdlg');
  $('#amimg').src = `ti/${q.k}${ANH}`; $('#amimg').alt = q.n; $('#amname').textContent = q.n; $('#amkind').textContent = { c: 'Ảnh chụp', p: 'Ảnh phối cảnh', m: 'Ảnh minh họa', b: 'Hình dựng trên bản đồ này' }[q.l] + (q.ng ? ' · ' + q.ng : ''); $('#amtext').textContent = q.d;
  $('#amnear').innerHTML = amWalk(q).map(([t, m]) => `<button type="button" class="fc" data-toa="${t.k}">${esc(t.s || t.n)} <small>${m} phút</small></button>`).join('');
  $('#amsee').hidden = !map; if (!d.open) d.showModal(); d.scrollTop = 0;
}
async function build3d() {
  const box = $('#stage'), cv = $('#gl'), LB = $('#labels'), lines = $('#lines');
  const low = box.clientWidth < 700 || matchMedia('(pointer: coarse)').matches;
  const R = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio || 1, low ? 1.75 : 2); R.setPixelRatio(dpr); R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.06;
  R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
  const S = new Scene(), cam = new PerspectiveCamera(34, 1, 6, 9500);
  S.fog = new Fog(0xdfe8e6, 1100, 4700);
  const hemi = new HemisphereLight(0xcfe3f5, 0x8c9270, 1), sun = new DirectionalLight(0xffe6bf, 3.6); sun.position.set(-560, 470, 330); sun.castShadow = true;
  { const c = sun.shadow.camera; [c.right, c.top] = CF.bong; c.left = -c.right; c.bottom = -c.top; c.near = 50; c.far = 1700; sun.shadow.mapSize.setScalar(low ? 2048 : 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = .9; } S.add(hemi, sun);
  const P = (x, y, h = 0) => new Vector3(x - OX, h, y - OY);
  await nap(); const env = await world(S, R, D, low), T = {}, hits = [], flatten = [], FX = {}, bg = balcony(), hp = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), o3 = new Object3D();
  const vm = new MeshBasicMaterial({ color: 0xd64545, side: 2, transparent: true, opacity: .9 });
  for (const t of D.t) {
    if (!FX[t.z] || t.th || lau()) await nap();
    const fx = FX[t.z] || (FX[t.z] = t.th ? CF.matnha(t, low) : await facade(STYLE[t.z], t.z === 'lop', low)), [gf, gr, H, B, gh, gv] = t.th ? await CF.khoinha(t, D, low) : towerGeo(t);
    const m = mat(low, { map: fx.map, roughnessMap: fx.rough, roughness: 1, metalness: .05, vertexColors: true, emissive: 0xffffff, emissiveMap: fx.dim, emissiveIntensity: 0 }), top = mat(low, { vertexColors: true, roughness: .85, emissive: 0xffa93a, emissiveIntensity: 0 });
    [[gf, m], [gr, top]].forEach(([g, k]) => { const e = new Mesh(g, k); e.castShadow = e.receiveShadow = true; e.userData.k = t.k; S.add(e); if (!t.th) { hits.push(e); flatten.push(e); } });
    // Khu thấp tầng: bấm vào đâu trong ranh cũng chọn được; khi chọn thì viền ranh sáng lên
    let vien = null; if (t.th) { const e = new Mesh(gh, vm); e.visible = false; e.userData.k = t.k; S.add(e); hits.push(e); vien = new Mesh(gv, vm); vien.visible = false; S.add(vien); }
    // Ban công nổi: chỉ dựng trên máy tính, điện thoại dùng ban công vẽ sẵn trên mặt tòa
    const bm = mat(low, { color: STYLE[t.z][3], vertexColors: true, roughness: .8, emissive: 0xffa93a, emissiveIntensity: 0 });
    if (!low && !t.th) { const I = new InstancedMesh(bg, bm, B.length / 6); for (let i = 0; i < B.length; i += 6) { o3.position.set(B[i], B[i + 1], B[i + 2]); o3.rotation.y = -B[i + 3] + (B[i + 4] < 0 ? Math.PI : 0); o3.scale.set(B[i + 5], FL, .95); o3.updateMatrix(); I.setMatrixAt(i / 6, o3.matrix); } I.receiveShadow = true; S.add(I); flatten.push(I); }
    const halo = new Mesh(hp, new MeshBasicMaterial({ map: env.halo, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, fog: false })); halo.position.set(t.c[0] - OX, .9, t.c[1] - OY); halo.scale.set(78, 1, 78); halo.renderOrder = 5; halo.visible = false; S.add(halo);
    const e = document.createElement('button'); e.type = 'button'; e.className = 'gtag'; e.tabIndex = -1; e.dataset.toa = t.k; LB.appendChild(e);
    T[t.k] = { t, m, top, bm, bc: new Color(STYLE[t.z][3]), halo, fx, e, vien, a: P(t.c[0], t.c[1], H + 7), hy: H, cur: 0, dim: 0, w: 0 };
  }
  await nap();
  const ring = new Mesh(new RingGeometry(24, 28, 48), vm); ring.rotation.x = -Math.PI / 2; ring.visible = false; S.add(ring); let vong = false;
  // Địa danh
  const marks = CF.marks(ECO).map(([n, x, y, h = 3, k = 0]) => { const e = document.createElement('span'); e.className = 'mk'; e.textContent = n; LB.appendChild(e); return { e, n, k, a: P(x, y, h) }; });
  // Góc nhìn từ ban công (canh): nhãn của cảnh đang xem, dòng cho biết đang đứng ở đâu, và vài chùm pháo hoa minh họa cao 70–120 m
  const mc = { e: document.createElement('span'), n: '', k: 3, a: new Vector3() }; mc.e.className = 'mk mkc'; LB.appendChild(mc.e); marks.push(mc);
  const cap = $('#cap'); let canhK = null, canhT0 = null;
  const fw = (() => { const p = [], c = [], q = new Color(), n = 52; [[-27, 27, 4, 0xffc45a], [-10, 39, -6, 0xff6a5c], [8, 30, 6, 0x6fcbff], [25, 37, -3, 0xffe7a0], [0, 21, 9, 0xc98bff]].forEach(([x, h, z, m], k) => { const r = 9 + k % 3 * 2.4; for (let i = 0; i < n; i++) { const u = 1 - 2 * (i + .5) / n, a = i * 2.39996, w = Math.sqrt(1 - u * u); for (let j = 3; j < 10; j++) { const f = j / 9; p.push(x + Math.cos(a) * w * r * f, h + u * r * f - f * f * 2, z + Math.sin(a) * w * r * f); q.set(m).multiplyScalar(.2 + f * .8); c.push(q.r, q.g, q.b); } } });
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('color', new Float32BufferAttribute(c, 3));
    const e = new Points(g, new PointsMaterial({ size: 2.1, map: env.halo, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false })); e.visible = false; e.frustumCulled = false; e.renderOrder = 6; S.add(e); return e; })();

  await nap();
  // Tiện ích: ảnh có tên, dây chỉ xuống vị trí. Vị trí đọc từ bản đồ tiện ích của dự án
  const AM = D.am.map((q, i) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'am'; e.tabIndex = -1; e.innerHTML = `<img src="ti/${q.k}-nho${ANH}" width="228" height="152" alt="" decoding="async"><span>${esc(q.n)}</span>`; e.onclick = () => openAm(i); LB.appendChild(e); return { e, q, a: P(q.x, q.y, q.h) }; });
  // Tên hạng mục nội khu, chỉ hiện ở chế độ Nội khu khi đã lại gần
  const NK = D.env.nk.filter(q => q[6]).map(q => { const e = document.createElement('span'); e.className = 'nk nk-' + ({ ten: 's', bad: 's', bas: 's', foot: 's', gym: 's', pool: 'w', poolr: 'w', pond: 'w', splash: 'w', jap: 'g', yoga: 'g', play: 'k', gard: 'g', lawn: 'g', gazebo: 'g', petal: 'g', bbq: 'k' }[q[0]] || 'p'); e.textContent = q[6]; LB.appendChild(e); return { e, z: CF.nkz[q[7]] || q[7], a: P(q[1], q[2], { light: 13, clock: 15, eiffel: 13 }[q[0]] || 3.5) }; });
  // Nhà xe nổi: biển P hiện ở mọi chế độ, bấm vào xem ảnh và mô tả
  const XE = D.am.map((q, i) => ({ q, i })).filter(o => o.q.xe).map(({ q, i }) => { const e = document.createElement('button'); e.type = 'button'; e.className = q.cho ? 'xe cho' : 'xe'; e.tabIndex = -1; e.innerHTML = `<b>P</b><span>${esc(q.n)}</span>`; e.setAttribute('aria-label', q.n); e.title = q.n; e.onclick = () => openAm(i); LB.appendChild(e); return { e, q, a: P(q.x, q.y, q.h) }; });
  await nap();
  const C = new OrbitControls(cam, cv);
  // Điện thoại: vuốt dọc một ngón thì cuộn trang, vuốt ngang thì xoay bản đồ, hai ngón để phóng to và di chuyển
  cv.style.touchAction = 'pan-y'; let chum = 0; cv.addEventListener('touchend', () => { chum = 0; });
  cv.addEventListener('touchmove', e => { if (e.touches.length < 2) return; if (e.cancelable) e.preventDefault(); if (!canhK) return; const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (chum) ong(chum / d); chum = d; }, { passive: false });
  cv.addEventListener('pointercancel', () => { dn = null; C.enableDamping = false; C.update(); C.enableDamping = !reduce; });
  C.enableDamping = !reduce; C.dampingFactor = low ? .09 : .12; const XOAY = C.rotateSpeed = low ? .75 : 1; C.maxPolarAngle = 1.5; C.minPolarAngle = .12; C.minDistance = 130; C.maxDistance = 1900; C.enableZoom = true; C.zoomSpeed = .9;
  // Con lăn chỉ phóng to sau khi khách đã bấm vào bản đồ, để không chặn cuộn trang
  let armed = false; cv.addEventListener('pointerdown', () => { armed = true; }); box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') armed = false; });
  cv.addEventListener('wheel', e => { const on = armed || e.ctrlKey; if (canhK && on) { e.preventDefault(); ong(e.deltaY > 0 ? 1.07 : .93); } if (canhK || !on) e.stopImmediatePropagation(); }, { capture: true, passive: false });
  let cut = 0, W = 0, Hh = 0, RM = 0, dirty = true, mode = 0, anim = null, lt = 0;
  const homeView = () => { const [d, t0, v] = CF.nha(W < 700, W / Hh), t = P(...t0); return [t.clone().add(new Vector3(...v).multiplyScalar(d)), t]; };
  const GH = [130, 1.5], gioi = l => { [C.minDistance, C.maxPolarAngle] = l; }, mo = f => { if (f !== cam.fov) { cam.fov = f; cam.updateProjectionMatrix(); } };
  // f là độ mở ống kính, l là [khoảng cách gần nhất, góc thấp nhất]: góc nhìn từ ban công cần mở rộng hơn và nhìn ngang hơn góc từ trên cao
  // Đứng ở ban công: điểm ngắm nằm sát mắt nên kéo là quay đầu nhìn quanh, không trôi khỏi tòa. goc là khoảng quay được, tới sát tường thì dừng
  let goc = [0, 0], chieu = -1; const toc = () => { C.rotateSpeed = -cam.fov / 250; }, ong = f => { mo(Math.max(16, Math.min(72, cam.fov * f))); toc(); dirty = true; }, tamN = n => { cam.near = n; cam.updateProjectionMatrix(); };
  // (khoảng cách ngắm để hở từ .09 tới .11: khóa cứng một số thì sai số làm tròn khiến bản đồ vẽ lại liên tục, hao pin)
  const dung = () => { const d = C.target.clone().sub(cam.position).setLength(.1); C.target.copy(cam.position).add(d); C.minDistance = .09; C.maxDistance = .11; C.minPolarAngle = .5; C.maxPolarAngle = 2.1; [C.minAzimuthAngle, C.maxAzimuthAngle] = goc; C.enablePan = false; toc(); tamN(1.5); dirty = true; };
  const roi = () => { if (C.maxDistance > 1) return; const d = C.target.clone().sub(cam.position).setLength(150); C.target.copy(cam.position).add(d); C.maxDistance = 1900; C.minPolarAngle = .12; C.minAzimuthAngle = -Infinity; C.maxAzimuthAngle = Infinity; C.enablePan = true; C.rotateSpeed = XOAY; tamN(6); };
  const quay = () => { const d = C.target.clone().sub(cam.position).normalize(), [a, b] = goc, m = (a + b) / 2, g = Math.atan2(-d.x, -d.z) - m, c = m + Math.atan2(Math.sin(g), Math.cos(g)), h = Math.hypot(d.x, d.z); if (c + chieu * .2 < a || c + chieu * .2 > b) chieu = -chieu; const n = Math.max(a, Math.min(b, c + chieu * Math.PI / 4)); go(cam.position.clone(), cam.position.clone().add(new Vector3(-Math.sin(n) * h, d.y, -Math.cos(n) * h).multiplyScalar(150)), cam.fov, BC); };
  const BC = [20, 2.1], go = (p, t, f = 34, l) => { roi(); if (!l) canhK = null; l = l || GH; if (reduce) { gioi(l); mo(f); cam.position.copy(p); C.target.copy(t); C.update(); if (l === BC) dung(); dirty = true; return; } if (l[0] < C.minDistance) gioi(l); anim = { t0: performance.now(), a: cam.position.clone(), b: p, c: C.target.clone(), d: t, f: [cam.fov, f], l }; dirty = true; };
  const size = () => { const r = box.getBoundingClientRect(); if (!r.width) return; const first = !W; W = r.width; Hh = r.height;
    // Màn hình rộng: cụm nút Facebook, Zalo, Gọi nằm đè mép phải bản đồ, nhãn dự án lùi vào để không bị che giá
    const q = innerWidth > 1000 && $('.qc-dock')?.getBoundingClientRect(); RM = q && q.width ? Math.max(0, r.right - q.left + 8) : 0;
    R.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); if (first) { const [p, t] = homeView(); cam.position.copy(p); C.target.copy(t); C.update(); } dirty = true; };
  new ResizeObserver(size).observe(box); size();
  C.addEventListener('change', () => { dirty = true; const t = C.target; const [gx, gz] = CF.gh; t.x = Math.max(-gx, Math.min(gx, t.x)); t.z = Math.max(-gz, Math.min(gz, t.z)); });
  C.addEventListener('start', () => { if (canhK) { if (anim) { cam.position.copy(anim.b); C.target.copy(anim.d); mo(anim.f[1]); anim = null; dung(); } return; } anim = null; pano = false; });
  C.addEventListener('end', () => { const g = G[focus]; if (g && (Math.hypot(C.target.x - g.a.x, C.target.z - g.a.z) > g.r * 1.7 + 20 || cam.position.distanceTo(C.target) > 760)) { focus = null; dirty = true; } });
  if (low) LB.classList.add('touch');
  const onTag = e => { if (!low) return null; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let b = null; for (const q of shown) if (q.e.onclick || q.e.dataset.toa) { const px = q.x - 5, py = q.y - 5; if (x >= px && x <= px + q.w + 10 && y >= py && y <= py + q.h + 10) { const d = Math.hypot(x - q.x - q.w / 2, y - q.y - q.h / 2); if (!b || d < b.d) b = { e: q.e, d }; } } return b && b.e; };
  const ray = new Raycaster(), v2 = new Vector2(); let dn = null;
  const pick = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(hits)[0]; return h && h.object.userData.k; };
  cv.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]);
  cv.addEventListener('pointerup', e => { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < (low ? 10 : 6)) { const g = onTag(e); if (g) { dlT = performance.now(); g.click(); dn = null; return; } const k = pick(e); if (k) select(k, false); } dn = null; });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) cv.style.cursor = pick(e) ? 'pointer' : 'grab'; });
  const zoom = f => { if (canhK) { ong(f); return; } const o = cam.position.clone().sub(C.target).multiplyScalar(f); const L = o.length(); o.setLength(Math.max(C.minDistance, Math.min(C.maxDistance, L))); pano = false; go(C.target.clone().add(o), C.target.clone()); };
  $('#zin').onclick = () => zoom(.7); $('#zout').onclick = () => zoom(1.4);
  $('#rot').onclick = () => { if (canhK) { if (!anim) quay(); return; } const o = cam.position.clone().sub(C.target).applyAxisAngle(new Vector3(0, 1, 0), Math.PI / 4); pano = false; go(C.target.clone().add(o), C.target.clone()); };
  $('#capx').onclick = () => map.fly(canhT0);
  $('#sun').onclick = () => { const v = !dusk(); auto = false; st.dusk = v === filtering() ? null : v; map && map.sync(); };
  $('#apt').onclick = () => map.mode('apt'); $('#amb').onclick = () => { st.amk = null; map.mode('am'); }; $('#nkb').onclick = () => map.mode('nk');
  $('#home').onclick = () => { focus = null; pano = false; unlit(); const [p, t] = homeView(); go(p, t); };

  await nap();
  const fd = new Color(0xdbe5e8), fn = new Color(0x1b2b50), sd = new Color(0xffdfb4), sn = new Color(0x9db4ff), hd = new Color(0xd6e6f5), hn = new Color(0x7488b4), cw = new Color(0xffffff), cd = new Color(0x5b5f80), cs = new Color(0xffd9c4);
  // Nhìn toàn khu thì gộp nhãn theo dự án, lại gần mới hiện từng tòa
  const G = {}; Object.values(T).forEach(o => { const g = G[o.t.z] || (G[o.t.z] = { z: o.t.z, L: [], a: new Vector3() }); g.L.push(o); });
  Object.values(G).forEach(g => { g.L.forEach(o => g.a.add(o.a)); g.a.divideScalar(g.L.length); g.r = Math.max(26, ...g.L.map(o => Math.hypot(o.a.x - g.a.x, o.a.z - g.a.z) + (o.t.r || 12))); g.hy = Math.max(...g.L.map(o => o.hy));  g.a.y = g.hy + 7; const e = g.e = document.createElement('button'); e.type = 'button'; e.className = 'gz'; e.tabIndex = -1; LB.appendChild(e); e.onclick = () => { if (g.L[0].t.th && !st.nk) { focus = g.z; select(g.L[0].t.k, true); return; } focus = g.z; const d = steep(st.nk || st.am ? 1.15 : .8).setLength(st.nk ? Math.min(W < 700 ? 480 : 340, Math.max(150, g.r * (W < 700 ? 5.4 : 3.9))) : W < 700 ? 600 : 500), t = g.a.clone(); t.y = st.nk ? 0 : 20; go(t.clone().add(d), t); }; });
  // Nâng góc nhìn để thấy sân trong giữa các tòa: k là tỷ lệ cao trên xa
  const steep = k => { const d = cam.position.clone().sub(C.target), f = Math.hypot(d.x, d.z) || 1; d.y = Math.max(d.y, f * k); return d; };
  // Đèn do góc nhìn Ecopark tự bật thì tự tắt khi rời góc đó; khách tự bấm thì giữ nguyên
  let auto = false; const unlit = () => { if (auto) { auto = false; st.dusk = null; map.sync(); } };
  let focus = null, pano = false; const grid = (os, ds) => os.flatMap(o => ds.map(d => [d, o])).sort((a, b) => Math.hypot(a[0], a[1] * 1.2) - Math.hypot(b[0], b[1] * 1.2)), CLOSE = [[0, 6], [0, 24], [0, 42], [0, 60]], NEAR = grid([-26, -14, -5, 4, 14, 24, 34], [0, -14, 14, -26, 26, -38, 38]), WIDE = grid([6, 28, 50, 72, 94, 116], [0, -40, 40, -80, 80]);
  const SPOT = []; for (const o of [6, 24, 42, 60, 80, 105, 130]) for (const d of [0, -35, 35, -65, 65, -95, 95]) SPOT.push([d, o]); for (const o of [-14, -36]) for (const d of [-60, 60, -95, 95]) SPOT.push([d, o]); SPOT.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])); for (const d of [-140, 140, -185, 185]) for (const o of [0, 30, 60, -30]) SPOT.push([d, o]); for (const o of [-16, -38, -60]) for (const d of [0, 30, -30, 55, -55, 80, -80, 110, -110]) SPOT.push([d, o]); for (const o of [-90, -115, -140]) for (const d of [0, 45, -45, 90, -90]) SPOT.push([d, o]);
  const shown = [], pos = (e, x, y, a, ax, ay, w, h) => { e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; shown.push({ e, x, y, a, dx: x - ax, dy: y - ay, w, h }); }, show = (e, on) => { if (e._v !== on) { e._v = on; e.style.visibility = on ? 'visible' : 'hidden'; } };
  const vq = new Vector3();
  function slide() {
    for (const q of shown) { vq.copy(q.a).project(cam); q.x = (vq.x + 1) / 2 * W + q.dx; q.y = (1 - vq.y) / 2 * Hh + q.dy; const on = vq.z < 1 && q.x > -q.w * .5 && q.x < W - q.w * .5 && q.y > (W < 700 ? 58 : 0) && q.y < Hh - 8; show(q.e, on); if (on) q.e.style.transform = `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0)`; }
  }
  // Ghim ảnh: đủ chỗ thì ảnh kèm tên, chật thì ảnh nhỏ, chật nữa thì chấm tròn; phóng to sẽ hiện dần
  const LAND = CF.land;
  const ctlW = $('.mctl').offsetWidth + 22;
  function labels() {
    shown.length = 0;
    let path = ''; const v = new Vector3(), used = [[0, 0, W <= 700 ? W : ctlW, 62]], put = (x0, y0, x1, y1) => used.some(u => x0 < u[2] && x1 > u[0] && y0 < u[3] && y1 > u[1]) ? false : (used.push([x0, y0, x1, y1]), true);
    const am = () => {
      const nar = W < 700, D1 = nar ? 40 : 58, D2 = nar ? 26 : 34, TW = nar ? 76 : 96, TH2 = nar ? 23 : 27;
      const L = st.amk == null ? AM : [AM[st.amk], ...AM.filter((_, i) => i !== st.amk)], todo = [];
      for (const m of L) { m.on = false; if (!st.am) { show(m.e, false); continue; }
        v.copy(m.a).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh; if (v.z > 1 || x < 14 || x > W - 14 || y < 60 || y > Hh - 6) { show(m.e, false); continue; } todo.push([m, x, y]); }
      const lv = (m, x, y, k) => { const w = k === 1 ? TW : k === 2 ? D2 : 14, up = k === 1 ? D1 + 7 : k === 2 ? D2 + 6 : 7, h = k === 1 ? up + TH2 : k === 2 ? up : 14; if (k === 1 && (x < w / 2 || x > W - w / 2 || y + TH2 > Hh)) return false; if (k < 3 && !LAND.includes(m.q.k) && todo.some(([q, a, b]) => q !== m && a > x - w / 2 - 6 && a < x + w / 2 + 6 && b > y - up - 6 && b < y - up + h + 6)) return false; if (!put(x - w / 2 - 2, y - up - 2, x + w / 2 + 2, y - up + h + 1)) return false; m.on = true; m.lv = k; m.e.dataset.lv = k; pos(m.e, x - w / 2, y - up, m.a, x, y, w, h); show(m.e, true); return true; };
      const rest = todo.filter(([m, x, y]) => !lv(m, x, y, 1)), r2 = rest.filter(([m, x, y]) => !lv(m, x, y, 2)); r2.forEach(([m, x, y]) => [[0, 0], [18, 0], [-18, 0], [0, 18], [0, -18], [30, 14], [-30, 14]].some(([a, b]) => lv(m, x + a, y + b, 3)) || show(m.e, false));
    };
    // nhà xe: giữ chỗ cho ký hiệu P trước, chỗ nào đủ rộng mới hiện thêm tên, nên không bãi nào bị ẩn vì chật
    const nx = [];
    for (const m of XE) { if (pano || st.am) { show(m.e, false); continue; } if (!m.ws) { m.ws = [0, 1].map(k => { m.e.classList.toggle('gon', !k); return m.e.offsetWidth; }); m.k = 1; }
      v.copy(m.a).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh, w = m.ws[0] / 2 + 1, o = v.z < 1 && x > w && x < W - w && y > 84 && y < Hh + 4 ? [4, 16, 30].find(o => put(x - w, y - o - 22, x + w, y - o)) : 0;
      if (o) nx.push([m, x, y, o, used[used.length - 1]]); else show(m.e, false); }
    const ten = W >= 700 || cam.position.distanceTo(C.target) < 620;
    for (const [m, x, y, o, u] of nx) { const r = m.ws[1] / 2 + 1, k = ten && x > r && x < W - r && !used.some(b => b !== u && x - r < b[2] && x + r > b[0] && y - o - 22 < b[3] && y - o > b[1]) ? 1 : 0; if (k) { u[0] = x - r; u[2] = x + r; }
      if (m.k !== k) { m.k = k; m.e.classList.toggle('gon', !k); } pos(m.e, x - m.ws[k] / 2, y - o - 22, m.a, x, y, m.ws[k], 22); show(m.e, true); }
    if (st.am) am();
    const far = cam.position.distanceTo(C.target) > (W < 700 ? 760 : 660), nOn = Object.values(T).filter(o => o.on).length, gs = Object.values(G);
    for (const g of gs) g.on = false;
    const groups = () => {
    if (far) for (const g of gs.filter(g => (!filtering() || g.n) && !khac(g.L[0].t)).map(g => { v.copy(g.a).project(cam); g.sy = -v.y; return g; }).sort((a, b) => a.sy - b.sy)) { v.copy(g.a).project(cam); const x0 = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh; if (v.z > 1 || x0 < 0 || x0 > W || y < 0 || y > Hh) continue; let done = false;
      for (const [dx, off] of SPOT) { if (W < 700 && Math.abs(dx) > 130) continue; const x = Math.max(g.w / 2 + 3, Math.min(W - g.w / 2 - 3 - RM, x0 + dx)); if (y - off - g.h > 1 && y - off < Hh - 4 && put(x - g.w / 2 - 3, y - off - g.h - 1, x + g.w / 2 + 3, y - off + 1)) { done = true; g.on = true; pos(g.e, x - g.w / 2, y - off - g.h, g.a, x0, y, g.w, g.h); if (off > 0 || off <= -90) path += `M${x.toFixed(1)} ${(off > 0 ? y - off : y - off - g.h).toFixed(1)}L${x0.toFixed(1)} ${(y + 6).toFixed(1)}`; } if (done) break; } }
    };
    const chips = () => { const nks = NK.filter(m => { const ok = !focus || m.z === focus; if (!ok) show(m.e, false); return ok; });const nd = cam.position.distanceTo(C.target); for (const m of nks) { let ok = false; if (st.nk && nd < (W < 700 ? 560 : 640)) { const w = m.w || (m.w = m.e.offsetWidth), h = 19; v.copy(m.a).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh; if (v.z < 1 && x > w / 2 && x < W - w / 2 && y > 60 && y < Hh - 4) for (const o of [4, 16, 28]) if (put(x - w / 2 - 1, y - o - h, x + w / 2 + 1, y - o)) { ok = true; pos(m.e, x - w / 2, y - o - h, m.a, x, y, w, h); break; } } show(m.e, ok); } };
    const gz = true; if (W < 700 && gz) groups();
    if (st.nk) chips(); const it = Object.values(T).map(o => { v.copy(o.a).project(cam); return { o, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * Hh, z: v.z, pr: (o.t.k === st.sel ? 100 : 0) + (o.on && filtering() ? 10 : 0) + (o.t.z === focus ? 5 : 0) + (o.t.vr === 2 ? .3 : 0) - v.z }; }).sort((a, b) => b.pr - a.pr);
    for (const i of it) {
      const { o } = i, sel = o.t.k === st.sel, mini = (far || st.nk || focus && o.t.z !== focus && !filtering()) && !sel, w = (mini ? o.wm : o.w) || 60, h = sel ? 32 : mini ? 16 : 21; let ok = false, off = 0, dx = 0; const vis = !pano && !(far && !sel && (!filtering() || nOn > 12)) && !(st.am && !sel) && !(st.nk && !sel && (far || focus && o.t.z !== focus)) && i.z < 1 && i.x > w / 2 && i.x < W - w / 2 && i.y > 40 && i.y < Hh + 10; o.e.classList.toggle('nm', mini); o.e.classList.toggle('gt-cur', !far && !st.nk && o.t.z === focus);
      if (vis && !(filtering() && !o.on && !sel) && !((khac(o.t) || far && o.t.th) && !sel)) for ([dx, off] of mini ? NEAR : o.t.z === focus ? WIDE : CLOSE) { const x = i.x + dx; if (x > w / 2 && x < W - w / 2 && i.y - off - h > 1 && put(x - w / 2 - 1, i.y - off - h, x + w / 2 + 1, i.y - off)) { ok = true; break; } }
      show(o.e, ok);
      if (ok) { pos(o.e, i.x + dx - w / 2, i.y - off - h, o.a, i.x, i.y, w, h); if (off > 0) path += `M${(i.x + dx).toFixed(1)} ${(i.y - off - 2).toFixed(1)}L${i.x.toFixed(1)} ${i.y.toFixed(1)}`; }
    }
    if (W >= 700 && gz) groups();
    if (!st.nk) chips();
    if (!st.am) am();
    for (const g of gs) show(g.e, g.on);
    lines.setAttribute('d', path);
    cap.hidden = !pano || !canhK;
    for (const m of marks) { if (pano ? m.k !== pano : m.k === 3 || far && !m.k || AM.some(q => q.on && q.q.n.includes(m.n))) { show(m.e, false); continue; } v.copy(m.a).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh, w = m.w || (m.w = m.e.offsetWidth); const ok = v.z < 1 && x > w / 2 && x < W - w / 2 && y > 20 && y < Hh - 10 && put(x - w / 2, y - 9, x + w / 2, y + 9); show(m.e, ok); if (ok) pos(m.e, x - w / 2, y - 9, m.a, x, y, w, 18); }
  }
  function paint() {
    const q = mode; S.fog.color.copy(fd).lerp(fn, q); sun.color.copy(sd).lerp(sn, q); sun.intensity = 4.1 - q * 3.2; hemi.color.copy(hd).lerp(hn, q); hemi.intensity = low ? 1.75 - q * .75 : .8 + q * .05; S.environmentIntensity = .55 - q * .3; S.environment = q > .5 ? env.e2 : env.e1; const all = !filtering();
    env.night.forEach(([m, k, a, b]) => { m[k] = a + (b - a) * q; });
    for (const o of Object.values(T)) { const lit = o.cur > .02, s = o.t.k === st.sel; o.m.emissiveMap = lit || all ? o.fx.lit : o.fx.dim; o.m.emissiveIntensity = lit ? Math.max(q * .8, o.cur * (.5 + q * 1.5)) : q * (all ? .8 : .4); o.top.emissiveIntensity = o.cur * .3; o.m.color.copy(cw).lerp(cd, o.dim); if (s && !lit) o.m.color.copy(cs); o.top.color.copy(o.m.color); o.bm.color.copy(o.bc).multiply(o.m.color); o.bm.emissiveIntensity = lit ? o.cur * .3 : 0; o.halo.visible = lit && !o.t.th; o.halo.material.opacity = o.cur * .85; }
  }
  const live = !low && !reduce; let wt = 0, seen = true, moving = false, tm = 0, tl = 0, lr = 0, nf = 0, slow = 0, was = null, lock = false; new IntersectionObserver(e => { const q = e[e.length - 1]; seen = q.isIntersecting; document.body.classList.toggle('xem-bd', q.intersectionRatio > .5); }, { threshold: [0, .02, .5, .55] }).observe(box);
  function frame(now) {
    requestAnimationFrame(frame); if (!seen) return;
    const dt = Math.min(.05, (now - lt) / 1000 || .016); lt = now;
    if (anim) { const k = Math.min(1, (now - anim.t0) / 700), e = 1 - Math.pow(1 - k, 3); cam.position.lerpVectors(anim.a, anim.b, e); C.target.lerpVectors(anim.c, anim.d, e); mo(anim.f[0] + (anim.f[1] - anim.f[0]) * e); if (k >= 1) { const l = anim.l; gioi(l); anim = null; if (l === BC) dung(); } dirty = true; }
    C.update();
    const f = filtering() ? 1 : 0, step = (a, b) => reduce ? b : Math.abs(a - b) < .01 ? b : a + (b - a) * Math.min(1, dt * 7);
    const m2 = step(mode, dusk() ? 1 : 0); if (m2 !== mode) { mode = m2; dirty = true; }
    const c2 = step(cut, st.nk ? 1 : 0); if (c2 !== cut) { cut = c2; const k = 1 - cut * .93; flatten.forEach(e => e.scale.y = k); for (const o of Object.values(T)) o.a.y = o.hy * k + 7 - cut * 4; for (const g of Object.values(G)) g.a.y = g.hy * k + 7; if (!low || cut === 0 || cut === 1) R.shadowMap.needsUpdate = true; dirty = true; }
    for (const o of Object.values(T)) { const c = step(o.cur, f && o.on ? 1 : 0), d = step(o.dim, f && !o.on ? 1 : 0); if (c !== o.cur || d !== o.dim) { o.cur = c; o.dim = d; dirty = true; } }
    if (!dirty && moving && now - tm > 140) { moving = false; LB.classList.remove('mv'); labels(); }
    if (!dirty) { slow = 0; nf = 0; if (live && now - wt > 50 && !dangLuot()) { wt = now; env.water.offset.set(now * 6e-6, now * 4e-6); R.render(S, cam); } return; }
    dirty = false; const cont = now - tm < 500; tm = now; paint(); fw.visible = laPhao(canhK) && dusk(); ring.visible = vong && !canhK; R.render(S, cam);
    if (cont) { nf++; slow += Math.min(120, now - lr); if (nf >= 14) { const avg = slow / nf, set = d => { dpr = d; R.setPixelRatio(d); R.setSize(W, Hh, false); R.render(S, cam); }; nf = slow = 0;
        // hạ độ nét mà không mượt hơn (máy đang khóa 30 hình/giây) thì trả lại như cũ
        if (was && avg > was[0] * .88) { set(was[1]); lock = true; } else if (!lock && avg > 23 && dpr > 1) { was = [avg, dpr]; set(Math.max(1, dpr - (avg > 40 ? .5 : .25))); } else was = null; } } lr = now;
    if (cont && !moving) { moving = true; LB.classList.add('mv'); }
    if (moving && now - tl < 330) slide(); else { tl = now; labels(); }
  }
  // Biên dịch sẵn vật liệu quầng sáng để lần lọc đầu không khựng
  // Đưa ảnh bề mặt lên bộ xử lý đồ họa từng tấm một thay vì dồn vào khung hình đầu
  { const tx = new Set(); S.traverse(o => { const m = o.material; if (m) for (const k of ['map', 'emissiveMap']) if (m[k]) tx.add(m[k]); }); Object.values(FX).forEach(f => tx.add(f.lit)); for (const t of tx) { R.initTexture(t); await nap(); } }
  cv.addEventListener('webglcontextrestored', () => { R.shadowMap.needsUpdate = true; dirty = true; });
  { const L = Object.values(T); L.forEach(o => o.halo.visible = !o.t.th); ring.visible = true;
    // Biên dịch từng vật liệu một, giữa chừng có nghỉ, rồi mới chờ bộ xử lý đồ họa xong cả loạt
    { const da = new Set(), M = []; S.traverse(o => { if (o.material && !da.has(o.material)) { da.add(o.material); M.push(o); } }); for (const o of M) { R.compile(o, cam, S); if (lau()) await nap(); } }
    await Promise.race([R.compileAsync(S, cam), new Promise(r => setTimeout(r, 5000))]);
    // Vẽ thử vào đúng một điểm ảnh, mỗi lượt vài vật: hình khối và bóng đổ lên dần bộ xử lý đồ họa thay vì dồn cả vào khung hình đầu
    { const c1 = cam.clone(), V = []; c1.layers.set(1); for (const l of [hemi, sun]) l.layers.enable(1); S.traverseVisible(o => { if (o.geometry) V.push(o); }); await nap(); R.setScissorTest(true); R.setScissor(0, 0, 1, 1);
      while (V.length) { const B = V.splice(0, 5).map(o => [o, o.frustumCulled]); for (const [o] of B) { o.layers.enable(1); o.frustumCulled = false; } R.shadowMap.needsUpdate = true; R.render(S, c1); for (const [o, f] of B) { o.layers.disable(1); o.frustumCulled = f; } if (lau()) await nap(); }
      R.setScissorTest(false); R.shadowMap.needsUpdate = true; }
    L.forEach(o => o.halo.visible = false); ring.visible = false; }
  requestAnimationFrame(frame);
  if (typeof THU !== 'undefined' && THU) window.__m = { cam(x, y, r, a, an, n) { st.dusk = n; map.sync(); const t = P(x, y); go(t.clone().add(new Vector3(Math.sin(an) * Math.cos(a), Math.sin(a), Math.cos(an) * Math.cos(a)).multiplyScalar(r)), t); } };
  return {
    sync() {
      const dk = dusk(), sb = $('#sun'); box.classList.toggle('dusk', dk); sb.setAttribute('aria-pressed', dk); sb.setAttribute('aria-label', dk ? 'Tắt đèn, về cảnh ban ngày' : 'Lên đèn, xem cảnh ban đêm'); sb.querySelector('span').textContent = dk ? 'Tắt đèn' : 'Lên đèn';
      for (const o of Object.values(T)) { o.on = match(o.t); o.e.innerHTML = `<b>${esc(o.t.s || o.t.n)}</b><s>${esc(o.t.s || o.t.k)}</s> <i>${nhan(o.t)}</i>`; o.e.className = 'gtag' + (filtering() && o.on ? ' lit' : '') + (o.t.k === st.sel ? ' sel' : ''); o.e.setAttribute('aria-label', `${o.t.n}, ${nhan(o.t)}`); }
      // Đo cả loạt một lần, tránh bắt trình duyệt dàn lại trang 132 lần mỗi khi chọn tòa
      const A = Object.values(T); A.forEach(o => { o.w = o.e.offsetWidth; }); A.forEach(o => o.e.classList.add('nm')); A.forEach(o => { o.wm = o.e.offsetWidth; }); A.forEach(o => o.e.classList.remove('nm'));
      for (const g of Object.values(G)) { const L = filtering() ? g.L.filter(o => o.on) : g.L, ps = L.map(o => price(o.t)).filter(Boolean), v = ps.map(p => p[0]), a = Math.min(...v), b = Math.max(...v), ap = ps.length && ps.every(p => p[1] !== 'o') ? '≈' : ''; g.n = L.length;
        const th = g.L[0].t, hai = th.th && st.type === 'a' && th.p.a; g.e.className = 'gz' + (filtering() ? ' lit' : '') + (hai ? ' hai' : ''); g.e.innerHTML = hai ? `<i><u style="background:${STYLE[g.z][4]}"></u>${esc(CF.ten(D.z[g.z].n, W < 700))}</i><b>${doi(th).map((q, i, L) => `<span>${q[0]} ${q[1]}${i === L.length - 1 ? ' tỷ' : ''}</span>`).join('')}</b>` : `<u style="background:${STYLE[g.z][4]}"></u><i>${esc(CF.ten(D.z[g.z].n, W < 700))}</i><b>${g.L[0].t.th ? lab(price(g.L[0].t)) : ps.length && ps.every(p => p[1] === 'k') ? lab(['', 'k', 0, Math.min(...ps.map(p => p[3])), Math.max(...ps.map(p => p[4]))]) : ps.length ? ap + (vn(a) === vn(b) ? vn(a) : vn(a) + '–' + vn(b)) + ' tỷ' : 'chưa có giá'}</b>${filtering() && !g.L[0].t.th ? `<small>${L.length} tòa</small>` : ''}`; }
      for (const g of Object.values(G)) { g.w = g.e.offsetWidth; g.h = g.e.offsetHeight; }
      const s = T[st.sel]; vong = !!s && !s.t.th; if (s) ring.position.set(s.a.x, 2, s.a.z); for (const o of Object.values(T)) if (o.vien) o.vien.visible = o === s; dirty = true;
    },
    // Góc nhìn dựng sẵn. Ecopark: đứng ở tầng cao của một tòa sát cao tốc nhìn về phía nam
    view(n) {
      if (st.am || st.nk) map.mode('apt'); focus = null; pano = false;
      if (n === 'ecopark') { const o = T[CF.toaEco], e = P(...ECO), d = e.sub(o.a).setY(0).normalize(), p = new Vector3(o.a.x, o.hy * .86, o.a.z).addScaledVector(d, 30), t = p.clone().addScaledVector(d, 150); t.y -= 13; if (!dusk()) { st.dusk = auto = true; map.sync(); } go(p, t); pano = 2; return; }
      unlit(); const V = CF.goc[n]; if (!V) { map.home(); return; }
      let [a, b] = V.map(v => P(...v)); if (W < 700) a = b.clone().add(a.sub(b).multiplyScalar(1.25)); go(a, b); pano = 1; dirty = true;
    },
    // Đứng ở ban công tòa k nhìn ra cảnh c. Mắt đặt theo chiều cao thật của tầng (3,25 m mỗi tầng), vì khối tòa trên bản đồ vẽ cao dôi cho dễ nhìn
    canh(k, c) {
      const t = D.by[k], v = t && canhT(t, c), s = v && v[4]; if (!s) return;
      const [x, y, n, h, tx, ty] = s, ph = laPhao(c), nang = NANG[c] || 0, dem = ph || c === 'eco', [, ten, gn] = cN(c);
      if (st.am || st.nk) map.mode('apt'); focus = null;
      if (dem ? !dusk() : dusk() && (auto || st.dusk === null)) { st.dusk = dem; auto = true; map.sync(); }
      const p = P(x, y, (6 + (n - 2) * 3.25) / 2.95), q = P(tx, ty, ph ? 38 + nang : 2), d = q.clone().sub(p).setY(0).normalize(); p.addScaledVector(d, 1.5);
      // Dò tường của chính tòa này quanh chỗ đứng, mỗi bên quay tới khi tường còn cách 9 đơn vị (chừng 27 m) theo hướng nhìn thì dừng
      const a0 = Math.atan2(-d.x, -d.z), L = hits.filter(e => e.userData.k === k).map(e => new Mesh(e.geometry, e.material)), tia = new Raycaster(); tia.far = 9;
      const thoang = a => { tia.set(p, new Vector3(-Math.sin(a), 0, -Math.cos(a))); return !tia.intersectObjects(L).length; };
      goc = [-1, 1].map(i => { let g = .12; while (g < 2.6 && thoang(a0 + i * g)) g += .12; return a0 + i * (g - .12); });
      if (c === 'eco') { const [gx, gz] = CF.gh; let r = 150; do q.copy(p).addScaledVector(d, r); while ((Math.abs(q.x) > gx || Math.abs(q.z) > gz) && (r -= 15) > 30); q.y = p.y - r * .07; }
      chieu = -1; canhT0 = k; go(p, q, W < Hh * 1.1 ? 62 : 50, BC); canhK = c; pano = c === 'eco' ? 2 : 3;
      mc.e.textContent = (gn || ten) + cachM(v[2]); mc.w = 0; mc.a.copy(P(tx, ty, ph ? 51 + nang + Math.hypot(q.x - p.x, q.z - p.z) * .036 : c === 'song' ? 17 : 8)); fw.position.copy(P(tx, ty, nang));
      cap.firstChild.textContent = `Đứng ở tầng ${n}, mặt ${MAT[h]}, tòa ${t.s || t.n}.${ph ? ' Pháo hoa vẽ minh họa.' : ''} Kéo để nhìn quanh.`;
    },
    fly(k) { pano = false; unlit(); const o = T[k], d = (canhK ? steep(.62) : cam.position.clone().sub(C.target)).setLength(o.t.r ? Math.max(W < 700 ? 420 : 330, o.t.r * (W < 700 ? 4.6 : 3.1)) : W < 700 ? 420 : 380); if (o.t.r) d.copy(steep(.75).setLength(d.length())); const t = o.a.clone(); t.y = st.nk ? 0 : o.a.y * .5; go(t.clone().add(d), t); },
    // Chế độ Nội khu: hạ các tòa còn chân đế để lộ sân, bể bơi, sân thể thao bên trong
mode(v) { st.am = v === 'am'; st.nk = v === 'nk'; [['#apt', v === 'apt'], ['#amb', st.am], ['#nkb', st.nk]].forEach(([q, on]) => $(q).setAttribute('aria-pressed', on)); LB.classList.toggle('noi', st.nk); LB.classList.toggle('amon', st.am);
      // Chế độ Tiện ích: tòa nhà thành khối kính mờ để ảnh nổi lên
      for (const o of Object.values(T).filter(o => !o.t.th)) for (const [m, a] of [[o.m, .34], [o.top, .5], [o.bm, .12]]) { m.transparent = st.am; m.opacity = st.am ? a : 1; m.needsUpdate = true; }
      R.shadowMap.needsUpdate = true; map.sync(); if (st.am && !focus && st.amk == null && cam.position.distanceTo(C.target) > 700) { const t = P(...CF.tam.am[W < 700 ? 0 : 1]); go(t.clone().add(steep(1.05).setLength(W < 700 ? 1640 : 1180)), t); }
      if (st.nk) { pano = false; const far = cam.position.distanceTo(C.target) > 700, t = far ? P(...CF.tam.nk[W < 700 ? 0 : 1]) : C.target.clone(); t.y = 0; const d = steep(1.15); if (far) d.setLength(W < 700 ? 900 : 700); else if (canhK) d.setLength(W < 700 ? 480 : 340); go(t.clone().add(d), t); } },
    home() { focus = null; pano = false; auto = false; const [p, t] = homeView(); go(p, t); },
    see(i) { pano = false; const m = AM[i], d = cam.position.clone().sub(C.target); d.y = Math.max(d.y, d.length() * .55); d.setLength(W < 700 ? 470 : 430); go(m.a.clone().add(d), m.a.clone()); }
  };
}
