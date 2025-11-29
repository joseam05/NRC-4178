// Selecciona el botón de hamburguesa (la clase que pegaste en el HTML)
const btn = document.querySelector(".menu-toggle");

// Selecciona el menú horizontal (la clase que renombramos en el HTML)
const menu = document.querySelector(".Menu-Horizontal");

// Al hacer clic en el botón de hamburguesa
btn.addEventListener("click", () => {
  // Alterna (agrega o quita) la clase "active" en el menú
  // Esto hace que se muestre o se oculte (definido en el CSS)
  menu.classList.toggle("active");

  // Opcional: Alternar la clase en el botón si quisieras cambiar el icono de ☰ a X
  // btn.classList.toggle("open");
});
