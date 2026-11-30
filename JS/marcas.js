// ============================================
// MARCAS DEMOSTRATIVAS
// Sin conexión con una base de datos.
// ============================================

let marcas = [
    { id: 1, nombre: "Bosch", descripcion: "Componentes eléctricos, filtros y repuestos automotrices.", estado: "Activo" },
    { id: 2, nombre: "Brembo", descripcion: "Sistemas y componentes de frenos.", estado: "Activo" },
    { id: 3, nombre: "NGK", descripcion: "Bujías y componentes del sistema de encendido.", estado: "Activo" },
    { id: 4, nombre: "Mann-Filter", descripcion: "Filtros de aceite, aire, combustible y habitáculo.", estado: "Activo" },
    { id: 5, nombre: "Mobil", descripcion: "Aceites, lubricantes y fluidos automotrices.", estado: "Activo" },
    { id: 6, nombre: "Philips", descripcion: "Iluminación y focos para vehículos.", estado: "Activo" },
    { id: 7, nombre: "Monroe", descripcion: "Amortiguadores y componentes de suspensión.", estado: "Activo" },
    { id: 8, nombre: "SKF", descripcion: "Rodamientos y componentes de transmisión.", estado: "Activo" },
    { id: 9, nombre: "Gates", descripcion: "Correas y componentes para motor.", estado: "Activo" }
];
let siguienteId = 10;

const tabla = document.getElementById("tabla-marcas");
const buscar = document.getElementById("buscar-marca");
const filtroEstado = document.getElementById("filtro-estado");
const modal = document.getElementById("modal-marca");
const formulario = document.getElementById("form-marca");

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
}

function actualizarResumen() {
    document.getElementById("total-registros").textContent = marcas.length;
    document.getElementById("total-activos").textContent = marcas.filter(m => m.estado === "Activo").length;
    document.getElementById("total-inactivos").textContent = marcas.filter(m => m.estado === "Inactivo").length;
}

function renderizarMarcas() {
    const texto = buscar.value.trim().toLocaleLowerCase("es");
    const estado = filtroEstado.value;
    const filtradas = marcas.filter(m =>
        (m.nombre.toLocaleLowerCase("es").includes(texto) ||
         (m.descripcion || "").toLocaleLowerCase("es").includes(texto)) &&
        (!estado || m.estado === estado)
    );

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtradas.length} de ${marcas.length} marcas`;

    tabla.innerHTML = filtradas.length ? filtradas.map(m => `
        <tr>
            <td>${m.id.toString().padStart(3, "0")}</td>
            <td><span class="nombre-registro">${escaparHTML(m.nombre)}</span></td>
            <td><span class="descripcion-registro">${escaparHTML(m.descripcion || "Sin descripción")}</span></td>
            <td><span class="badge-estado ${m.estado === "Activo" ? "activo" : "inactivo"}">${m.estado}</span></td>
            <td><div class="acciones-catalogo">
                <button type="button" class="btn-accion" data-accion="editar" data-id="${m.id}" title="Editar"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn-accion estado" data-accion="estado" data-id="${m.id}" title="${m.estado === "Activo" ? "Desactivar" : "Reactivar"}"><i class="fa-solid ${m.estado === "Activo" ? "fa-ban" : "fa-rotate-left"}"></i></button>
            </div></td>
        </tr>
    `).join("") : `<tr><td colspan="5" class="tabla-vacia"><i class="fa-solid fa-tags"></i> No se encontraron marcas.</td></tr>`;

    actualizarResumen();
}

function abrirModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("marca-nombre").focus();
}

function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    formulario.reset();
    document.getElementById("marca-id").value = "";
}

document.getElementById("btn-nueva-marca").addEventListener("click", () => {
    formulario.reset();
    document.getElementById("marca-id").value = "";
    document.getElementById("marca-estado").value = "Activo";
    document.getElementById("titulo-modal").textContent = "Nueva marca";
    abrirModal();
});

function editarMarca(id) {
    const marca = marcas.find(m => m.id === id);
    if (!marca) return;
    document.getElementById("marca-id").value = marca.id;
    document.getElementById("marca-nombre").value = marca.nombre;
    document.getElementById("marca-descripcion").value = marca.descripcion || "";
    document.getElementById("marca-estado").value = marca.estado;
    document.getElementById("titulo-modal").textContent = "Editar marca";
    abrirModal();
}

tabla.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;
    const id = Number(boton.dataset.id);
    if (boton.dataset.accion === "editar") editarMarca(id);
    if (boton.dataset.accion === "estado") {
        const marca = marcas.find(m => m.id === id);
        if (!marca) return;
        const nuevoEstado = marca.estado === "Activo" ? "Inactivo" : "Activo";
        if (confirm(`¿Deseas ${nuevoEstado === "Activo" ? "reactivar" : "desactivar"} la marca ${marca.nombre}?`)) {
            marca.estado = nuevoEstado;
            renderizarMarcas();
        }
    }
});

formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const id = Number(document.getElementById("marca-id").value);
    const nombre = document.getElementById("marca-nombre").value.trim();
    const descripcion = document.getElementById("marca-descripcion").value.trim();
    const estado = document.getElementById("marca-estado").value;

    if (!nombre) return alert("Ingresa el nombre de la marca.");

    const duplicada = marcas.some(m => m.nombre.toLocaleLowerCase("es") === nombre.toLocaleLowerCase("es") && m.id !== id);
    if (duplicada) return alert("Ya existe una marca con ese nombre.");

    if (id) {
        const marca = marcas.find(m => m.id === id);
        if (!marca) return;
        Object.assign(marca, { nombre, descripcion, estado });
    } else {
        marcas.push({ id: siguienteId++, nombre, descripcion, estado });
    }

    renderizarMarcas();
    cerrarModal();
});

[buscar, filtroEstado].forEach(control => {
    control.addEventListener("input", renderizarMarcas);
    control.addEventListener("change", renderizarMarcas);
});

document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
    buscar.value = "";
    filtroEstado.value = "";
    renderizarMarcas();
});
document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);
document.getElementById("btn-cancelar-modal").addEventListener("click", cerrarModal);
modal.addEventListener("click", e => { if (e.target === modal) cerrarModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) cerrarModal(); });

renderizarMarcas();
