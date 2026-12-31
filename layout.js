// Mặt bằng tầng (.mbt: chọn tòa, chọn tầng để đổi ảnh) và layout căn (.ut: chọn loại căn để hiện nhóm ảnh).
(function () {
  function press(list, on) { list.forEach(function (x) { x.setAttribute("aria-pressed", x === on ? "true" : "false"); }); }
  document.querySelectorAll(".mbt").forEach(function (box) {
    var img = box.querySelector(".mbt-fig img"), cap = box.querySelector(".mbt-fig figcaption");
    var tabs = box.querySelectorAll(".mbt-tabs button"), groups = box.querySelectorAll(".mbt-group"), floors = box.querySelectorAll(".mbt-floors button");
    function show(b) {
      press(floors, b);
      img.removeAttribute("srcset"); // còn srcset thì trình duyệt vẫn giữ ảnh cũ
      img.src = b.dataset.src; img.alt = b.dataset.cap;
      cap.textContent = b.dataset.cap + " · bấm ảnh để phóng to";
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        press(tabs, t);
        groups.forEach(function (g, j) { g.hidden = i !== j; });
        show(groups[i].querySelector("button"));
      });
    });
    floors.forEach(function (b) { b.addEventListener("click", function () { show(b); }); });
  });
  document.querySelectorAll(".ut").forEach(function (box) {
    var tabs = box.querySelectorAll(".mbt-tabs button"), panels = box.querySelectorAll(".ut-p");
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { press(tabs, t); panels.forEach(function (p, j) { p.hidden = i !== j; }); });
    });
  });
})();
