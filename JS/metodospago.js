// ============================================
// MÓDULO DE MÉTODOS DE PAGO
// Demostración sin conexión a MySQL
// ============================================

// ============================================
// DATOS DEMOSTRATIVOS
// ============================================

let metodosPago = [
    { id: 1, nombre: "Efectivo", estado: "Activo" },
    { id: 2, nombre: "Yape", estado: "Activo" },
    { id: 3, nombre: "Plin", estado: "Activo" },
    { id: 4, nombre: "Transferencia", estado: "Activo" },
    { id: 5, nombre: "Tarjeta", estado: "Activo" }
];

let siguienteId = 6;
let metodoSeleccionado = null;

// ============================================
// ELEMENTOS HTML
// ============================================

const tablaMetodos = document.getElementById("tabla-metodos");
const modalMetodo = document.getElementById("modal-metodo");
const formularioMetodo = document.getElementById("form-metodo");

const campoNombre = document.getElementById("nombre-metodo");
const campoEstado = document.getElementById("estado-metodo");

const buscarMetodo = document.getElementById("buscar-metodo");
const filtroEstado = document.getElementById("filtro-estado");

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

    document.getElementById("total-metodos").textContent =
        metodosPago.length;

    document.getElementById("metodos-activos").textContent =
        metodosPago.filter(metodo => metodo.estado === "Activo").length;

    document.getElementById("metodos-inactivos").textContent =
        metodosPago.filter(metodo => metodo.estado === "Inactivo").length;
}

// ============================================
// TABLA Y FILTROS
// ============================================

function renderizarMetodos() {

    const busqueda = buscarMetodo.value.trim().toLowerCase();
    const estado = filtroEstado.value;

    const resultados = metodosPago.filter(metodo => {

        const coincideNombre = metodo.nombre.toLowerCase().includes(busqueda);
        const coincideEstado = !estado || metodo.estado === estado;

        return coincideNombre && coincideEstado;
    });

    document.getElementById("texto-resultados").textContent =
        `${resultados.length} método(s) encontrado(s)`;

    if (resultados.length === 0) {

        tablaMetodos.innerHTML = `
            <tr>
                <td colspan="4" class="tabla-vacia">
                    No se encontraron métodos de pago.
                </td>
            </tr>
        `;

    } else {

        tablaMetodos.innerHTML = resultados.map(metodo => `

            <tr>
                <td>${metodo.id}</td>

                <td>
                    <strong>${escaparHTML(metodo.nombre)}</strong>
                </td>

                <td>
                    <span class="badge-estado ${metodo.estado.toLowerCase()}">
                        ${metodo.estado}
                    </span>
                </td>

                <td>
                    <div class="acciones-catalogo">

                        <button type="button"
                                class="btn-accion btn-editar"
                                data-editar="${metodo.id}"
                                title="Editar">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                                class="btn-accion btn-estado"
                                data-estado="${metodo.id}"
                                title="${metodo.estado === "Activo" ? "Desactivar" : "Activar"}">
                            <i class="fa-solid ${metodo.estado === "Activo" ? "fa-ban" : "fa-check"}"></i>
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

function abrirModalMetodo(metodo = null) {

    formularioMetodo.reset();

    metodoSeleccionado = metodo ? metodo.id : null;

    document.getElementById("titulo-modal").textContent =
        metodo ? "Editar método de pago" : "Nuevo método de pago";

    campoNombre.value = metodo ? metodo.nombre : "";
    campoEstado.value = metodo ? metodo.estado : "Activo";

    modalMetodo.hidden = false;
    document.body.style.overflow = "hidden";

    campoNombre.focus();
}

function cerrarModalMetodo() {

    modalMetodo.hidden = true;
    document.body.style.overflow = "";

    metodoSeleccionado = null;
}

document.getElementById("btn-nuevo-metodo")
    .addEventListener("click", () => abrirModalMetodo());

document.getElementById("cerrar-modal")
    .addEventListener("click", cerrarModalMetodo);

document.getElementById("cancelar-modal")
    .addEventListener("click", cerrarModalMetodo);

modalMetodo.addEventListener("click", evento => {

    if (evento.target === modalMetodo) {
        cerrarModalMetodo();
    }
});

// ============================================
// REGISTRAR Y EDITAR
// ============================================

formularioMetodo.addEventListener("submit", evento => {

    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const estado = campoEstado.value;

    if (!nombre) {
        alert("Ingresa el nombre del método de pago.");
        return;
    }

    const duplicado = metodosPago.find(metodo =>
        metodo.nombre.toLowerCase() === nombre.toLowerCase() &&
        metodo.id !== metodoSeleccionado
    );

    if (duplicado) {
        alert("Ya existe un método de pago con ese nombre.");
        return;
    }

    if (metodoSeleccionado !== null) {

        const metodo = metodosPago.find(
            item => item.id === metodoSeleccionado
        );

        metodo.nombre = nombre;
        metodo.estado = estado;

    } else {

        metodosPago.push({
            id: siguienteId++,
            nombre,
            estado
        });
    }

    cerrarModalMetodo();
    renderizarMetodos();

    alert(
        metodoSeleccionado !== null
            ? "Método de pago actualizado correctamente."
            : "Método de pago registrado correctamente."
    );
});

// ============================================
// ACCIONES DE TABLA
// ============================================

tablaMetodos.addEventListener("click", evento => {

    const botonEditar = evento.target.closest("[data-editar]");
    const botonEstado = evento.target.closest("[data-estado]");

    if (botonEditar) {

        const id = Number(botonEditar.dataset.editar);

        const metodo = metodosPago.find(
            item => item.id === id
        );

        if (metodo) abrirModalMetodo(metodo);
    }

    if (botonEstado) {

        const id = Number(botonEstado.dataset.estado);

        const metodo = metodosPago.find(
            item => item.id === id
        );

        if (!metodo) return;

        const nuevoEstado =
            metodo.estado === "Activo" ? "Inactivo" : "Activo";

        if (confirm(`¿Deseas cambiar el estado de "${metodo.nombre}" a ${nuevoEstado}?`)) {

            metodo.estado = nuevoEstado;

            renderizarMetodos();
        }
    }
});

// ============================================
// FILTROS
// ============================================

buscarMetodo.addEventListener("input", renderizarMetodos);

filtroEstado.addEventListener("change", renderizarMetodos);

document.getElementById("btn-limpiar")
    .addEventListener("click", () => {

        buscarMetodo.value = "";
        filtroEstado.value = "";

        renderizarMetodos();
    });

// ============================================
// INICIALIZACIÓN
// ============================================

renderizarMetodos();