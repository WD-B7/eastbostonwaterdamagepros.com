(function () {
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mnav");
  if (!burger || !menu) { return; }
  function setOpen(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setOpen(!menu.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { setOpen(false); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 900) { setOpen(false); } });
})();
