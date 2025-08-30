// script.js
// ===============================
// Interacciones básicas de NEXUS
// ===============================

// Toggle del menú en móvil
const navBtn = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navBtn && siteNav) {
  navBtn.addEventListener("click", () => {
    const expanded = navBtn.getAttribute("aria-expanded") === "true";
    navBtn.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open");
  });
}

// Simulación de búsqueda
const searchForm = document.querySelector(".search");
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchForm.q.value.trim();
    if (q) {
      alert(`🔎 Buscando: ${q}... (futuro motor de búsqueda aquí)`);
      searchForm.reset();
    }
  });
}

// Botones de proyectos
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Gracias por sumarte 🙌. Esta función se activará en la versión real.");
  });
});

// Experiencias
document.querySelectorAll(".exp-card").forEach((card) => {
  card.addEventListener("click", () => {
    alert("🎨 Experiencia cargando... (demo visual en desarrollo)");
  });
});
