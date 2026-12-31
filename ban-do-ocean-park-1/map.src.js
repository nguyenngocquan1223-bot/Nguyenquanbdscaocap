// Bản đồ 3D Ocean Park 1. Nguồn của map.js, đóng gói bằng: npx esbuild map.src.js --bundle --minify --format=iife --outfile=map.js
import { Scene, PerspectiveCamera, WebGLRenderer, Color, Fog, HemisphereLight, DirectionalLight, Mesh, MeshLambertMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry, ShapeGeometry, ExtrudeGeometry, Shape, BufferGeometry, Float32BufferAttribute, CanvasTexture, RepeatWrapping, SRGBColorSpace, Raycaster, Vector2, Vector3, InstancedMesh, Object3D, Group, RingGeometry } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const OX = 650, OY = 610, FL = 1.45, TH = 8.4;
const vn = (x, d = 1) => x.toFixed(d).replace('.', ',');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPES = { a: 'mọi loại căn', 0: 'Studio', 1: '1PN và 1PN+1', 2: '2PN và 2PN+1', 3: '3PN' };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const st = { type: 'a', lo: null, hi: null, view: false, sel: null };
let D, map = null;

fetch('data.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
  D = d; D.by = Object.fromEntries(D.t.map(t => [t.k, t]));
  wire(); update();
  try { map = build3d(); $('#stage').classList.add('ready'); map.sync(); }
  catch (e) { $('#stage').classList.add('nogl'); $('#stage-msg').textContent = 'Trình duyệt này không mở được bản đồ 3D. Bộ lọc và danh sách tòa bên dưới vẫn dùng bình thường.'; }
  const q = new URLSearchParams(location.search).get('toa'); if (q && D.by[q]) select(q, true);
}).catch(() => { $('#stage-msg').textContent = 'Chưa tải được dữ liệu bản đồ. Anh/Chị thử tải lại trang, hoặc xem bảng giá theo tòa bên dưới.'; });

const price = t => t.p[st.type];
const filtering = () => st.lo != null || st.hi != null || st.view;
const inR = p => (st.lo == null || p >= st.lo) && (st.hi == null || p <= st.hi);
const match = t => { const p = price(t); return (!!p || (st.lo == null && st.hi == null)) && (!p || inR(p[0])) && (!st.view || t.vr === 2); };
const nIn = t => t.l.filter(([p, c]) => (st.type === 'a' || String(c) === st.type) && inR(p)).length;
const lab = p => p ? (p[1] === 'o' ? '' : '≈') + vn(p[0]) + ' tỷ' : 'chưa có giá';
function rangeTxt() { const a = st.lo, b = st.hi, f = x => vn(x, x % 1 ? 1 : 0); return a == null && b == null ? '' : a == null ? `dưới ${f(b)} tỷ` : b == null ? `từ ${f(a)} tỷ` : `${f(a)}–${f(b)} tỷ`; }

function wire() {
  $$('[data-type]').forEach(b => b.onclick = () => { st.type = b.dataset.type; update(); });
  $$('[data-r]').forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') === 'true'; const [a, c] = b.dataset.r.split('-'); st.lo = on || !a ? null : +a; st.hi = on || !c ? null : +c; $('#lo').value = st.lo ?? ''; $('#hi').value = st.hi ?? ''; update(); });
  const num = v => { const x = parseFloat(String(v).replace(',', '.')); return x > 0 ? x : null; };
  const go = () => { st.lo = num($('#lo').value); st.hi = num($('#hi').value); if (st.lo != null && st.hi != null && st.lo > st.hi) [st.lo, st.hi] = [st.hi, st.lo]; update(); };
  let tm; ['lo', 'hi'].forEach(i => $('#' + i).oninput = () => { clearTimeout(tm); tm = setTimeout(go, 350); });
  $('#fview').onchange = e => { st.view = e.target.checked; update(); };
  $('#reset').onclick = () => { st.type = 'a'; st.lo = st.hi = null; st.view = false; $('#lo').value = $('#hi').value = ''; $('#fview').checked = false; update(); map && map.home(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-toa]'); if (b) { e.preventDefault(); select(b.dataset.toa, true); if (b.closest('.belowmap')) $('#ban-do').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    const t = e.target.closest('[data-settype]'); if (t) { st.type = t.dataset.settype; update(); return; }
    const a = e.target.closest('[data-ask]'); if (a) { const g = document.querySelector('[name="ghi-chu"]'); if (g) g.value = 'Quan tâm tòa ' + D.by[a.dataset.ask].n + (rangeTxt() ? ', tầm tiền ' + rangeTxt() : '') + (st.type !== 'a' ? ', ' + TYPES[st.type] : ''); }
    if (e.target.closest('#pclose')) { st.sel = null; panel(); map && map.sync(); }
  });
  $('#mini').onclick = () => $('#panel').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function update() {
  $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === st.type));
  $$('[data-r]').forEach(b => { const [a, c] = b.dataset.r.split('-'); b.setAttribute('aria-pressed', (a ? +a : null) === st.lo && (c ? +c : null) === st.hi); });
  const m = D.t.filter(match).sort((a, b) => (price(a) ? price(a)[0] : 99) - (price(b) ? price(b)[0] : 99));
  const f = filtering(), r = rangeTxt();
  $('#count').innerHTML = f ? `<b>${m.length}/${D.t.length} tòa</b> sáng đèn: ${[r && 'giá trung bình ' + TYPES[st.type] + ' ' + r, st.view && 'hướng nhìn đẹp'].filter(Boolean).join(', ')}` : `<b>${D.t.length} tòa</b>, đang xem giá trung bình ${TYPES[st.type]}`;
  // Gợi ý loại căn khác khi tầm tiền chưa khớp giá trung bình
  let h = '';
  if (r && m.length < 8) {
    const o = ['0', '1', '2', '3'].filter(k => k !== st.type).map(k => [k, D.t.filter(t => t.p[k] && inR(t.p[k][0]) && (!st.view || t.vr === 2)).length]).filter(x => x[1]);
    if (o.length) h = (m.length ? 'Muốn thêm lựa chọn? ' : `Không tòa nào có giá trung bình ${TYPES[st.type]} ${r}. `) + `Với tầm này, thử xem: ${o.map(([k, n]) => `<button type="button" class="lk" data-settype="${k}">${TYPES[k]} (${n} tòa)</button>`).join(' ')}`;
    else if (!m.length) h = 'Chưa có tòa nào khớp. Anh/Chị nới khoảng giá hoặc bỏ lọc hướng nhìn.';
  }
  $('#hint').innerHTML = h; $('#hint').hidden = !h;
  $('#list').innerHTML = f ? m.map(t => { const p = price(t), n = r ? nIn(t) : 0; return `<li><button type="button" data-toa="${t.k}"><b>${esc(t.n)}</b><span class="lp">${lab(p)}</span><small>${esc(D.z[t.z].n)}${r ? ` · ${t.l.length ? n + ' tin rao trong tầm' : 'chưa có tin riêng'}` : ''}</small></button></li>`; }).join('') : '';
  $('#listbox').hidden = !f || !m.length;
  panel(); map && map.sync();
}

function select(k, fly) { st.sel = k; panel(); if (map) { map.sync(); fly && map.fly(k); } }

function panel() {
  const el = $('#panel'), t = D.by[st.sel], mini = $('#mini');
  mini.hidden = !t;
  if (!t) { el.innerHTML = $('#ptpl').innerHTML; return; }
  const z = D.z[t.z], p = price(t);
  mini.innerHTML = `<b>${esc(t.n)}</b> ${lab(p)} <span>Xem ưu, nhược điểm ↓</span>`;
  const sib = z.n.startsWith('The Sapphire') ? 'cả Sapphire 1 và 2' : 'cả phân khu';
  const row = (k, n) => { const q = t.p[k]; if (!q) return `<tr><th>${n}</th><td colspan="2">Chưa có dữ liệu</td></tr>`;
    return `<tr${k === st.type ? ' class="on"' : ''}><th>${n}</th><td><b>${lab(q)}</b></td><td>${vn(q[3])}–${vn(q[4])} tỷ<small>${q[1] === 'o' ? q[2] + ' tin của tòa' : q[1] === 'z' ? q[2] + ' tin ' + sib : 'khoảng giá phân khu'}</small></td></tr>`; };
  const ul = a => '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
  const dv = m => Math.max(1, Math.round(m * 75 / 1000 / 20 * 60));
  const w = Object.entries(t.w).sort((a, b) => a[1] - b[1]).map(([n, m]) => `<li><span>${n}</span><b>${m <= 15 ? `${m} phút đi bộ` : `${dv(m)} phút đi xe`}</b></li>`).join('');
  const own = t.p.a && t.p.a[1] === 'o';
  el.innerHTML = `<div class="ph1"><div><p class="eyebrow">${esc(z.n)}</p><h2>${esc(t.n)}</h2></div><button type="button" id="pclose" aria-label="Đóng">×</button></div>
  <p class="pmeta">${t.f} tầng${t.u ? ` · ${t.u.toLocaleString('vi-VN')} căn` : ''} · ${esc(z.h)}</p>
  ${t.ap ? '<p class="warn">Vị trí tòa này trên bản đồ là gần đúng: tài liệu em có chỉ rõ lô đất, chưa rõ thứ tự từng tòa.</p>' : ''}
  <table class="ptab"><caption>Giá rao trung bình</caption><tbody>${row('a', 'Mọi loại')}${row('0', 'Studio')}${row('1', '1PN, 1PN+1')}${row('2', '2PN, 2PN+1')}${row('3', '3PN')}</tbody></table>
  ${own ? '' : `<p class="warn">Dấu ≈: tòa này quá ít tin rao nên dùng số của ${sib}.</p>`}
  <h3>Hướng nhìn ${t.vr === 2 ? '<span class="tag2">Hướng đẹp</span>' : ''}</h3><p>${esc(t.v)} <small>${t.vs === 'r' ? 'Theo ghi chú trong tin rao.' : 'Suy từ vị trí trên bản đồ, chưa kiểm tại căn.'}</small></p>
  <h3>Vì sao có giá này</h3><p>${esc(z.why)}</p>
  <div class="pc"><div class="pro"><h3>Ưu điểm</h3>${ul(z.pro)}</div><div class="con"><h3>Nhược điểm</h3>${ul(z.con)}</div></div>
  <h3>Cư dân được dùng</h3>${ul(z.am)}
  <h3>Đi lại trong khu</h3><ul class="walk">${w}</ul><p class="tiny">Ước tính từ bản đồ: đi bộ 4,5 km/giờ, xe 20 km/giờ, chưa tính thời gian chờ thang máy và gửi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">Hỏi căn tòa ${esc(t.n)}</a><a class="btn btn-ghost" href="${z.u}">Trang ${esc(z.n)}</a></div>`;
  el.scrollTop = 0;
}

function build3d() {
  const box = $('#stage'), cv = $('#gl'), LB = $('#labels'), lines = $('#lines');
  const R = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'low-power' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const S = new Scene(), cam = new PerspectiveCamera(34, 1, 5, 5000);
  S.fog = new Fog(0xdfe9e6, 1500, 3200);
  const hemi = new HemisphereLight(0xffffff, 0xa9b8a6, 2.1), sun = new DirectionalLight(0xfff1d6, 2.2); sun.position.set(-420, 700, 380); S.add(hemi, sun);
  const P = (x, y, h = 0) => new Vector3(x - OX, h, y - OY);
  const mats = [];
  const mat = (day, dusk) => { const m = new MeshLambertMaterial({ color: day }); mats.push([m, new Color(day), new Color(dusk)]); return m; };
  const shape = pts => { const s = new Shape(); pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](p[0] - OX, -(p[1] - OY))); return s; };
  const flat = (pts, m, h) => { const g = new Mesh(new ShapeGeometry(shape(pts)), m); g.rotation.x = -Math.PI / 2; g.position.y = h; S.add(g); };
  const ground = new Mesh(new PlaneGeometry(6000, 6000), mat(0xd3ddd0, 0x1b2a29)); ground.rotation.x = -Math.PI / 2; ground.position.y = -.6; S.add(ground);
  const mw = mat(0x7fb9d6, 0x1f4a63), ml = mat(0x62c9cf, 0x1d6670);
  D.env.water.forEach((w, i) => flat(w, mw, .25 + i * .03)); flat(D.env.lagoon, ml, .45);
  const ribbon = (pts, w, m, h) => {
    const v = [], ix = [];
    pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2; v.push(p[0] + nx - OX, h, p[1] + ny - OY, p[0] - nx - OX, h, p[1] - ny - OY); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); const me = new Mesh(g, m); m.side = 2; S.add(me);
  };
  const mr = mat(0xffffff, 0x33464a), mh = mat(0xb9bfc0, 0x4a5a5e);
  D.env.roads.forEach(([w, l], i) => ribbon(l, w, mr, .7 + i * .012)); ribbon(D.env.hw, 15, mh, 1.3);
  const cols = { mall: [0xe2b96b, 0x6b5a34], uni: [0xc98f77, 0x5c463f], office: [0x9fb4c4, 0x38505f], school: [0xe9d3a8, 0x544e3e], park: [0xc9cfcb, 0x3d4b4a], shop: [0xe8dccb, 0x4c4a44], med: [0xf0c7c1, 0x5a4646] }, cm = {};
  D.env.bl.forEach(([n, t, f, p]) => { const m = cm[t] || (cm[t] = mat(...cols[t])); const g = new Mesh(new ExtrudeGeometry(shape(p), { depth: f * FL, bevelEnabled: false }), m); g.rotation.x = -Math.PI / 2; g.position.y = .5; S.add(g); });
  { const pos = []; D.env.low.forEach(([q, r, n]) => { const at = (u, v) => [0, 1].map(i => (q[0][i] * (1 - u) + q[1][i] * u) * (1 - v) + (q[3][i] * (1 - u) + q[2][i] * u) * v); for (let i = 0; i < r; i++) for (let j = 0; j < n; j++) { const a = at((i + .2) / r, (j + .08) / n), b = at((i + .2) / r, (j + .92) / n), c = at((i + .75) / r, (j + .08) / n); pos.push([a, b, c]); } });
    const im = new InstancedMesh(new BoxGeometry(1, 1, 1), mat(0xe6cdb6, 0x453f3b), pos.length), o = new Object3D();
    pos.forEach(([a, b, c], i) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), W = Math.hypot(c[0] - a[0], c[1] - a[1]); o.position.set((b[0] + c[0]) / 2 - OX, 3, (b[1] + c[1]) / 2 - OY); o.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); o.scale.set(L, 5, Math.min(W, 9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); S.add(im); }
  // Mặt tòa: lưới cửa sổ vẽ bằng canvas
  const win = lit => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = lit ? '#3a2600' : '#fff'; x.fillRect(0, 0, 64, 64); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = lit ? ((i * 7 + j * 5) % 5 ? '#ffcf5a' : '#7a5410') : '#a9bcc4'; x.fillRect(i * 16 + 3, j * 16 + 4, 10, 9); } const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
  const tDay = win(0), tLit = win(1), T = {}, hits = [];
  D.t.forEach(t => {
    const H = t.f * FL, g = new Group();
    const m = new MeshLambertMaterial({ color: 0xffffff, map: tDay, emissive: 0xffffff, emissiveMap: tLit, emissiveIntensity: 0 }), top = new MeshLambertMaterial({ color: 0xfaf3e4, emissive: 0xffb52e, emissiveIntensity: 0 });
    t.b.forEach(b => { const dx = b[2] - b[0], dy = b[3] - b[1], L = Math.hypot(dx, dy) + (t.b.length > 1 ? TH * .8 : 0), ge = new BoxGeometry(L, H, TH), uv = ge.attributes.uv;
      for (let i = 0; i < uv.count; i++) { const f = i >> 2, w = f < 2 ? TH : L; uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(w / 14)), uv.getY(i) * Math.round(t.f / 8)); }
      const me = new Mesh(ge, [m, m, top, top, m, m]); me.position.set((b[0] + b[2]) / 2 - OX, H / 2 + .5, (b[1] + b[3]) / 2 - OY); me.rotation.y = -Math.atan2(dy, dx); me.userData.k = t.k; g.add(me); hits.push(me); });
    S.add(g);
    const e = document.createElement('button'); e.type = 'button'; e.className = 'gtag'; e.tabIndex = -1; e.dataset.toa = t.k; LB.appendChild(e);
    T[t.k] = { t, m, top, e, a: P(t.c[0], t.c[1], H + 2), cur: 0, dim: 0, w: 0 };
  });
  const ring = new Mesh(new RingGeometry(24, 28, 48), new MeshBasicMaterial({ color: 0xd64545, side: 2, transparent: true, opacity: .9 })); ring.rotation.x = -Math.PI / 2; ring.visible = false; S.add(ring);
  // Địa danh
  const marks = [['Hồ Ngọc Trai', 700, 720], ['Biển hồ nước mặn', 960, 648], ['Hồ San Hô', 262, 700], ['Vincom Mega Mall', 1060, 635, 9], ['VinUni', 590, 800, 14], ['Cao tốc Hà Nội – Hải Phòng', 318, 840], ['Đại lộ 52m', 830, 448], ['Đường Lý Thánh Tông', 480, 318], ['TechnoPark', 438, 842, 66], ['The Ocean View', 510, 362, 9], ['Đại Tây Dương', 935, 485], ['Phòng khám Vinmec', 1000, 770, 6]].map(([n, x, y, h = 1]) => { const e = document.createElement('span'); e.className = 'mk'; e.textContent = n; LB.appendChild(e); return { e, a: P(x, y, h) }; });

  const C = new OrbitControls(cam, cv); C.enableDamping = !reduce; C.dampingFactor = .12; C.maxPolarAngle = 1.36; C.minPolarAngle = .12; C.minDistance = 130; C.maxDistance = 1900; C.enableZoom = true; C.zoomSpeed = .9;
  // Con lăn chỉ phóng to sau khi khách đã bấm vào bản đồ, để không chặn cuộn trang
  let armed = false; cv.addEventListener('pointerdown', () => { armed = true; }); box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') armed = false; });
  cv.addEventListener('wheel', e => { if (!armed && !e.ctrlKey) e.stopImmediatePropagation(); }, { capture: true });
  let W = 0, Hh = 0, dirty = true, mode = 0, anim = null, lt = 0;
  const homeView = () => { const nar = W < 700, d = nar ? 1180 : W / Hh > 1.6 ? 1010 : W < 1100 ? 980 : 910; const t = nar ? P(490, 545) : P(545, 530); return [t.clone().add(new Vector3(-.08 * d, .8 * d, .6 * d)), t]; };
  const go = (p, t) => { if (reduce) { cam.position.copy(p); C.target.copy(t); C.update(); dirty = true; return; } anim = { t0: performance.now(), a: cam.position.clone(), b: p, c: C.target.clone(), d: t }; dirty = true; };
  const size = () => { const r = box.getBoundingClientRect(); if (!r.width) return; const first = !W; W = r.width; Hh = r.height; R.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); if (first) { const [p, t] = homeView(); cam.position.copy(p); C.target.copy(t); C.update(); } dirty = true; };
  new ResizeObserver(size).observe(box); size();
  C.addEventListener('change', () => { dirty = true; const t = C.target; t.x = Math.max(-560, Math.min(560, t.x)); t.z = Math.max(-430, Math.min(430, t.z)); });
  C.addEventListener('start', () => { anim = null; });
  const ray = new Raycaster(), v2 = new Vector2(); let dn = null;
  const pick = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(hits)[0]; return h && h.object.userData.k; };
  cv.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]);
  cv.addEventListener('pointerup', e => { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6) { const k = pick(e); if (k) select(k, false); } dn = null; });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) cv.style.cursor = pick(e) ? 'pointer' : 'grab'; });
  const zoom = f => { const o = cam.position.clone().sub(C.target).multiplyScalar(f); const L = o.length(); o.setLength(Math.max(C.minDistance, Math.min(C.maxDistance, L))); go(C.target.clone().add(o), C.target.clone()); };
  $('#zin').onclick = () => zoom(.7); $('#zout').onclick = () => zoom(1.4);
  $('#rot').onclick = () => { const o = cam.position.clone().sub(C.target).applyAxisAngle(new Vector3(0, 1, 0), Math.PI / 4); go(C.target.clone().add(o), C.target.clone()); };
  $('#home').onclick = () => { const [p, t] = homeView(); go(p, t); };

  const day = new Color(0xdfe9e6), dusk = new Color(0x15211f), cw = new Color(0xfff6e6), cd = new Color(0x74858a), cs = new Color(0xffb9a8), tmp = new Color();
  function labels() {
    let path = ''; const v = new Vector3(), used = [W <= 700 ? [0, 0, 60, 210] : [W - 60, 0, W, 210]], put = (x0, y0, x1, y1) => used.some(u => x0 < u[2] && x1 > u[0] && y0 < u[3] && y1 > u[1]) ? false : (used.push([x0, y0, x1, y1]), true);
    const it = Object.values(T).map(o => { v.copy(o.a).project(cam); return { o, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * Hh, z: v.z, pr: (o.t.k === st.sel ? 100 : 0) + (o.on && filtering() ? 10 : 0) + (o.t.vr === 2 ? .3 : 0) - v.z }; }).sort((a, b) => b.pr - a.pr);
    for (const i of it) {
      const { o } = i, w = o.w || 60, h = 32; let ok = false, off = 0; const vis = i.z < 1 && i.x > w / 2 && i.x < W - w / 2 && i.y > 40 && i.y < Hh + 10;
      if (vis && !(filtering() && !o.on && o.t.k !== st.sel)) for (off of [6, 24, 42, 60]) if (i.y - off - h > 1 && put(i.x - w / 2 - 1, i.y - off - h, i.x + w / 2 + 1, i.y - off)) { ok = true; break; }
      o.e.style.visibility = ok ? 'visible' : 'hidden';
      if (ok) { o.e.style.transform = `translate(${(i.x - w / 2).toFixed(1)}px,${(i.y - off - h).toFixed(1)}px)`; path += `M${i.x.toFixed(1)} ${(i.y - off - 2).toFixed(1)}V${i.y.toFixed(1)}`; }
    }
    lines.setAttribute('d', path);
    for (const m of marks) { v.copy(m.a).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh, w = m.e.offsetWidth; const ok = v.z < 1 && x > w / 2 && x < W - w / 2 && y > 20 && y < Hh - 10 && put(x - w / 2, y - 9, x + w / 2, y + 9); m.e.style.visibility = ok ? 'visible' : 'hidden'; if (ok) m.e.style.transform = `translate(${(x - w / 2).toFixed(1)}px,${(y - 9).toFixed(1)}px)`; }
  }
  function paint() {
    S.background = tmp.clone().copy(day).lerp(dusk, mode); S.fog.color.copy(S.background); hemi.intensity = 2.1 - mode * .9; sun.intensity = 2.2 - mode * 1.5;
    mats.forEach(([m, a, b]) => m.color.copy(a).lerp(b, mode));
    for (const o of Object.values(T)) { o.m.emissiveIntensity = o.cur * 1.15; o.top.emissiveIntensity = o.cur; const s = o.t.k === st.sel; o.m.color.copy(cw).lerp(cd, o.dim); if (s && !o.cur) o.m.color.copy(cs); o.top.color.copy(o.m.color); }
  }
  let seen = true; new IntersectionObserver(e => { seen = e[0].isIntersecting; dirty = true; }).observe(box);
  function frame(now) {
    requestAnimationFrame(frame); if (!seen) return;
    const dt = Math.min(.05, (now - lt) / 1000 || .016); lt = now;
    if (anim) { const k = Math.min(1, (now - anim.t0) / 700), e = 1 - Math.pow(1 - k, 3); cam.position.lerpVectors(anim.a, anim.b, e); C.target.lerpVectors(anim.c, anim.d, e); if (k >= 1) anim = null; dirty = true; }
    C.update();
    const f = filtering() ? 1 : 0, step = (a, b) => reduce ? b : Math.abs(a - b) < .01 ? b : a + (b - a) * Math.min(1, dt * 7);
    const m2 = step(mode, f); if (m2 !== mode) { mode = m2; dirty = true; }
    for (const o of Object.values(T)) { const c = step(o.cur, f && o.on ? 1 : 0), d = step(o.dim, f && !o.on ? 1 : 0); if (c !== o.cur || d !== o.dim) { o.cur = c; o.dim = d; dirty = true; } }
    if (!dirty) return; dirty = false; paint(); R.render(S, cam); labels();
  }
  requestAnimationFrame(frame);
  return {
    sync() {
      box.classList.toggle('dusk', filtering());
      for (const o of Object.values(T)) { o.on = match(o.t); const p = price(o.t); o.e.innerHTML = `<b>${p ? lab(p) : '–'}</b><i>${esc(o.t.n)}</i>`; o.e.className = 'gtag' + (filtering() && o.on ? ' lit' : '') + (o.t.k === st.sel ? ' sel' : ''); o.e.setAttribute('aria-label', `${o.t.n}, ${lab(p)}`); }
      for (const o of Object.values(T)) o.w = o.e.offsetWidth;
      const s = T[st.sel]; ring.visible = !!s; if (s) ring.position.set(s.a.x, 2, s.a.z); dirty = true;
    },
    fly(k) { const o = T[k], d = cam.position.clone().sub(C.target).setLength(W < 700 ? 420 : 380); const t = o.a.clone(); t.y = o.a.y * .5; go(t.clone().add(d), t); },
    home() { const [p, t] = homeView(); go(p, t); }
  };
}
