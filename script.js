function EmpezarJuego() {
    const mensaje = document.getElementById("mensaje-oculto");
    mensaje.classList.remove("hidden");
    mensaje.classList.add("visible");

    setTimeout(() => {
        window.location.href = "juego.html";
    }, 3000);
}