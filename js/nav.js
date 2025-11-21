/* ---------------- NAV LOGIC ---------------- */

function show(id) {
    const screens = document.querySelectorAll(".screen");
    const nav = document.getElementById("bottom-nav");

    screens.forEach(s => s.style.display = "none");

    document.getElementById(id).style.display = "block";

    const internas = ["curso-screen", "tienda-screen", "perfil-screen"];
    nav.style.display = internas.includes(id) ? "flex" : "none";

    // --- ACTUALIZAR POSICIÓN DEL LOGO ---
    if (id === "inicio-screen") {
        document.body.classList.add("inicio");
        document.body.classList.remove("otro");
    } else {
        document.body.classList.remove("inicio");
        document.body.classList.add("otro");
    }
}


function showCurso() {
    show("curso-screen");
}

// AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    show("inicio-screen"); // ← Muestra solo inicio al empezar
});

function login() {
    const usuario = document.querySelector("#login-screen input:nth-of-type(1)").value;

    if (usuario.trim() === "") {
        alert("Ingresa un usuario");
        return;
    }

    localStorage.setItem("usuario", usuario);
    showCurso();
}

function register() {
    const usuario = document.querySelector("#register-screen input:nth-of-type(1)").value;

    if (usuario.trim() === "") {
        alert("Ingresa un usuario");
        return;
    }

    localStorage.setItem("usuario", usuario);
    showCurso();
}

