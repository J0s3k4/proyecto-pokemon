// Escribe aquí tu programa
const urlSupabase = "https://utixttdyiiofbescqsav.supabase.co";
const clavePublicaSupabase = "sb_publishable_I4Hvme-_cGcgyrGwML6Mfw_zJf8Ct5o";
const clienteSupabase = supabase.createClient(
  urlSupabase,
  clavePublicaSupabase,
);
// El equipo de pokemons del jugador 1
// const equipoJugador1 = [
//   {
//     nombre: "Squirtle", // Voy a intentar referenciar el nombre del pokemon con equipoJ1.nombre[0]
//     tipo: "Agua", // La idea de esto es calcular las posibles ventajas por ejemplo vs un tipo fuego
//     vidaActual: 100, // Vida del bicho
//     vidaMaxima: 100, // La barra de vida que voy a usar para tratar de mostrar cuando baja por cada ataque y eso
//     fuerzaAtaque: 18, // Un mínimo de fuerza, mi idea es que depende de lo que eches se sume más o no
//     resistenciaDefensa: 12, // Resistencia que restará el daño cuando le ataquen
//     contadorGolpes: 0, // Cuando llegue a 3 la idea es que evolucione
//     estaEvolucionado: false, // Empieza sin evolucionar
//     nombreEvolucion: "Wartortle", // Nombre evolución
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Placaje", tipo: "Normal", puntosDano: 10 },
//       { nombre: "Pistola Agua", tipo: "Agua", puntosDano: 20 },
//       { nombre: "Burbuja", tipo: "Agua", puntosDano: 12 },
//       { nombre: "Mordisco", tipo: "Normal", puntosDano: 12 },
//     ],
//   },
//   {
//     nombre: "Charmander",
//     tipo: "Fuego",
//     vidaActual: 90,
//     vidaMaxima: 90,
//     fuerzaAtaque: 22,
//     resistenciaDefensa: 8,
//     contadorGolpes: 0,
//     estaEvolucionado: false,
//     nombreEvolucion: "Charmeleon",
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Ascuas", tipo: "Fuego", puntosDano: 25 },
//       { nombre: "Arañazo", tipo: "Normal", puntosDano: 10 },
//       { nombre: "Lanzallamas", tipo: "Fuego", puntosDano: 35 },
//       { nombre: "Malicioso", tipo: "Normal", puntosDano: 4 },
//     ],
//   },
//   {
//     nombre: "Bulbasur",
//     tipo: "Planta",
//     vidaActual: 150,
//     vidaMaxima: 150,
//     fuerzaAtaque: 20,
//     resistenciaDefensa: 10,
//     contadorGolpes: 0,
//     estaEvolucionado: false,
//     nombreEvolucion: "Ivisaur",
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Placaje", tipo: "Normal", puntosDano: 8 },
//       { nombre: "Látigo Cepa", tipo: "Planta", puntosDano: 20 },
//       { nombre: "Drenadoras", tipo: "Planta", puntosDano: 15 },
//       { nombre: "Hoja Afilada", tipo: "Planta", puntosDano: 25 },
//     ],
//   },
// ];

// // El equipo del jugador 2
// const equipoJugador2 = [
//   {
//     nombre: "Pikachu",
//     tipo: "Eléctrico",
//     vidaActual: 95,
//     vidaMaxima: 95,
//     fuerzaAtaque: 24,
//     resistenciaDefensa: 8,
//     contadorGolpes: 0,
//     estaEvolucionado: false,
//     nombreEvolucion: "Raichu",
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Ataque Rápido", tipo: "Normal", puntosDano: 15 },
//       { nombre: "Impactrueno", tipo: "Eléctrico", puntosDano: 20 },
//       { nombre: "Rayo", tipo: "Eléctrico", puntosDano: 45 },
//       { nombre: "Placaje", tipo: "Normal", puntosDano: 12 },
//     ],
//   },
//   {
//     nombre: "Vulpix",
//     tipo: "Fuego",
//     vidaActual: 95,
//     vidaMaxima: 95,
//     fuerzaAtaque: 20,
//     resistenciaDefensa: 10,
//     contadorGolpes: 0,
//     estaEvolucionado: false,
//     nombreEvolucion: "Ninetales",
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Placaje", tipo: "Normal", puntosDano: 10 },
//       { nombre: "Llama", tipo: "Fuego", puntosDano: 20 },
//       { nombre: "Giro Fuego", tipo: "Fuego", puntosDano: 12 },
//       { nombre: "Ataque Rápido", tipo: "Normal", puntosDano: 15 },
//     ],
//   },
//   {
//     nombre: "Psyduck",
//     tipo: "Agua",
//     vidaActual: 105,
//     vidaMaxima: 105,
//     fuerzaAtaque: 19,
//     resistenciaDefensa: 10,
//     contadorGolpes: 0,
//     estaEvolucionado: false,
//     nombreEvolucion: "Golduck",
//     rutaImagen: "",
//     rutaImagenEvolucion: "",
//     listaAtaques: [
//       { nombre: "Arañazo", tipo: "Normal", puntosDano: 13 },
//       { nombre: "Pistola Agua", tipo: "Agua", puntosDano: 20 },
//       { nombre: "Hidrobomba", tipo: "Agua", puntosDano: 10 },
//       { nombre: "Mordisco", tipo: "Normal", puntosDano: 25 },
//     ],
//   },
// ];

/* =======================================================
 En memoria ya vale, ahora hay que usar supabase:
 Este código de a continuación me lo ha dado supabase, con lo que le metí yo de información en las tablas
 
 Pongo este aviso porque seguramente saldrá un copia-pega de varias líneas.
 ======================================================= */
// ============================== DESDE AQUÍ ARRIBA
async function cargarDatosDesdeSupabase() {
  const { data: listaPokemon, error: errorPokemon } = await clienteSupabase
    .from("pokemons")
    .select("*")
    .order("id", { ascending: true });

  const { data: listaAtaques, error: errorAtaques } = await clienteSupabase
    .from("ataques")
    .select("*")
    .order("id", { ascending: true });

  if (errorPokemon || errorAtaques) {
    console.error("Error de Supabase:", errorPokemon, errorAtaques);
    return;
  }

  let todosLosPokemon = listaPokemon.map((pokemon) => ({
    nombre: pokemon.nombre,
    tipo: pokemon.tipo,
    vidaActual: pokemon.vida,
    vidaMaxima: pokemon.vida,
    fuerzaAtaque: pokemon.fuerza,
    resistenciaDefensa: pokemon.defensa,
    contadorGolpes: 0,
    estaEvolucionado: false,
    nombreEvolucion: pokemon.nombre_evolucion,
    rutaImagen: pokemon.imagen,
    rutaImagenEvolucion: pokemon.imagen_evolucion,
    listaAtaques: listaAtaques
      .filter((ataque) => ataque.pokemon_id === pokemon.id)
      .map((ataque) => ({
        nombre: ataque.nombre,
        tipo: ataque.tipo,
        puntosDano: ataque.dano,
      })),
  }));

  equipoJugador1 = todosLosPokemon.slice(0, 3);
  equipoJugador2 = todosLosPokemon.slice(3, 6);

  actualizarPantalla();
  document.getElementById("texto-batalla").textContent =
    "VA A EMPEZAR EL COMBATE, ENTRENADORES.";
}
// ============================== HASTA AQUÍ ABAJO

// Lo que va a controlar el turno de los jugadores en la partida
let indiceActivoJugador1 = 0;
let indiceActivoJugador2 = 0;
let turnoJugador = 1; // Controla a quién le toca jugar (Jugador1 = 1 // Jugador2 = 2)
let partidaTerminada = false;

// TIPOS: Agua, Fuego, Planta, Eléctrico
function calcularVentajaDeTipo(tipoAtaque, tipoDefensor) {
  // Estos if se podrían considerar que es para counters
  if (tipoAtaque === "Agua" && tipoDefensor === "Fuego") return 1.6; // el agua apaga el fuego, no tiene más historia
  if (tipoAtaque === "Fuego" && tipoDefensor === "Planta") return 1.4; // el fuego incendia la planta pero hay que ver si la planta esta verde o no por la resistencia, entonces es counter pero no al 100%
  if (tipoAtaque === "Eléctrico" && tipoDefensor === "Agua") return 1.5; // El agua conduce la electricidad entonces unu ataque rayo normal hace el doble de daño a un tipo agua
  if (tipoAtaque === "Planta" && tipoDefensor === "Agua") return 1.6; // este es un counter bastante complejo porque técnicamente el agua hace crecer las plantas entonces siguiendo esa lógica se potenciaría con cada ataque

  // Luego para ataques más normalitos:
  if (tipoAtaque === "Fuego" && tipoDefensor === "Agua") return 0.3; //El fuego apenas hace daño al agua
  if (tipoAtaque === "Agua" && tipoDefensor === "Planta") return 0.3; // Este en verdad es más de lo mismo

  return 1; // Los demás ataques que puedan haber creo que son más irrelevantes, harán dano normal
}

// Para actualizar panatalla pillamos HTML
function actualizarPantalla() {
  // Vsmoa a coger primero los objetos de pokemon porque sino no tiene sentido la pantalla
  let pokemonActivoJugador1 = equipoJugador1[indiceActivoJugador1];
  // Para el html, voy a empezar de izquierda a derecha con el prototipo que hicimos en clase
  document.getElementById("nombre-tarjeta-j1").textContent =
    pokemonActivoJugador1.nombre;

  document.getElementById("tipo-info-j1").textContent =
    "tipo: " + pokemonActivoJugador1.tipo;

  document.getElementById("golpes-j1").textContent =
    pokemonActivoJugador1.contadorGolpes;

  document.getElementById("imagen-j1").src = pokemonActivoJugador1.rutaImagen;

  //Esta parte de pillar la vida tiene 2 funcionalidades: coger la vida en sí y darle un contenido un poco más dinámico para que se vea mejor
  document.getElementById("texto-vida-j1").textContent =
    "hp: " +
    pokemonActivoJugador1.vidaActual +
    "--" +
    pokemonActivoJugador1.vidaMaxima;

  let porcentajeVidaJugador1 =
    (pokemonActivoJugador1.vidaActual / pokemonActivoJugador1.vidaMaxima) * 100;

  document.getElementById("relleno-vida-j1").style.width =
    porcentajeVidaJugador1 + "%";

  // PARTE JUGADOR 2 (estamos yendo de izquierda a derecha)
  let pokemonActivoJugador2 = equipoJugador2[indiceActivoJugador2];

  document.getElementById("nombre-tarjeta-j2").textContent =
    pokemonActivoJugador2.nombre;

  document.getElementById("tipo-tarjeta-j2").textContent =
    "tipo:" + pokemonActivoJugador2.tipo;

  document.getElementById("golpes-j2").textContent =
    pokemonActivoJugador2.contadorGolpes;

  document.getElementById("imagen-j2").src = pokemonActivoJugador2.rutaImagen;

  document.getElementById("texto-vida-j2").textContent =
    "hp: " +
    pokemonActivoJugador2.vidaActual +
    "--" +
    pokemonActivoJugador2.vidaMaxima;

  // Ahora hacemos lo mismo para lo de la vida del pokemon
  let porcentajeVidaJugador2 =
    (pokemonActivoJugador2.vidaActual / pokemonActivoJugador2.vidaMaxima) * 100;

  document.getElementById("relleno-vida-j2").style.width =
    porcentajeVidaJugador2 + "%";

  let cartelTurno = document.getElementById("cartel-turno");
  if (!partidaTerminada) {
    cartelTurno.textContent = "Turno del jugador " + turnoJugador;

    // Esto es para, dependiendo de que jugador sea, meta un color u otro.
    cartelTurno.className =
      turnoJugador === 1 ? "banner-turno turno-j1" : "banner-turno turno-j2";
  }
  dibujarBotonesDeAtaque();
  dibujarFichasDeEquipos();
}

function dibujarFichasDeEquipos() {
  // cogemos lo contenedores de donde irán los pokemons debajo del perfil del entrenador
  let contenedorEquipoJugador1 = document.getElementById("equipo-j1");
  let contenedorEquipoJugador2 = document.getElementById("equipo-j2");

  // vaciamos para que no nos de el mismo error de duplicación infinita
  contenedorEquipoJugador1.innerHTML = "";
  contenedorEquipoJugador2.innerHTML = "";

  for (let posicion = 0; posicion < equipoJugador1.length; posicion++) {
    let pokemonActual = equipoJugador1[posicion];
    let botonFicha = document.createElement("button"); // para que coga forma
    botonFicha.textContent = pokemonActual.nombre[0]; // cogemos la inicial del pokemon
    botonFicha.className = "ficha-pokemon";

    //si está muerto en pokemon se usa el "debilitado" en rojo

    if (pokemonActual.vidaActual <= 0) {
      botonFicha.classList.add("debilitado");
    } else if (posicion === indiceActivoJugador1) {
      botonFicha.classList.add("activo");
    }

    // al hacer click llamamos a cambiarDePokemon y le pasamos el jugador 1 y su posicion
    botonFicha.onclick = () => {
      cambiarDePokemon(1, posicion);
    };

    contenedorEquipoJugador1.appendChild(botonFicha);
  }

  for (let posicion = 0; posicion < equipoJugador2.length; posicion++) {
    let pokemonActual = equipoJugador2[posicion];
    let botonFicha = document.createElement("button");
    botonFicha.textContent = pokemonActual.nombre[0];
    botonFicha.className = "ficha-pokemon";

    if (pokemonActual.vidaActual <= 0) {
      botonFicha.classList.add("debilitado");
    } else if (posicion === indiceActivoJugador2) {
      botonFicha.classList.add("activo");
    }

    botonFicha.onclick = () => {
      cambiarDePokemon(2, posicion);
    };
    contenedorEquipoJugador2.appendChild(botonFicha);
  }
}

function dibujarBotonesDeAtaque() {
  // aqui añadiremos los botones de ataque
  let contenedorAtaquesJugador1 = document.getElementById("ataques-j1");
  let contenedorAtaquesJugador2 = document.getElementById("ataques-j2");

  let pokemonActivoJugador1 = equipoJugador1[indiceActivoJugador1];
  let pokemonActivoJugador2 = equipoJugador2[indiceActivoJugador2];

  //borra los ataques del turno anterior porque sino se sobresaturan
  contenedorAtaquesJugador1.innerHTML = "";
  contenedorAtaquesJugador2.innerHTML = "";

  // Al tener definido un numero de ataque que cuenta la evolución voy a jugar con ellos para los botones de ataque
  //Jugador 1
  for (
    let numeroAtaque = 0;
    numeroAtaque < pokemonActivoJugador1.listaAtaques.length;
    numeroAtaque++
  ) {
    // Ahora vamos a crear el boton y meterlo en html
    let ataqueActual = pokemonActivoJugador1.listaAtaques[numeroAtaque];
    let botonAtaque = document.createElement("button"); // creamos el boton
    botonAtaque.textContent = ataqueActual.nombre; // el nombre del ataque para el boton
    botonAtaque.className = "boton-ataque"; // la clase que lo identifica

    botonAtaque.disabled = turnoJugador !== 1 || partidaTerminada; //básicamente mira si no es turno del jugdaor 1 le "congela" los ataques y no puede hacer nada hasta que vuelva su turno

    // Vamos a crear una llamada a realizarAtaque
    botonAtaque.onclick = () => {
      realizarAtaque(numeroAtaque);
    };
    contenedorAtaquesJugador1.appendChild(botonAtaque);
  }

  //jugador 2
  for (
    let numeroAtaque = 0;
    numeroAtaque < pokemonActivoJugador2.listaAtaques.length;
    numeroAtaque++
  ) {
    let ataqueActual = pokemonActivoJugador2.listaAtaques[numeroAtaque];
    let botonAtaque = document.createElement("button");
    botonAtaque.textContent = ataqueActual.nombre;
    botonAtaque.className = "boton-ataque";

    //si no es el turno del jugador 2 o se acabó el juego, bloqueamos sus habilidades
    botonAtaque.disabled = turnoJugador !== 2 || partidaTerminada;

    botonAtaque.onclick = () => {
      realizarAtaque(numeroAtaque);
    };

    contenedorAtaquesJugador2.appendChild(botonAtaque);
  }
}

function cambiarDePokemon(numeroJugador, nuevaPosicion) {
  //si la partida termina o el rival intenta tocar las fichas del rival
  if (partidaTerminada || turnoJugador !== numeroJugador) return;

  //cambio para jugador1 (si el pokemon elegido está vivo)
  if (
    numeroJugador === 1 &&
    equipoJugador1[nuevaPosicion].vidaActual > 0 &&
    nuevaPosicion !== indiceActivoJugador1
  ) {
    indiceActivoJugador1 = nuevaPosicion;
    document.getElementById("texto-batalla").textContent =
      "Jugador 1 sacó a " + equipoJugador1[indiceActivoJugador1].nombre;
    turnoJugador = 2; // pasamos al otro
    actualizarPantalla();
  } else if (
    numeroJugador === 2 &&
    equipoJugador2[nuevaPosicion].vidaActual > 0 &&
    nuevaPosicion !== indiceActivoJugador2
  ) {
    indiceActivoJugador2 = nuevaPosicion;
    document.getElementById("texto-batalla").textContent =
      "Jugador 2 sacó a " + equipoJugador2[indiceActivoJugador2].nombre;
    turnoJugador = 1; //para al jugador 1 nuevamente
    actualizarPantalla();
  }
}

function realizarAtaque(numeroAtaqueElegido) {
  if (partidaTerminada) return;

  //**vemos quien ataca y quien recibe golpes
  // asignamos el valor automático de quien es el que está ahora
  let pokemonAtacante =
    turnoJugador === 1
      ? equipoJugador1[indiceActivoJugador1]
      : equipoJugador2[indiceActivoJugador2];

  let pokemonDefensor =
    turnoJugador === 1
      ? equipoJugador2[indiceActivoJugador2]
      : equipoJugador1[indiceActivoJugador1];

  let ataqueUsado = pokemonAtacante.listaAtaques[numeroAtaqueElegido];

  //**ahora calculamos el daño teniendo en cuenta la tablita que hice más arribva
  let multiplicadorVentaja = calcularVentajaDeTipo(
    ataqueUsado.tipo,
    pokemonDefensor.tipo,
  );

  let danoTotal = Math.floor(
    (ataqueUsado.puntosDano +
      pokemonAtacante.fuerzaAtaque -
      pokemonDefensor.resistenciaDefensa) *
      multiplicadorVentaja,
  ); // le añadimos coma para que no de fallos de tipado

  //para que siempre haga al menos 5 puntos de daño, sino no tiene sentido
  if (danoTotal < 5) danoTotal = 5;

  // Restamos vida al defensor
  pokemonDefensor.vidaActual = Math.max(
    0,
    pokemonDefensor.vidaActual - danoTotal,
  );

  // IMportante para tener en cuenta en la cuenta de golpes para su evolución
  pokemonAtacante.contadorGolpes++;

  // Mensaje
  let mensajeCombate =
    pokemonAtacante.nombre +
    " usó " +
    ataqueUsado.nombre +
    "(-" +
    danoTotal +
    " HP)."; //creo que así está mas o menos bien formulado
  if (multiplicadorVentaja > 1) mensajeCombate += "Esta de lujo este ataque!!";
  if (multiplicadorVentaja < 1)
    mensajeCombate += "Creo que habían mejores ataques...";

  //** Comprobamos si el ataacante llega o ha llegado a 3 golpes
  //que esté en 3 golpes y no haya evolucionado
  if (
    pokemonAtacante.contadorGolpes === 3 &&
    !pokemonAtacante.estaEvolucionado
  ) {
    pokemonAtacante.estaEvolucionado = true;
    pokemonAtacante.nombre = pokemonAtacante.nombreEvolucion;
    pokemonAtacante.rutaImagen = pokemonAtacante.rutaImagenEvolucion;
    pokemonAtacante.fuerzaAtaque += 10;
    pokemonAtacante.vidaMaxima += 20;
    pokemonAtacante.vidaActual += 20;
    mensajeCombate += "¡¡¡" + pokemonAtacante.nombre + " ha evolucionadooo!! ";
  }

  //** vemos si se ha cargado al otro pokemon
  if (pokemonDefensor.vidaActual === 0) {
    mensajeCombate += " ¡ " + pokemonDefensor.nombre + " se debilitó! ";
    buscarSiguientePokemonVivo();
  }
  //mostramos más cosillas por pantalla
  document.getElementById("texto-batalla").textContent = mensajeCombate;

  //cambiamos turno porque se supone que ha palmado
  turnoJugador = turnoJugador === 1 ? 2 : 1;
  actualizarPantalla();
}

function buscarSiguientePokemonVivo() {
  if (turnoJugador === 1) {
    //buscamos en el equipo del jugador 2 el PRIMER POKEMON que tenga vida
    let posicionSiguente = equipoJugador2.findIndex(function (pokemon) {
      return pokemon.vidaActual > 0; // vida mayor a 0
    });

    //si devuelve -1 es que NO hay pokemons vivos
    if (posicionSiguente === -1) {
      partidaTerminada = true;
      document.getElementById("cartel-turno").textContent =
        "GANÓ EL JUGADOR 1. SIUUUUUU!!";
    } else {
      indiceActivoJugador2 = posicionSiguente;
    }
  } else {
    //Buscamos en el equipo del jugador 1 el PRIMER POJEMON QUE TENGA VIDA
    let posicionSiguente = equipoJugador1.findIndex(function (pokemon) {
      return pokemon.vidaActual > 0;
    });

    if (posicionSiguente === -1) {
      partidaTerminada = true;
      document.getElementById("cartel-turno").textContent =
        "GANÓ EL JUGADOR 2!!!!!";
    } else {
      indiceActivoJugador1 = posicionSiguente;
    }
  }
}
// si alguien entra sin iniciar sesión, en teoría lo devuelve a index
if (!sessionStorage.getItem("usuarioLogueado")) {
  window.location.href = "index.html";
} else {
  cargarDatosDesdeSupabase();
}
// por ultimo: inicio del juego al cargar la página
cargarDatosDesdeSupabase();
actualizarPantalla();
document.getElementById("texto-batalla").textContent =
  "VA A EMPEZAR EL COMBATE, ENTRENADORES.";
