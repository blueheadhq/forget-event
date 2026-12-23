// Fiestas de la Sandía — JS principal
//  - scroll suave para los anclas
//  - menú móvil
"use strict";

// Scroll suave hacia los anclas internos, respetando la preferencia
// «reducir movimiento» del sistema. El header sticky se compensa con
// scroll-padding-top en CSS.
(function () {
  var reducido = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducido || !("scrollBehavior" in document.documentElement.style)) return;

  document.documentElement.style.scrollBehavior = "smooth";
})();

// Menú móvil: el botón hamburguesa muestra/oculta la navegación.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Al pulsar un enlace del menú, se cierra (en móvil).
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  // Escape cierra el menú si estaba abierto.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
})();