/* ---------------- TIENDA LOGIC ---------------- */

let coins = 100;

const ropaLista = document.getElementById("ropaLista");
const coinCount = document.getElementById("coinCount");

const ropa = [
    { nombre:"Gorro", categoria:"gorro", icon:"img/gorro.png", precio:15 },
    { nombre:"Bufanda", categoria:"accesorio", icon:"img/bufanda.png", precio:10 },
    { nombre:"Chaqueta", categoria:"camisa", icon:"img/chaqueta.png", precio:20 },
    { nombre:"Sombrero Azul", categoria:"gorro", icon:"img/gorro.png", precio:20 },
    { nombre:"Sombrero Gris", categoria:"gorro", icon:"img/sombrero.png", precio:25 },
    { nombre:"Shorts", categoria:"camisa", icon:"img/pantalonesblue.png", precio:15 },
    { nombre:"Falda", categoria:"camisa", icon:"img/falda.png", precio:15 },
    { nombre:"Moño", categoria:"accesorio", icon:"img/falda.png", precio:25 }
];


// Render tienda
ropa.forEach(item => {
    const box = document.createElement("div");
    box.className = "tienda-item";

    box.innerHTML = `
        <img src="${item.icon}">
        <div>${item.nombre}</div>
        <div class="precio">🐟 ${item.precio}</div>
        <button onclick='abrirPopup(${JSON.stringify(item)})'>Comprar</button>
    `;

    ropaLista.appendChild(box);
});

// Aplicar ropa al pingüino
function ponerRopa(categoria, imagen) {
    // No hace nada porque quitamos las capas
}
