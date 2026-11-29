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
        say("Đã nhận thông tin. Tôi sẽ gọi lại cho bạn trong thời gian sớm nhất.", "ok");
      }).catch(function () {
        say('Chưa gửi được. Bạn nhắn Zalo giúp tôi: <a href="https://zalo.me/0929599292" target="_blank" rel="noopener">0929 599 292</a>.', "err");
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
