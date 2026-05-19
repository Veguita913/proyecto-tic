const ALU = document.querySelector("#nombre");

/* CAMBIAR NOMBRE */
document.querySelector("h1").addEventListener("click", addNombre);

function addNombre() {

  let nombre = prompt("Indica tu nombre");

  ALU.textContent = nombre;
}

/* VALIDAR FORMULARIO */
function validarFormulario() {

  let nombre = document.getElementById("nombre").value;

  let email = document.getElementById("email").value;

  if (nombre === "") {

    alert("Pon tu nombre");

    return false;
  }

  if (email === "") {

    alert("Pon tu email");

    return false;
  }

  alert("Formulario enviado correctamente");

  return true;
}

/* CAMBIAR COLOR */
function cambiarColor() {

  let color = document.getElementById("colorFondo").value;

  document.body.style.backgroundColor = color;
}
function obtenerUbicacion() {

  document.getElementById("ubicacion").innerHTML =
  "Buscando ubicación...";

  navigator.geolocation.getCurrentPosition(mostrarPosicion);
}

function mostrarPosicion(posicion) {

  document.getElementById("ubicacion").innerHTML =

  "📍 Latitud: " + posicion.coords.latitude +
  "<br>📍 Longitud: " + posicion.coords.longitude;
}