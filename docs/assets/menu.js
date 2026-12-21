// Collapsible main menu on small screens. Without JavaScript the menu stays visible.
(function () {
  var button = document.querySelector(".menu-button");
  var header = document.querySelector(".site-header");
  if (!button || !header) return;
  header.classList.add("has-menu-button");
  button.hidden = false;
  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    header.classList.toggle("menu-open", !open);
  });
})();
