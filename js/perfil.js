/* ---------------- PERFIL LOGIC ---------------- */

// Nombre del usuario (puedes cambiarlo dinámicamente luego)
let userName = localStorage.getItem("usuario") || "Invitado";

// Avatar por defecto
let userAvatar = "img/stellaa.png";

// Logros con tus imágenes locales
const logros = [
    { nombre: "Primer paso", icon: "img/TROFE1.png" },
    { nombre: "Alumno dedicado", icon: "img/TROFEO2.png" },
    { nombre: "Comprador experto", icon: "img/TROFEO3.png" },
    { nombre: "Maestro HTML", icon: "img/TROFEO4.png" },
    { nombre: "Maestro CSS", icon: "img/TROFEO5.png" }
];

// 🔥 ESTA ES LA PARTE QUE ARREGLA TODO
window.onload = function () {
    // Nombre
    document.getElementById("profile-username").innerText = userName;

    // Avatar
    document.getElementById("avatar-img").src = userAvatar;

    // Lista de logros
    const lista = document.getElementById("logrosLista");

    logros.forEach(l => {
        const box = document.createElement("div");
        box.className = "logro-box";

        box.innerHTML = `
            <img src="${l.icon}">
            <div>${l.nombre}</div>
        `;

        lista.appendChild(box);
    });

    // Botón de configuración
    document.getElementById("btn-config").addEventListener("click", () => {
        alert("Aquí pondremos editar perfil (cambiar avatar, nombre, etc)");
    });
};
