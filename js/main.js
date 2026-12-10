// Muestra solo la sección que indica la parte # de la URL
function mostrar() {
  let id = location.hash.slice(1);        // "#estudios" -> "estudios"
  if (!document.getElementById(id)) {
    id = "inicio";                        // sin hash o hash raro -> inicio
  }

  document.querySelectorAll(".vista").forEach(function (vista) {
    vista.classList.toggle("d-none", vista.id !== id);
  });
}

window.addEventListener("hashchange", mostrar);
mostrar();
