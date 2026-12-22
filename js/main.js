/* =========================================================================
   main.js — Comportamiento COMÚN a todas las páginas

   Se carga en todas las páginas con:
       <script src="js/main.js" defer></script>

   1. Menú móvil (botón ☰).
   2. Desplegable "Cursos gratuitos" (flecha ▾).
   3. Botón "volver arriba".
   4. Escribe el año actual en el pie de página.

   Los ids que necesita (menuButton, navLinks, coursesDropdown, backToTop)
   están en la cabecera y el pie, que son iguales en todas las páginas.
   Si falta alguno, esa parte simplemente no se activa (no da error).
   ========================================================================= */

(function () {
  "use strict";

  const menuButton = document.getElementById("menuButton");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.querySelector(".nav-dropdown");
  const dropdownButton = document.getElementById("coursesDropdown");
  const backToTop = document.getElementById("backToTop");

  /* ---- Funciones auxiliares ------------------------------------------ */

  function cerrarDesplegable() {
    if (!dropdown || !dropdownButton) return;
    dropdown.classList.remove("open");
    dropdownButton.setAttribute("aria-expanded", "false");
  }

  function cerrarMenu() {
    if (!navLinks || !menuButton) return;
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  /* ---- 1. Menú móvil -------------------------------------------------- */

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const abierto = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(abierto));
    });

    // Al elegir una opción, se cierra el menú
    navLinks.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", () => {
        cerrarMenu();
        cerrarDesplegable();
      });
    });
  }

  /* ---- 2. Desplegable "Cursos gratuitos" ------------------------------ */

  if (dropdown && dropdownButton) {
    dropdownButton.addEventListener("click", (evento) => {
      evento.stopPropagation(); // para que no lo cierre el clic "fuera" de abajo
      const abierto = dropdown.classList.toggle("open");
      dropdownButton.setAttribute("aria-expanded", String(abierto));
    });

    // Se cierra al pulsar fuera del desplegable
    document.addEventListener("click", (evento) => {
      if (!dropdown.contains(evento.target)) cerrarDesplegable();
    });

    // ...y con la tecla Escape
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") {
        cerrarDesplegable();
        cerrarMenu();
      }
    });
  }

  /* ---- 3. Botón "volver arriba" --------------------------------------- */
  // Aparece al bajar más de 300 px (la clase .visible está en estilos.css)

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 300);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- 4. Año del copyright ------------------------------------------- */
  // En el HTML: <span data-year>2026</span>  (el número es solo un respaldo)

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
