// Fiestas de la Sandía — JS principal
// Se completará en pasos posteriores:
//  - scroll suave (paso 6)
"use strict";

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

// Selector de paleta en vivo: los botones de la sección «Paleta»
// conmutan la clase .palette-N del <body>. La paleta definitiva
// se fija editando la clase del <body> en index.html.
(function () {
  var botones = document.querySelectorAll(".paleta-btn");
  var aviso = document.getElementById("paleta-aviso");
  if (!botones.length) return;

  var nombres = {
    1: "Sandía clásica",
    2: "Atardecer en la playa",
    3: "Sandía néon / feria nocturna",
  };

  botones.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var numero = btn.getAttribute("data-palette");
      document.body.className = "palette-" + numero;

      botones.forEach(function (otro) {
        var activa = otro === btn;
        otro.classList.toggle("is-active", activa);
        otro.setAttribute("aria-pressed", String(activa));
      });

      if (aviso) {
        aviso.textContent =
          "Paleta «" + nombres[numero] + "» aplicada. " +
          "Para fijarla, edita la clase del <body> en index.html.";
      }
    });
  });
})();