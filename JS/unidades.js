// ============================================
// UNIDADES DE MEDIDA DEMOSTRATIVAS
// Sin conexión con una base de datos.
// ============================================

let unidades = [
    { id: 1, nombre: "Unidad", abreviatura: "und", estado: "Activo" },
    { id: 2, nombre: "Litro", abreviatura: "L", estado: "Activo" },
    { id: 3, nombre: "Galón", abreviatura: "gal", estado: "Activo" },
    { id: 4, nombre: "Juego", abreviatura: "jgo", estado: "Activo" },
    { id: 5, nombre: "Par", abreviatura: "par", estado: "Activo" },
    { id: 6, nombre: "Caja", abreviatura: "cja", estado: "Activo" },
    { id: 7, nombre: "Frasco", abreviatura: "fco", estado: "Activo" },
    { id: 8, nombre: "Rollo", abreviatura: "rol", estado: "Activo" }
];
let siguienteId = 9;

const tabla = document.getElementById("tabla-unidades");
const buscar = document.getElementById("buscar-unidad");
const filtroEstado = document.getElementById("filtro-estado");
const modal = document.getElementById("modal-unidad");
const formulario = document.getElementById("form-unidad");

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
}

function actualizarResumen() {
    document.getElementById("total-registros").textContent = unidades.length;
    document.getElementById("total-activos").textContent = unidades.filter(u => u.estado === "Activo").length;
    document.getElementById("total-inactivos").textContent = unidades.filter(u => u.estado === "Inactivo").length;
}

function renderizarUnidades() {
    const texto = buscar.value.trim().toLocaleLowerCase("es");
    const estado = filtroEstado.value;
    const filtradas = unidades.filter(u =>
        (u.nombre.toLocaleLowerCase("es").includes(texto) ||
         u.abreviatura.toLocaleLowerCase("es").includes(texto)) &&
        (!estado || u.estado === estado)
    );

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtradas.length} de ${unidades.length} unidades`;

    tabla.innerHTML = filtradas.length ? filtradas.map(u => `
        <tr>
            <td>${u.id.toString().padStart(3, "0")}</td>
            <td><span class="nombre-registro">${escaparHTML(u.nombre)}</span></td>
            <td><strong>${escaparHTML(u.abreviatura)}</strong></td>
            <td><span class="badge-estado ${u.estado === "Activo" ? "activo" : "inactivo"}">${u.estado}</span></td>
            <td><div class="acciones-catalogo">
                <button type="button" class="btn-accion" data-accion="editar" data-id="${u.id}" title="Editar"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn-accion estado" data-accion="estado" data-id="${u.id}" title="${u.estado === "Activo" ? "Desactivar" : "Reactivar"}"><i class="fa-solid ${u.estado === "Activo" ? "fa-ban" : "fa-rotate-left"}"></i></button>
            </div></td>
        </tr>
    `).join("") : `<tr><td colspan="5" class="tabla-vacia"><i class="fa-solid fa-ruler-combined"></i> No se encontraron unidades de medida.</td></tr>`;

    actualizarResumen();
}

function abrirModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("unidad-nombre").focus();
}

function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    formulario.reset();
    document.getElementById("unidad-id").value = "";
}

document.getElementById("btn-nueva-unidad").addEventListener("click", () => {
    formulario.reset();
    document.getElementById("unidad-id").value = "";
    document.getElementById("unidad-estado").value = "Activo";
    document.getElementById("titulo-modal").textContent = "Nueva unidad de medida";
    abrirModal();
});

function editarUnidad(id) {
    const unidad = unidades.find(u => u.id === id);
    if (!unidad) return;
    document.getElementById("unidad-id").value = unidad.id;
    document.getElementById("unidad-nombre").value = unidad.nombre;
    document.getElementById("unidad-abreviatura").value = unidad.abreviatura;
    document.getElementById("unidad-estado").value = unidad.estado;
    document.getElementById("titulo-modal").textContent = "Editar unidad de medida";
    abrirModal();
}

tabla.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;
    const id = Number(boton.dataset.id);
    if (boton.dataset.accion === "editar") editarUnidad(id);
    if (boton.dataset.accion === "estado") {
        const unidad = unidades.find(u => u.id === id);
        if (!unidad) return;
        const nuevoEstado = unidad.estado === "Activo" ? "Inactivo" : "Activo";
        if (confirm(`¿Deseas ${nuevoEstado === "Activo" ? "reactivar" : "desactivar"} la unidad ${unidad.nombre}?`)) {
            unidad.estado = nuevoEstado;
            renderizarUnidades();
        }
    }
});

formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const id = Number(document.getElementById("unidad-id").value);
    const nombre = document.getElementById("unidad-nombre").value.trim();
    const abreviatura = document.getElementById("unidad-abreviatura").value.trim();
    const estado = document.getElementById("unidad-estado").value;

    if (!nombre || !abreviatura) return alert("Completa el nombre y la abreviatura.");

    const nombreDuplicado = unidades.some(u => u.nombre.toLocaleLowerCase("es") === nombre.toLocaleLowerCase("es") && u.id !== id);
    if (nombreDuplicado) return alert("Ya existe una unidad con ese nombre.");

    const abreviaturaDuplicada = unidades.some(u => u.abreviatura.toLocaleLowerCase("es") === abreviatura.toLocaleLowerCase("es") && u.id !== id);
    if (abreviaturaDuplicada) return alert("Ya existe una unidad con esa abreviatura.");

    if (id) {
        const unidad = unidades.find(u => u.id === id);
        if (!unidad) return;
        Object.assign(unidad, { nombre, abreviatura, estado });
    } else {
        unidades.push({ id: siguienteId++, nombre, abreviatura, estado });
    }

    renderizarUnidades();
    cerrarModal();
});

[buscar, filtroEstado].forEach(control => {
    control.addEventListener("input", renderizarUnidades);
    control.addEventListener("change", renderizarUnidades);
});

document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
    buscar.value = "";
    filtroEstado.value = "";
    renderizarUnidades();
});
document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);
document.getElementById("btn-cancelar-modal").addEventListener("click", cerrarModal);
modal.addEventListener("click", e => { if (e.target === modal) cerrarModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) cerrarModal(); });

renderizarUnidades();
