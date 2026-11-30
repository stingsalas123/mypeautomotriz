// ============================================
// TIPOS DE CLIENTE DEMOSTRATIVOS
// Sin conexión a una base de datos.
// ============================================

let tiposCliente = [

    {
        id_tipo_cliente: 1,
        nombre: "Persona natural",
        descripcion: "Personas que realizan compras a título personal.",
        estado: "Activo"
    },

    {
        id_tipo_cliente: 2,
        nombre: "Empresa",
        descripcion: "Empresas y negocios que adquieren repuestos automotrices.",
        estado: "Activo"
    }

];

let siguienteId = 3;


// ============================================
// ELEMENTOS
// ============================================

const tabla = document.getElementById("tabla-tipos-cliente");

const buscar = document.getElementById("buscar-tipo");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-tipo");
const formulario = document.getElementById("form-tipo");

const inputId = document.getElementById("tipo-id");
const inputNombre = document.getElementById("tipo-nombre");
const inputDescripcion = document.getElementById("tipo-descripcion");
const inputEstado = document.getElementById("tipo-estado");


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
// FILTRAR TIPOS DE CLIENTE
// ============================================

function obtenerTiposFiltrados() {

    const texto = buscar.value.trim().toLowerCase();

    return tiposCliente.filter(tipo => {

        const coincideTexto =
            tipo.nombre.toLowerCase().includes(texto) ||
            (tipo.descripcion || "").toLowerCase().includes(texto);

        const coincideEstado =
            !filtroEstado.value ||
            tipo.estado === filtroEstado.value;

        return coincideTexto && coincideEstado;

    });

}


// ============================================
// RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-tipos").textContent =
        tiposCliente.length;

    document.getElementById("total-activos").textContent =
        tiposCliente.filter(t => t.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        tiposCliente.filter(t => t.estado === "Inactivo").length;

}


// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarTipos() {

    const filtrados = obtenerTiposFiltrados();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${tiposCliente.length} tipos de cliente`;

    if (filtrados.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    <i class="fa-solid fa-users"></i>
                    No se encontraron tipos de cliente.
                </td>
            </tr>
        `;

        return;
    }

    tabla.innerHTML = filtrados.map(tipo => `

        <tr>

            <td>${tipo.id_tipo_cliente}</td>

            <td>
                <strong class="nombre-tipo">
                    ${escaparHTML(tipo.nombre)}
                </strong>
            </td>

            <td class="descripcion-tipo">
                ${escaparHTML(tipo.descripcion || "—")}
            </td>

            <td>

                <span class="badge-estado ${
                    tipo.estado === "Activo" ? "activo" : "inactivo"
                }">

                    ${escaparHTML(tipo.estado)}

                </span>

            </td>

            <td>

                <div class="acciones-tipo">

                    <button type="button"
                            class="btn-accion editar"
                            data-accion="editar"
                            data-id="${tipo.id_tipo_cliente}"
                            title="Editar tipo">

                        <i class="fa-solid fa-pen"></i>

                    </button>


                    <button type="button"
                            class="btn-accion desactivar"
                            data-accion="estado"
                            data-id="${tipo.id_tipo_cliente}"
                            title="${
                                tipo.estado === "Activo"
                                    ? "Desactivar tipo"
                                    : "Activar tipo"
                            }">

                        <i class="fa-solid ${
                            tipo.estado === "Activo"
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
// EVENTOS DE TABLA
// ============================================

tabla.addEventListener("click", evento => {

    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "editar") {
        abrirModalEditar(id);
    }

    if (boton.dataset.accion === "estado") {
        cambiarEstadoTipo(id);
    }

});


// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscar.addEventListener("input", renderizarTipos);

filtroEstado.addEventListener("change", renderizarTipos);


// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {

        buscar.value = "";
        filtroEstado.value = "";

        renderizarTipos();

    });


// ============================================
// MODAL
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


// ============================================
// NUEVO TIPO DE CLIENTE
// ============================================

document.getElementById("btn-nuevo-tipo")
    .addEventListener("click", () => {

        formulario.reset();

        inputId.value = "";

        inputEstado.value = "Activo";

        document.getElementById("titulo-modal").textContent =
            "Nuevo tipo de cliente";

        abrirModal();

    });


// ============================================
// CERRAR MODAL
// ============================================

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
// EDITAR TIPO DE CLIENTE
// ============================================

function abrirModalEditar(id) {

    const tipo = tiposCliente.find(
        t => t.id_tipo_cliente === id
    );

    if (!tipo) return;

    inputId.value = tipo.id_tipo_cliente;

    inputNombre.value = tipo.nombre;

    inputDescripcion.value = tipo.descripcion || "";

    inputEstado.value = tipo.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar tipo de cliente";

    abrirModal();

}


// ============================================
// GUARDAR TIPO DE CLIENTE
// ============================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = inputId.value.trim();

    const nombre = inputNombre.value.trim();

    const descripcion = inputDescripcion.value.trim();

    const estado = inputEstado.value;


    // Validar nombre

    if (!nombre) {

        alert("Ingresa el nombre del tipo de cliente.");

        return;

    }


    // Validar nombre duplicado

    const nombreDuplicado = tiposCliente.some(tipo =>

        tipo.nombre.toLowerCase() === nombre.toLowerCase() &&
        tipo.id_tipo_cliente !== Number(id)

    );

    if (nombreDuplicado) {

        alert("Ya existe un tipo de cliente con ese nombre.");

        return;

    }


    // Editar registro existente

    if (id) {

        const tipo = tiposCliente.find(
            t => t.id_tipo_cliente === Number(id)
        );

        if (!tipo) return;

        tipo.nombre = nombre;

        tipo.descripcion = descripcion;

        tipo.estado = estado;

    }

    // Registrar nuevo tipo

    else {

        tiposCliente.push({

            id_tipo_cliente: siguienteId++,

            nombre,

            descripcion,

            estado

        });

    }


    // Actualizar interfaz

    renderizarTipos();

    cerrarModal();


    alert(
        "Tipo de cliente guardado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

});


// ============================================
// ACTIVAR / DESACTIVAR TIPO
// ============================================

function cambiarEstadoTipo(id) {

    const tipo = tiposCliente.find(
        t => t.id_tipo_cliente === id
    );

    if (!tipo) return;


    const nuevoEstado =
        tipo.estado === "Activo" ? "Inactivo" : "Activo";


    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";


    if (!confirm(
        `¿Deseas ${accion} el tipo de cliente "${tipo.nombre}"?`
    )) {

        return;

    }


    tipo.estado = nuevoEstado;


    renderizarTipos();


    alert(
        "Estado actualizado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

}


// ============================================
// INICIALIZACIÓN
// ============================================

renderizarTipos();