// ============================================
// MÓDULO DE TIPOS DE COMPROBANTE
// Demostración sin conexión a MySQL
// ============================================

// ============================================
// DATOS DEMOSTRATIVOS
// ============================================

let tiposComprobante = [
    { id: 1, nombre: "Boleta", codigo: "B001", estado: "Activo" },
    { id: 2, nombre: "Factura", codigo: "F001", estado: "Activo" }
];

let siguienteId = 3;
let comprobanteSeleccionado = null;

// ============================================
// ELEMENTOS HTML
// ============================================

const tablaComprobantes =
    document.getElementById("tabla-comprobantes");

const modalComprobante =
    document.getElementById("modal-comprobante");

const formularioComprobante =
    document.getElementById("form-comprobante");

const campoNombre =
    document.getElementById("nombre-comprobante");

const campoCodigo =
    document.getElementById("codigo-comprobante");

const campoEstado =
    document.getElementById("estado-comprobante");

const buscarComprobante =
    document.getElementById("buscar-comprobante");

const filtroEstado =
    document.getElementById("filtro-estado");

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
// RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-comprobantes").textContent =
        tiposComprobante.length;

    document.getElementById("comprobantes-activos").textContent =
        tiposComprobante.filter(
            item => item.estado === "Activo"
        ).length;

    document.getElementById("comprobantes-inactivos").textContent =
        tiposComprobante.filter(
            item => item.estado === "Inactivo"
        ).length;
}

// ============================================
// TABLA Y FILTROS
// ============================================

function renderizarComprobantes() {

    const busqueda = buscarComprobante.value.trim().toLowerCase();
    const estado = filtroEstado.value;

    const resultados = tiposComprobante.filter(comprobante => {

        const coincideNombre =
            comprobante.nombre.toLowerCase().includes(busqueda);

        const coincideCodigo =
            (comprobante.codigo || "").toLowerCase().includes(busqueda);

        const coincideEstado =
            !estado || comprobante.estado === estado;

        return (coincideNombre || coincideCodigo) && coincideEstado;
    });

    document.getElementById("texto-resultados").textContent =
        `${resultados.length} comprobante(s) encontrado(s)`;

    if (resultados.length === 0) {

        tablaComprobantes.innerHTML = `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    No se encontraron tipos de comprobante.
                </td>
            </tr>
        `;

    } else {

        tablaComprobantes.innerHTML = resultados.map(comprobante => `

            <tr>
                <td>${comprobante.id}</td>

                <td>
                    <strong>${escaparHTML(comprobante.nombre)}</strong>
                </td>

                <td>
                    ${comprobante.codigo
                        ? escaparHTML(comprobante.codigo)
                        : "—"}
                </td>

                <td>
                    <span class="badge-estado ${comprobante.estado.toLowerCase()}">
                        ${comprobante.estado}
                    </span>
                </td>

                <td>
                    <div class="acciones-catalogo">

                        <button type="button"
                                class="btn-accion btn-editar"
                                data-editar="${comprobante.id}"
                                title="Editar">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                                class="btn-accion btn-estado"
                                data-estado="${comprobante.id}"
                                title="${comprobante.estado === "Activo" ? "Desactivar" : "Activar"}">
                            <i class="fa-solid ${comprobante.estado === "Activo" ? "fa-ban" : "fa-check"}"></i>
                        </button>

                    </div>
                </td>
            </tr>

        `).join("");
    }

    actualizarResumen();
}

// ============================================
// MODAL
// ============================================

function abrirModalComprobante(comprobante = null) {

    formularioComprobante.reset();

    comprobanteSeleccionado = comprobante ? comprobante.id : null;

    document.getElementById("titulo-modal").textContent =
        comprobante
            ? "Editar tipo de comprobante"
            : "Nuevo tipo de comprobante";

    campoNombre.value = comprobante ? comprobante.nombre : "";
    campoCodigo.value = comprobante ? comprobante.codigo : "";
    campoEstado.value = comprobante ? comprobante.estado : "Activo";

    modalComprobante.hidden = false;
    document.body.style.overflow = "hidden";

    campoNombre.focus();
}

function cerrarModalComprobante() {

    modalComprobante.hidden = true;
    document.body.style.overflow = "";

    comprobanteSeleccionado = null;
}

document.getElementById("btn-nuevo-comprobante")
    .addEventListener("click", () => abrirModalComprobante());

document.getElementById("cerrar-modal")
    .addEventListener("click", cerrarModalComprobante);

document.getElementById("cancelar-modal")
    .addEventListener("click", cerrarModalComprobante);

modalComprobante.addEventListener("click", evento => {

    if (evento.target === modalComprobante) {
        cerrarModalComprobante();
    }
});

// ============================================
// REGISTRAR Y EDITAR
// ============================================

formularioComprobante.addEventListener("submit", evento => {

    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const codigo = campoCodigo.value.trim();
    const estado = campoEstado.value;

    if (!nombre) {
        alert("Ingresa el nombre del comprobante.");
        return;
    }

    // Validar nombre duplicado.

    const nombreDuplicado = tiposComprobante.find(comprobante =>

        comprobante.nombre.toLowerCase() === nombre.toLowerCase() &&
        comprobante.id !== comprobanteSeleccionado

    );

    if (nombreDuplicado) {
        alert("Ya existe un comprobante con ese nombre.");
        return;
    }

    // Validar código duplicado solamente si se ingresó.

    if (codigo) {

        const codigoDuplicado = tiposComprobante.find(comprobante =>

            comprobante.codigo &&
            comprobante.codigo.toLowerCase() === codigo.toLowerCase() &&
            comprobante.id !== comprobanteSeleccionado

        );

        if (codigoDuplicado) {
            alert("Ya existe un comprobante con ese código.");
            return;
        }
    }

    if (comprobanteSeleccionado !== null) {

        const comprobante = tiposComprobante.find(
            item => item.id === comprobanteSeleccionado
        );

        comprobante.nombre = nombre;
        comprobante.codigo = codigo;
        comprobante.estado = estado;

    } else {

        tiposComprobante.push({

            id: siguienteId++,
            nombre,
            codigo,
            estado

        });
    }

    const estabaEditando = comprobanteSeleccionado !== null;

    cerrarModalComprobante();
    renderizarComprobantes();

    alert(
        estabaEditando
            ? "Tipo de comprobante actualizado correctamente."
            : "Tipo de comprobante registrado correctamente."
    );
});

// ============================================
// ACCIONES DE TABLA
// ============================================

tablaComprobantes.addEventListener("click", evento => {

    const botonEditar = evento.target.closest("[data-editar]");
    const botonEstado = evento.target.closest("[data-estado]");

    if (botonEditar) {

        const id = Number(botonEditar.dataset.editar);

        const comprobante = tiposComprobante.find(
            item => item.id === id
        );

        if (comprobante) {
            abrirModalComprobante(comprobante);
        }
    }

    if (botonEstado) {

        const id = Number(botonEstado.dataset.estado);

        const comprobante = tiposComprobante.find(
            item => item.id === id
        );

        if (!comprobante) return;

        const nuevoEstado =
            comprobante.estado === "Activo" ? "Inactivo" : "Activo";

        if (confirm(`¿Deseas cambiar el estado de "${comprobante.nombre}" a ${nuevoEstado}?`)) {

            comprobante.estado = nuevoEstado;

            renderizarComprobantes();
        }
    }
});

// ============================================
// FILTROS
// ============================================

buscarComprobante.addEventListener("input", renderizarComprobantes);

filtroEstado.addEventListener("change", renderizarComprobantes);

document.getElementById("btn-limpiar")
    .addEventListener("click", () => {

        buscarComprobante.value = "";
        filtroEstado.value = "";

        renderizarComprobantes();
    });

// ============================================
// INICIALIZACIÓN
// ============================================

renderizarComprobantes();