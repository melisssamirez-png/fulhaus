

const cartasData = [
  { frente: "FOTOS/purplecard.png", atras: "FOTOS/gus.jpg", clase: "c1" },
  { frente: "FOTOS/purplecard.png", atras: "FOTOS/isa.jpg", clase: "c2" },
  { frente: "FOTOS/purplecard.png", atras: "FOTOS/meli.jpg", clase: "c3" },
  { frente: "FOTOS/purplecard.png", atras: "FOTOS/manuel.jpg", clase: "c4" },
  { frente: "FOTOS/purplecard.png", atras: "FOTOS/tom.jpg", clase: "c5" },
];

const contenedor = document.getElementById("mesa");

cartasData.forEach(data => {
  const carta = document.createElement("div");
  carta.classList.add("carta", data.clase); 

  carta.innerHTML = `
    <div class="cara frente">
      <img src="${data.frente}" alt="Carta frente" />
    </div>
    <div class="cara atras">
      <img src="${data.atras}" alt="Carta atrás" />
    </div>
  `;

  carta.addEventListener("click", () => {
    carta.classList.toggle("volteada");
  });

  contenedor.appendChild(carta);
});

//EXPERIMENTO

// Crear las listas de imágenes, títulos y frases

const imagenes = [
  "FOTOS/FULHAUS.jpg",
  "FOTOS/GUSFUL.jpg",
  "FOTOS/ISAFUL.jpg",
  "FOTOS/MANUELFUL.jpg",
  "FOTOS/TOMFUL.jpg",
  "FOTOS/MELIFUL.jpg",
];

const titulos = [
  "FulHaus",
  "Gustavo",
  "Isabel",
  "Manuel",
  "Tomás",
  "Melissa",
];

const frases = [
  "¿Cuantas manos de póker puedes encontrar?",
  " El bajista (aunque también es un guitarrista excelente) de nuestra banda. Nació en Bogotá el 22 de febrero de 2005. Estudia música en la Universidad de Los Andes. Solo le gusta la torta de tres leches.",
  "Aun con una voz cautivante, Isabel es la tecladista de nuestra banda. Nació en Barrancabermeja el 18 de enero de 2005. Estudia música en la Universidad de Los Andes. Fue el segundo mejor ICFES DE Barrancabermeja.",
  "Aunque toca 25 instrumentos, en este caso, es el baterista de la banda. Nació en Bogotá el 2 de septiembre de 2005. Estudia música en la Universidad de Los Andes y tiene una gatita llamada Mila",
  "Es nuestro guitarrista por excelencia. Nació en Bogotá el 16 de septiembre de 2005. Estudia música en la Universidad de los Andes. Tiene un hermano gemelo.",
  "La vocalista de la banda. Nació en Cali el 18 de febrero dde 2006. Estudia música en la Universidad de Los Andes. Sabe contar hasta 10 en mandarín.",

];

// Trae los elementos del HTML que tienen ese id
const imagen = document.getElementById("foto");
const titulo = document.getElementById("titulo1");
const prediccion = document.getElementById("prediccion1");
const boton = document.getElementById("boton");


// Función para generar un número aleatorio entre un valor mínimo y un máximo
function numeroRandom(min, max) {
  return Math.ceil(Math.random() * (max - min) + min - 1);
}

function generarPrediccion() {
  // Para elegir la misma posición en todas las listas, generar un solo número aleatorio
  const indice = numeroRandom(0, frases.length); // 0, 1, 2, 3

  console.log(indice)

  // Reemplaza el texto del elemento 'titulo' por un título de la lista de títulos elegido aleatoriamente
  titulo.innerText = titulos[indice]; // Entre los [] se pasa el número aleatorio generado arriba

  // Reemplaza la imagen del elemento 'imagen' por una elegida aleatoriamente
  imagen.src = imagenes[indice];

  // Reemplaza el texto del elemento 'predicción' por las frases elegidas aleatoriamente
  prediccion.innerHTML = `<p>${frases[indice]}</p>`;
}

// Ejecuta la función generarPoema() cada vez que hago click en el botón
boton.addEventListener("click", function () {
  generarPrediccion();
});

generarPrediccion();
