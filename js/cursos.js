/* ---------------- CURSOS LOGIC ---------------- */

const listaCursos = document.getElementById("listaCursos");
const misCursos = document.getElementById("misCursos");

const yaAgregados = new Set();

const cursos = [
    "HTML Básico",
    "CSS Intermedio",
    "JS Avanzado",
    "Python Intro"
];

// Crear la lista de cursos
cursos.forEach(curso => {
    const item = document.createElement("div");
    item.className = "course-item";

    item.innerHTML = `
        <span><b>${curso}</b></span>
        <button onclick="agregarCurso('${curso}')">Agregar</button>
    `;

    listaCursos.appendChild(item);
});

// Agregar a “Mis Cursos”
function agregarCurso(nombre) {
    if (yaAgregados.has(nombre)) return;

    yaAgregados.add(nombre);

    const nuevo = document.createElement("div");
    nuevo.className = "course-item";
    nuevo.innerHTML = `<b>${nombre}</b>`;

    misCursos.appendChild(nuevo);
}
