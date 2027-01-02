// Nhịp dựng cảnh, dùng chung cho ba bản đồ. Dựng cảnh 3D tốn vài giây trên điện thoại yếu, nếu làm liền một mạch thì trang đứng hình lúc khách đang lướt.
// Việc nặng chia thành đoạn chừng 8 mili giây: giữa hai đoạn trả máy lại cho trình duyệt. Đang cuộn trang thì mỗi khung hình chỉ làm một đoạn;
// máy vẽ khung chậm thì đoạn dài thêm theo (tối đa 20 mili giây) để bản đồ không mất quá lâu mới hiện.
// Cách dùng trong vòng lặp dài: if (lau()) await nap();
let moc = performance.now(), luot = -1e4, han = 8, truoc = 0;
addEventListener('scroll', () => { luot = performance.now(); }, { passive: true, capture: true });
// Kênh tin nhắn không bị trình duyệt ép chờ tối thiểu 4 mili giây như setTimeout, nên dựng xong sớm hơn
const kenh = new MessageChannel(), cho = [], sau = f => { cho.push(f); kenh.port2.postMessage(0); };
kenh.port1.onmessage = () => cho.shift()();
export const dangLuot = () => performance.now() - luot < 250;
export const lau = () => performance.now() - moc > han;
export const nap = () => new Promise(r => {
  const x = () => { moc = performance.now(); r(); };
  if (!dangLuot() || document.hidden) { han = 8; sau(x); return; }
  if (performance.now() - moc < han / 2) { sau(r); return; } // đoạn vừa rồi còn ngắn: làm tiếp trong cùng khung hình
  requestAnimationFrame(t => { const d = t - truoc; truoc = t; han = d < 250 ? Math.min(20, Math.max(8, d * .35)) : 8; sau(x); });
});
