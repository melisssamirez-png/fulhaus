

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

];

const titulos = [
  "Gus",
  "Isa",
  "Fandiño",
  "Tom",
  "Meli",
  "CLICK DE NUEVO",
];

const frases = [
  "Bajista. No se escucha. Kinda funny.",
  "Hermosa, magnífica, espectacular, tecladista dotada de talento.",
  "Bateria, es mandón, toca 25 instrumentos.",
  "Guitarrista, se enoja cuando tiene hambre. ¡JAZZ!",
  "Vocalista, líder de la banda, escribe las mejores letras.¡es PERFECTA!",
  "¡Somos FulHaus!",

];

// Trae los elementos del HTML que tienen ese id
const imagen = document.getElementById("foto");
const titulo = document.getElementById("titulo1");
const prediccion = document.getElementById("prediccion1");
const boton = document.getElementById("boton");
