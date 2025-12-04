// CRUD EQUIPOS
function cargarEquipos() {
  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];
  let lista = document.getElementById("listaEquipos");
  lista.innerHTML = "";
  equipos.forEach((e, i) => {
    lista.innerHTML += `<li>${e.nombre} - ${e.pais}
      <button onclick="eliminarEquipo(${i})">Eliminar</button>
    </li>`;
  });
}

function guardarEquipo(event) {
  event.preventDefault();
  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];
  equipos.push({
    nombre: document.getElementById("nombreEquipo").value,
    pais: document.getElementById("paisEquipo").value
  });
  localStorage.setItem("equipos", JSON.stringify(equipos));
  cargarEquipos();
  event.target.reset();
}

function eliminarEquipo(i) {
  let equipos = JSON.parse(localStorage.getItem("equipos"));
  equipos.splice(i, 1);
  localStorage.setItem("equipos", JSON.stringify(equipos));
  cargarEquipos();
}

// CRUD JUGADORES
function cargarJugadores() {
  let jugadores = JSON.parse(localStorage.getItem("jugadores")) || [];
  let lista = document.getElementById("listaJugadores");
  lista.innerHTML = "";
  jugadores.forEach((j, i) => {
    lista.innerHTML += `<li>${j.nombre} - ${j.edad} años
      <button onclick="eliminarJugador(${i})">Eliminar</button>
    </li>`;
  });
}

function guardarJugador(event) {
  event.preventDefault();
  let jugadores = JSON.parse(localStorage.getItem("jugadores")) || [];
  jugadores.push({
    nombre: document.getElementById("nombreJugador").value,
    edad: document.getElementById("edadJugador").value
  });
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  cargarJugadores();
  event.target.reset();
}

function eliminarJugador(i) {
  let jugadores = JSON.parse(localStorage.getItem("jugadores"));
  jugadores.splice(i, 1);
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  cargarJugadores();
}
