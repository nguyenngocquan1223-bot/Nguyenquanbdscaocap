// Mặt bằng tầng (.mbt: chọn tòa, chọn tầng để đổi ảnh) và layout căn (.ut: chọn nhóm ảnh, .ut-loc: lọc theo loại căn trong tòa).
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
    var tabs = box.querySelectorAll(".mbt-tabs button"), panels = box.querySelectorAll(".ut-p"), loc = box.querySelectorAll(".ut-loc button");
    var cur = 0, kind = loc.length ? loc[0].dataset.l : "";
    // tòa có nhiều căn: lọc tiếp theo loại căn, đổi tòa vẫn giữ loại đang xem nếu tòa đó có
    function filter() {
      if (!loc.length) return;
      var f = [].slice.call(panels[cur].children), n = {}, on;
      f.forEach(function (x) { n[x.dataset.l] = (n[x.dataset.l] || 0) + 1; });
      if (kind && !n[kind]) kind = f[0].dataset.l;
      loc.forEach(function (b) {
        var k = b.dataset.l; b.hidden = k !== "" && !n[k];
        b.querySelector("small").textContent = k ? n[k] || 0 : f.length;
        if (k === kind) on = b;
      });
      press(loc, on);
      f.forEach(function (x) { x.hidden = kind !== "" && x.dataset.l !== kind; });
      f = f.filter(function (x) { return !x.hidden; });
      f.forEach(function (x, i) { var c = x.querySelector("figcaption"); if (f.length > 2) c.dataset.i = (i + 1) + "/" + f.length; else c.removeAttribute("data-i"); });
      panels[cur].scrollLeft = 0;
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { press(tabs, t); panels.forEach(function (p, j) { p.hidden = i !== j; }); cur = i; filter(); });
    });
    loc.forEach(function (b) { b.addEventListener("click", function () { kind = b.dataset.l; filter(); }); });
    filter();
  });
})();
