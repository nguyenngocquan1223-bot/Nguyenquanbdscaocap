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
        say('Chưa gửi được. Anh/Chị nhắn Zalo giúp em: <a href="https://zaloapp.com/qr/p/6llb0mqdgtsx" target="_blank" rel="noopener">0929 599 292</a>.', "err");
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

/* Nút Zalo. Link zalo.me/<số điện thoại> báo "Trang này không tìm thấy", nên dùng link lấy từ mã QR Zalo của Quân.
   - Android: mở thẳng link trong nút. - iPhone, iPad: gọi app bằng zalo://. - Máy tính: hiện mã QR để quét.
   Lần nào bấm cũng để sẵn khung nhỏ trên web: Zalo không mở thì khách vẫn sao chép số, gọi hoặc nhắn SMS được.
   Đổi tài khoản Zalo: thay mã trong mọi link zaloapp.com/qr/p/, biến MA dưới đây và ảnh zalo-qr.webp. */
(function () {
  var MA = "6llb0mqdgtsx", ua = navigator.userAgent, box = null, back = null;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var may = !ios && !/Android|Mobile/i.test(ua);
  var CSS = ".zl-box { position: fixed; z-index: 60; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 20px); transform: translateX(-50%); box-sizing: border-box; width: min(400px, calc(100vw - 28px)); padding: 18px; background: #fff; color: #0E2230; border-radius: 18px; box-shadow: 0 18px 50px -10px rgba(0, 0, 0, .5); font: 500 .95rem/1.45 var(--f-body, system-ui, sans-serif) } .zl-box[hidden] { display: none } .zl-box b { display: block; font-size: 1.08rem; padding-right: 40px } .zl-box p { margin: .35rem 0 .6rem; color: #46535E } .zl-so { display: block; font-size: 1.5rem; letter-spacing: .02em; user-select: all; -webkit-user-select: all } .zl-row { display: flex; gap: 8px; margin-top: .8rem } .zl-row > * { flex: 1 1 0; display: grid; place-items: center; min-height: 46px; padding: 0 6px; border: 0; border-radius: 12px; background: #EAF1F6; color: #0E2230; font-family: inherit; font-weight: 700; font-size: .9rem; line-height: 1.15; text-align: center; text-decoration: none; cursor: pointer } .zl-row .zl-copy { background: #0068FF; color: #fff; flex-grow: 1.25 } .zl-x { position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; border: 0; background: none; color: #46535E; font: 400 1.7rem/1 system-ui; cursor: pointer } .zl-box :focus-visible { outline: 3px solid #0E2230; outline-offset: 2px } .zl-qr { display: grid; grid-template-columns: 132px 1fr; gap: 16px; align-items: center } .zl-qr img { width: 132px; height: 132px; display: block; border-radius: 8px }";
  function build() {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement("div");
    box.className = "zl-box"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Liên hệ qua Zalo");
    var so = '<strong class="zl-so">0929 599 292</strong>';
    box.innerHTML = '<button type="button" class="zl-x" aria-label="Đóng">×</button>' + (may
      ? '<div class="zl-qr"><img src="/zalo-qr.webp" width="132" height="132" alt="Mã QR Zalo của Nguyễn Quân"><div><b>Nhắn Zalo cho Quân</b><p>Mở app Zalo trên điện thoại rồi quét mã này.</p>' + so + '</div></div>'
      : '<b>Zalo không mở được?</b><p>Anh/Chị sao chép số, mở app Zalo rồi dán vào ô tìm kiếm, hoặc gọi trực tiếp cho em.</p>' + so) +
      '<div class="zl-row"><button type="button" class="zl-copy">Sao chép số</button>' + (may
      ? '<a href="zalo://conversation?phone=0929599292">Mở Zalo trên máy</a>'
      : '<a href="tel:0929599292">Gọi điện</a><a href="sms:0929599292">SMS</a>') + '</div>';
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
    var a = e.target.closest && e.target.closest('a[href*="zaloapp.com/qr/"]');
    if (!a) return;
    if (may) e.preventDefault();
    else if (ios) { e.preventDefault(); location.href = "zalo://qr/p/" + MA; }
    if (!box) build();
    back = a; box.querySelector(".zl-copy").textContent = "Sao chép số"; box.hidden = false;
  });
})();

/* Khung ảnh phóng to: chạm vào ảnh để xem lớn đúng điểm vừa chạm, kéo để xem các phần khác, chạm lần nữa để thu lại. */
(function () {
  var lb = document.getElementById("lightbox"), img = document.getElementById("lb-img");
  if (!lb || !img) return;
  var hint = document.createElement("div");
  hint.className = "lb-hint";
  hint.setAttribute("aria-hidden", "true");
  lb.appendChild(hint);

  // Rộng tối đa 3,2 lần màn hình; ảnh quá nhỏ vẫn phóng ít nhất 1,8 lần trên điện thoại.
  function big() {
    var w = innerWidth, t = Math.min(img.naturalWidth, w * 3.2);
    return w <= 860 ? Math.max(t, w * 1.8) : t;
  }
  // Ảnh dẹt hoặc hẹp hơn màn hình vẫn nằm giữa khi phóng to, không nhảy lên mép trên.
  function giua() {
    img.style.marginTop = Math.max(0, (innerHeight - img.offsetHeight) / 2) + "px";
    img.style.marginLeft = Math.max(0, (innerWidth - img.offsetWidth) / 2) + "px";
  }
  function bo() { lb.classList.remove("zoom"); img.style.width = img.style.marginTop = img.style.marginLeft = ""; }
  function reset() {
    bo();
    var can = img.naturalWidth > 0 && big() > img.getBoundingClientRect().width * 1.25;
    img.classList.toggle("can-zoom", can);
    hint.hidden = !can;
    hint.textContent = (matchMedia("(pointer: coarse)").matches ? "Chạm" : "Bấm") + " vào ảnh để xem lớn";
  }
  img.addEventListener("load", reset);
  img.addEventListener("click", function (e) {
    if (lb.classList.contains("zoom")) { reset(); return; }
    if (!img.classList.contains("can-zoom")) return;
    var r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    lb.classList.add("zoom");
    img.style.width = big() + "px"; giua();
    lb.scrollLeft = fx * img.offsetWidth - innerWidth / 2;
    lb.scrollTop = fy * img.offsetHeight - innerHeight / 2;
    hint.textContent = matchMedia("(pointer: coarse)").matches ? "Kéo để xem, chạm để thu nhỏ" : "Cuộn để xem, bấm để thu nhỏ";
    setTimeout(function () { if (lb.classList.contains("zoom")) hint.hidden = true; }, 2500);
  });
  // Đang phóng to mà chạm vào nền thì thu nhỏ trước, chưa đóng ảnh.
  lb.addEventListener("click", function (e) { if (e.target === lb && lb.classList.contains("zoom")) { e.stopImmediatePropagation(); reset(); } }, true);
  new MutationObserver(function () { if (lb.hidden) { bo(); hint.hidden = true; } })
    .observe(lb, { attributes: true, attributeFilter: ["hidden"] });
})();

/* Bộ ảnh: đánh số "3/10" dưới từng ảnh; trong khung phóng to có nút trước, sau, vuốt ngang hoặc phím mũi tên để xem lần lượt. */
(function () {
  document.querySelectorAll(".gal, .gallery, .pgrid").forEach(function (g) {
    var c = g.querySelectorAll(":scope > figure > figcaption"), n = g.querySelectorAll(":scope > figure").length;
    if (n > 2) c.forEach(function (x, i) { x.dataset.i = (i + 1) + "/" + n; });
  });
  var lb = document.getElementById("lightbox"), img = document.getElementById("lb-img");
  if (!lb || !img) return;
  var list = [], k = 0, x0 = 0, y0 = 0, one = false;
  var cap = document.createElement("div"); cap.className = "lb-cap"; lb.appendChild(cap);
  function nut(cls, ten, d, buoc) {
    var b = document.createElement("button"); b.type = "button"; b.className = "lb-nav " + cls; b.hidden = true; b.setAttribute("aria-label", ten);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
    b.addEventListener("click", function (e) { e.stopPropagation(); di(buoc); });
    lb.appendChild(b); return b;
  }
  var truoc = nut("lb-prev", "Ảnh trước", "m14.5 5-7 7 7 7", -1), sau = nut("lb-next", "Ảnh sau", "m9.5 5 7 7-7 7", 1);
  function ghi() {
    var nhieu = list.length > 1;
    truoc.hidden = sau.hidden = !nhieu;
    cap.textContent = "";
    if (nhieu) { var b = document.createElement("b"); b.textContent = (k + 1) + "/" + list.length; cap.appendChild(b); }
    cap.appendChild(document.createTextNode(list[k] ? list[k].alt : ""));
  }
  function di(buoc) {
    if (list.length < 2 || lb.classList.contains("zoom")) return;
    k = (k + buoc + list.length) % list.length;
    var im = list[k]; img.src = im.currentSrc && !im.srcset ? im.currentSrc : im.src; img.alt = im.alt; ghi();
    new Image().src = list[(k + buoc + list.length) % list.length].src;
    var g = im.closest(".gal, .gallery, .pgrid"), f = im.closest("figure"); // đóng khung thì hàng ảnh đứng đúng ảnh vừa xem
    if (g && f && g.scrollWidth > g.clientWidth + 4) g.scrollLeft += f.getBoundingClientRect().left - g.getBoundingClientRect().left - 16;
  }
  document.addEventListener("click", function (e) {
    var im = e.target.closest && e.target.closest("img.zoomable");
    if (!im) return;
    var g = im.closest(".gal, .gallery, .pgrid");
    list = g ? [].slice.call(g.querySelectorAll("img.zoomable")).filter(function (x) { return !x.closest("figure[hidden]"); }) : [im]; k = Math.max(0, list.indexOf(im)); ghi();
  });
  document.addEventListener("keydown", function (e) { if (!lb.hidden && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); di(e.key === "ArrowRight" ? 1 : -1); } });
  lb.addEventListener("touchstart", function (e) { one = e.touches.length === 1 && !lb.classList.contains("zoom"); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    var v = window.visualViewport; if (!one || (v && v.scale > 1.05)) return; one = false;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) di(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* Tour 360°: bấm ảnh bìa mới nạp khung tour; nút "Đóng tour" trả lại ảnh bìa.
   Không có JavaScript thì ảnh bìa là link mở tour ở tab mới. */
(function () {
  document.querySelectorAll("a.t360[data-src]").forEach(function (a) {
    var o = a.parentNode, khung = null, dong = document.createElement("button");
    dong.type = "button"; dong.className = "t360-dong"; dong.textContent = "Đóng tour"; dong.hidden = true;
    o.insertAdjacentElement("afterend", dong);
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      khung = document.createElement("iframe");
      khung.title = a.getAttribute("aria-label").replace("Mở tour", "Tour");
      khung.allow = "xr-spatial-tracking; gyroscope; accelerometer; fullscreen";
      khung.allowFullscreen = true;
      khung.src = a.dataset.src;
      a.hidden = true; dong.hidden = false;
      o.classList.add("mo"); o.appendChild(khung);
      o.scrollIntoView({ block: "center" });
    });
    dong.addEventListener("click", function () {
      khung.remove(); khung = null;
      o.classList.remove("mo"); a.hidden = false; dong.hidden = true;
      a.focus({ preventScroll: true }); o.scrollIntoView({ block: "nearest" });
    });
  });
})();
