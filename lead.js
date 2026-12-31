/* Gửi form "Nhận bảng giá" tới Netlify Forms mà không rời trang.
   Nếu trình duyệt tắt JavaScript, form vẫn gửi bình thường và chuyển tới /cam-on/. */
(function () {
  document.querySelectorAll("form.leadform").forEach(function (form) {
    var msg = form.querySelector(".lead-msg");
    var btn = form.querySelector("button[type=submit]");
    var phone = form.querySelector("input[name=so-dien-thoai]");

    function say(text, cls) { msg.className = "lead-msg " + (cls || ""); msg.innerHTML = text; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var digits = phone.value.replace(/\D/g, "").replace(/^84/, "0");
      if (!/^0\d{9,10}$/.test(digits)) {
        say("Số điện thoại chưa đúng, vui lòng kiểm tra lại (10 số, bắt đầu bằng 0).", "err");
        phone.focus();
        return;
      }
      phone.value = digits;
      btn.disabled = true;
      say("Đang gửi…");
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        say("Đã nhận thông tin. Em sẽ gọi lại cho Anh/Chị trong thời gian sớm nhất.", "ok");
      }).catch(function () {
        say('Chưa gửi được. Anh/Chị nhắn Zalo giúp em: <a href="https://zalo.me/0929599292" target="_blank" rel="noopener">0929 599 292</a>.', "err");
      }).finally(function () { btn.disabled = false; });
    });
  });
})();

/* Nút Gọi trong cụm liên hệ nổi (.qc): bấm mở menu "Gọi điện / Nhắn tin SMS".
   Tin SMS soạn sẵn kèm tên dự án của trang. Không có JavaScript thì nút vẫn gọi thẳng. */
(function () {
  var btn = document.querySelector(".qc-call[aria-controls]");
  var menu = btn && document.getElementById(btn.getAttribute("aria-controls"));
  if (!menu) return;
  var sms = menu.querySelector(".qc-sms");
  var tag = document.querySelector(".brand small");
  var duAn = tag && !/bất động sản/i.test(tag.textContent) ? " dự án " + tag.textContent.trim() : " căn hộ";
  // "?&body=" mở được khung soạn tin có sẵn nội dung trên cả iPhone và Android
  if (sms) sms.href = "sms:0929599292?&body=" + encodeURIComponent("Chào anh Quân, tôi cần tư vấn" + duAn + ".");

  function open(v) {
    menu.hidden = !v;
    btn.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) menu.querySelector("a").focus({ preventScroll: true });
  }
  btn.addEventListener("click", function (e) { e.preventDefault(); open(menu.hidden); });
  document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) open(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { open(false); btn.focus(); } });
  menu.addEventListener("click", function () { setTimeout(function () { open(false); }, 300); });
})();

/* Cụm liên hệ nổi (.qc): bớt vướng mắt trên điện thoại.
   - Nút "Nhận tư vấn miễn phí" chỉ hiện sau khi cuộn qua màn đầu, ẩn khi đang cuộn xuống đọc, hiện lại khi cuộn lên.
   - Cả cụm ẩn khi khung liên hệ/form hoặc chân trang đang hiện trên màn hình. */
(function () {
  var qc = document.querySelector(".qc");
  if (!qc) return;
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY, down = y > lastY + 4, up = y < lastY - 4;
    if (y < window.innerHeight * 0.8 || down) qc.classList.remove("qc-cta-on");
    else if (up) qc.classList.add("qc-cta-on");
    if (down || up) lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  if (!("IntersectionObserver" in window)) return;
  var seen = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
    var off = seen.size > 0;
    qc.classList.toggle("qc-off", off);
    if (off) { var m = document.getElementById("qc-menu"); if (m && !m.hidden) { m.hidden = true; var b = qc.querySelector(".qc-call"); b && b.setAttribute("aria-expanded", "false"); } }
  }, { threshold: 0.15 });
  ["#lien-he", "footer"].forEach(function (s) { var el = document.querySelector(s); el && io.observe(el); });
})();

/* Đặt cụm liên hệ nổi (.qc) ngay trên biểu tượng "Powered by Netlify" (Netlify tự chèn iframe #nl-badge-frame ở góc
   phải dưới với gói miễn phí). Đo vị trí thật của biểu tượng thay vì đoán; khách bấm tắt biểu tượng thì cụm nút hạ sát đáy. */
(function () {
  var qc = document.querySelector(".qc");
  if (!qc) return;
  var GAP = 10, BASE = "calc(env(safe-area-inset-bottom, 0px) + 16px)", last = "", watched = null, ro = null, mo = null;
  function badge(f) {
    if (!f || !f.isConnected) return null;
    var s = getComputedStyle(f), r = f.getBoundingClientRect();
    if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0 || r.height < 4 || r.width < 4) return null;
    // chỉ tính khi biểu tượng nằm ở nửa dưới màn hình và lấn vào cột nút bên phải
    if (r.top < window.innerHeight / 2 || r.right < window.innerWidth - 120) return null;
    return r;
  }
  function watch(f) {
    if (f === watched) return;
    if (ro) ro.disconnect();
    if (mo) mo.disconnect();
    watched = f;
    if (!f) return;
    if ("ResizeObserver" in window) { ro = new ResizeObserver(soon); ro.observe(f); }
    mo = new MutationObserver(soon); mo.observe(f, { attributes: true });
  }
  function place() {
    var f = document.getElementById("nl-badge-frame");
    watch(f);
    var r = badge(f), v = r ? Math.ceil(window.innerHeight - r.top + GAP) + "px" : BASE;
    if (v !== last) { last = v; qc.style.setProperty("--qc-bottom", v); }
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(place, 60); }
  // biểu tượng được chèn hoặc gỡ ở cấp <body>
  new MutationObserver(soon).observe(document.body, { childList: true });
  window.addEventListener("resize", soon);
  window.addEventListener("load", place);
  place();
})();

/* Đường dự phòng cho Zalo: trang zalo.me có lúc báo "không tìm thấy". Vẫn mở Zalo như thường,
   đồng thời để sẵn khung nhỏ trên web: khách quay lại là thấy số để sao chép, gọi hoặc nhắn SMS. */
(function () {
  var box = null, back = null;
  function build() {
    box = document.createElement("div");
    box.className = "zl-box"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Liên hệ khi Zalo không mở được");
    box.innerHTML = '<button type="button" class="zl-x" aria-label="Đóng">×</button>' +
      '<b>Zalo không mở được?</b><p>Anh/Chị sao chép số, mở app Zalo rồi dán vào ô tìm kiếm, hoặc gọi trực tiếp cho em.</p>' +
      '<strong class="zl-so">0929 599 292</strong><div class="zl-row"><button type="button" class="zl-copy">Sao chép số</button>' +
      '<a href="tel:0929599292">Gọi điện</a><a href="sms:0929599292">SMS</a></div>';
    document.body.appendChild(box);
    var copy = box.querySelector(".zl-copy");
    copy.addEventListener("click", function () {
      function ok() { copy.textContent = "Đã sao chép"; }
      function old() {
        var t = document.createElement("textarea"), y = false; t.value = "0929599292"; t.style.cssText = "position:fixed;opacity:0";
        box.appendChild(t); t.select(); try { y = document.execCommand("copy"); } catch (e) {} t.remove();
        if (y) ok(); else copy.textContent = "Nhấn giữ số để chép";
      }
      if (navigator.clipboard) navigator.clipboard.writeText("0929599292").then(ok, old); else old();
    });
    box.querySelector(".zl-x").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }
  function close() { box.hidden = true; if (back) back.focus({ preventScroll: true }); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="zalo.me/"]');
    if (!a) return;
    if (!box) build();
    back = a; box.querySelector(".zl-copy").textContent = "Sao chép số"; box.hidden = false;
  });
})();
