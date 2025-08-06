const totalFlores = 16;
const floresCorrectas = new Set();
const seleccionadas = new Set();
const contenedor = document.getElementById("juego-container");
const mensaje = document.getElementById("mensaje");
const mensajeFinal = document.getElementById("mensaje-final");

// Elegimos 3 índices únicos aleatorios entre 0 y 15
while (floresCorrectas.size < 3) {
  floresCorrectas.add(Math.floor(Math.random() * totalFlores));
}

// Crear flores
for (let i = 0; i < totalFlores; i++) {
  const flor = document.createElement("div");
  flor.classList.add("flor");
  flor.dataset.index = i;

  flor.addEventListener("click", () => {
    if (seleccionadas.has(i)) return;

    if (floresCorrectas.has(i)) {
      flor.style.filter = "grayscale(0%) brightness(1.2)";
      seleccionadas.add(i);
      mensaje.textContent = "¡Muy bien mi cielo! 🌷";
    } else {
      flor.style.opacity = "0.4";
      mensaje.textContent = "Uy, esta no es mi cielo… sigue buscando 🌸";
    }

    if (seleccionadas.size === 3) {
      mensajeFinal.classList.remove("hidden");
      mensaje.textContent = "";
    }
  });

  contenedor.appendChild(flor);
}

const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const popup = document.getElementById("popup-mensaje");
const popupTexto = document.getElementById("popup-texto");
const cerrarPopup = document.getElementById("cerrar-popup");

btnSi.addEventListener("click", () => {
  popupTexto.textContent = "Sabía que dirías que sí 🥰 Eres lo mejor que me ha pasado y te amo mucho mi niña 💘";
  popup.classList.remove("hidden");
});

btnNo.addEventListener("click", () => {
  popupTexto.textContent = "Puse dos si, por si de pronto querias decirme que no, no quiero darte la oportunida de que te alejes de mi.💫";
  popup.classList.remove("hidden");
});

cerrarPopup.addEventListener("click", () => {
  popup.classList.add("hidden");
});