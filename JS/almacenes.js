
 // ============================================
 // ALMACENES DEMOSTRATIVOS
 // No existe conexión con una base de datos.
 // ============================================

let almacenes = [
    {
        id_almacen: 1,
        nombre: "Almacén principal",
        descripcion: "Almacenamiento de repuestos automotrices para la venta.",
        direccion: "Av. Sánchez Cerro 1250, Piura",
        estado: "Activo"
    },
    {
        id_almacen: 2,
        nombre: "Exhibición",
        descripcion: "Espacio para exhibir repuestos automotrices.",
        direccion: "Av. Sánchez Cerro 1250, Piura",
        estado: "Activo"
    }
];

let siguienteId = 3;

// ============================================
// ELEMENTOS DEL HTML
// ============================================

const tablaAlmacen = document.getElementById("tabla-almacen");
const buscarAlmacen = document.getElementById("buscar-almacen");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-almacen");
const formulario = document.getElementById("form-almacen");

const inputId = document.getElementById("almacen-id");
const inputNombre = document.getElementById("almacen-nombre");
const inputDescripcion = document.getElementById("almacen-descripcion");
const inputDireccion = document.getElementById("almacen-direccion");
const inputEstado = document.getElementById("almacen-estado");

// ============================================
// UTILIDADES
// ============================================

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

// ============================================
// FILTRAR ALMACENES
// ============================================

function obtenerAlmacenesFiltrados() {
    const texto = buscarAlmacen.value.trim().toLowerCase();

    return almacenes.filter(almacen => {
        const coincideTexto =
            almacen.nombre.toLowerCase().includes(texto) ||
            (almacen.descripcion || "").toLowerCase().includes(texto) ||
            (almacen.direccion || "").toLowerCase().includes(texto);

        const coincideEstado =
            !filtroEstado.value ||
            almacen.estado === filtroEstado.value;

        return coincideTexto && coincideEstado;
    });
}

// ============================================
// ACTUALIZAR RESUMEN
// ============================================

function actualizarResumen() {
    document.getElementById("total-almacenes").textContent =
        almacenes.length;

    document.getElementById("total-activos").textContent =
        almacenes.filter(a => a.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        almacenes.filter(a => a.estado === "Inactivo").length;
}

// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarAlmacenes() {
    const filtrados = obtenerAlmacenesFiltrados();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${almacenes.length} almacenes`;

    if (filtrados.length === 0) {
        tablaAlmacen.innerHTML = `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    <i class="fa-solid fa-warehouse"></i>
                    No se encontraron almacenes.
                </td>
            </tr>
        `;
        return;
    }

    tablaAlmacen.innerHTML = filtrados.map(almacen => `
        <tr class="fila-almacen">
            <td>${almacen.id_almacen}</td>

            <td>
                <span class="nombre-almacen">
                    ${escaparHTML(almacen.nombre)}
                </span>
            </td>

            <td>
                ${escaparHTML(almacen.descripcion || "Sin descripción")}
            </td>

            <td>
                ${escaparHTML(almacen.direccion || "Sin dirección")}
            </td>

            <td>
                <span class="badge-estado ${
                    almacen.estado === "Activo" ? "activo" : "inactivo"
                }">
                    ${escaparHTML(almacen.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-almacen">
                    <button
                        type="button"
                        class="btn-accion editar"
                        data-accion="editar"
                        data-id="${almacen.id_almacen}"
                        title="Editar almacén"
                        aria-label="Editar almacén">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button
                        type="button"
                        class="btn-accion desactivar"
                        data-accion="estado"
                        data-id="${almacen.id_almacen}"
                        title="${
                            almacen.estado === "Activo"
                                ? "Desactivar almacén"
                                : "Activar almacén"
                        }"
                        aria-label="${
                            almacen.estado === "Activo"
                                ? "Desactivar almacén"
                                : "Activar almacén"
                        }">
                        <i class="fa-solid ${
                            almacen.estado === "Activo"
                                ? "fa-ban"
                                : "fa-rotate-left"
                        }"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}

// ============================================
// EVENTOS DE LA TABLA
// ============================================

tablaAlmacen.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;

    if (accion === "editar") {
        abrirModalEditar(id);
    }

    if (accion === "estado") {
        cambiarEstadoAlmacen(id);
    }
});

// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscarAlmacen.addEventListener("input", renderizarAlmacenes);
filtroEstado.addEventListener("change", renderizarAlmacenes);

// ============================================
// ABRIR Y CERRAR MODAL
// ============================================

function abrirModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    formulario.reset();
    inputId.value = "";
}

document.getElementById("btn-nuevo-almacen")
    .addEventListener("click", () => {

        formulario.reset();

        inputId.value = "";
        inputEstado.value = "Activo";

        document.getElementById("titulo-modal").textContent =
            "Nuevo almacén";

        abrirModal();
    });

document.getElementById("btn-cerrar-modal")
    .addEventListener("click", cerrarModal);

document.getElementById("btn-cancelar-modal")
    .addEventListener("click", cerrarModal);

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        cerrarModal();
    }
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !modal.hidden) {
        cerrarModal();
    }
});

// ============================================
// EDITAR ALMACÉN
// ============================================

function abrirModalEditar(id) {
    const almacen = almacenes.find(
        a => a.id_almacen === id
    );

    if (!almacen) return;

    inputId.value = almacen.id_almacen;
    inputNombre.value = almacen.nombre;
    inputDescripcion.value = almacen.descripcion || "";
    inputDireccion.value = almacen.direccion || "";
    inputEstado.value = almacen.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar almacén";

    abrirModal();
}

// ============================================
// GUARDAR ALMACÉN
// ============================================

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const id = inputId.value.trim();
    const nombre = inputNombre.value.trim();
    const descripcion = inputDescripcion.value.trim();
    const direccion = inputDireccion.value.trim();
    const estado = inputEstado.value;

    if (!nombre) {
        alert("Ingresa el nombre del almacén.");
        inputNombre.focus();
        return;
    }

    // Validar que el nombre no se repita.
    const nombreDuplicado = almacenes.some(almacen =>
        almacen.nombre.toLowerCase() === nombre.toLowerCase() &&
        almacen.id_almacen !== Number(id)
    );

    if (nombreDuplicado) {
        alert("Ya existe un almacén con ese nombre.");
        inputNombre.focus();
        return;
    }

    if (id) {
        // Editar el almacén existente.
        const almacen = almacenes.find(
            a => a.id_almacen === Number(id)
        );

        if (!almacen) return;

        almacen.nombre = nombre;
        almacen.descripcion = descripcion;
        almacen.direccion = direccion;
        almacen.estado = estado;

    } else {
        // Registrar un almacén nuevo.
        almacenes.push({
            id_almacen: siguienteId++,
            nombre,
            descripcion,
            direccion,
            estado
        });
    }

    renderizarAlmacenes();
    cerrarModal();

    alert(
        "Almacén guardado correctamente en la demostración. " +
        "Los cambios no se guardaron en una base de datos."
    );
});

// ============================================
// ACTIVAR / DESACTIVAR ALMACÉN
// ============================================

function cambiarEstadoAlmacen(id) {
    const almacen = almacenes.find(
        a => a.id_almacen === id
    );

    if (!almacen) return;

    const nuevoEstado =
        almacen.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";

    if (!confirm(
        `¿Deseas ${accion} el almacén "${almacen.nombre}"?`
    )) {
        return;
    }

    almacen.estado = nuevoEstado;

    renderizarAlmacenes();

    alert(
        "Estado actualizado en la demostración. " +
        "No se guardaron cambios en una base de datos."
    );
}

// ============================================
// INICIALIZACIÓN
// ============================================

renderizarAlmacenes();
