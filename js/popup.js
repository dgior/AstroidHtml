/* --------------------- POPUP LOGIC --------------------- */

let compraPendiente = null;

function abrirPopup(item) {
    compraPendiente = item;

    document.getElementById("popupTitle").innerText = item.nombre;
    document.getElementById("popupPrice").innerText = `Precio: 🐟 ${item.precio}`;

    document.getElementById("popup").style.display = "flex";
}

function cerrarPopup() {
    document.getElementById("popup").style.display = "none";
}

function confirmarCompra() {
    if (!compraPendiente) return;

    if (coins >= compraPendiente.precio) {
        coins -= compraPendiente.precio;
        coinCount.innerText = coins;

        // Equipar ropa al pingüino
        ponerRopa(compraPendiente.categoria, compraPendiente.layer);

        // Marcar como comprado
        marcarComoComprado(compraPendiente.nombre);
    }

    cerrarPopup();
}

function marcarComoComprado(nombreItem) {
    const items = document.querySelectorAll(".tienda-item");

    items.forEach(item => {
        const nombre = item.children[1].innerText;
        const boton = item.querySelector("button");

        if (nombre === nombreItem) {
            boton.innerText = "✔ Ya lo tienes";
            boton.style.background = "#4CAF50";
            boton.disabled = true;
        }
    });
}
