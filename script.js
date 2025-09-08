// Cambiar entre secciones
function mostrarSeccion(id) {
  document.querySelectorAll(".seccion").forEach(sec => sec.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}

// Validación formulario
document.getElementById("formContacto").addEventListener("submit", function(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombre").value.trim();
  let telefono = document.getElementById("telefono").value.trim();
  let correo = document.getElementById("correo").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();
  let valido = true;

  // Validaciones
  if (nombre === "") { document.getElementById("errorNombre").style.display = "block"; valido = false; }
  else { document.getElementById("errorNombre").style.display = "none"; }

  if (!/^[0-9]+$/.test(telefono)) { document.getElementById("errorTelefono").style.display = "block"; valido = false; }
  else { document.getElementById("errorTelefono").style.display = "none"; }

  if (!/\S+@\S+\.\S+/.test(correo)) { document.getElementById("errorCorreo").style.display = "block"; valido = false; }
  else { document.getElementById("errorCorreo").style.display = "none"; }

  if (mensaje === "") { document.getElementById("errorMensaje").style.display = "block"; valido = false; }
  else { document.getElementById("errorMensaje").style.display = "none"; }

  // Si todo está OK
  if (valido) {
    document.getElementById("exito").style.display = "block";
  }
});
