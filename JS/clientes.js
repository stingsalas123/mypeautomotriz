// ============================================
// CLIENTES DEMOSTRATIVOS
// Sin conexión a una base de datos.
// ============================================

// Catálogo demostrativo de tipos de cliente.
// Los ID deben coincidir con la tabla tipos_cliente.

const tiposCliente = [
    { id_tipo_cliente: 1, nombre: "Persona natural" },
    { id_tipo_cliente: 2, nombre: "Empresa" }
];

let clientes = [
    {
        id_cliente: 1,
        id_tipo_cliente: 1,
        tipo_documento: "DNI",
        nro_documento: "45678912",
        nombre_razon_social: "Juan Carlos López",
        telefono: "987123456",
        correo: "juan.lopez@gmail.com",
        direccion: "Piura",
        estado: "Activo",
        fecha_registro: "2026-10-01"
    },
    {
        id_cliente: 2,
        id_tipo_cliente: 2,
        tipo_documento: "RUC",
        nro_documento: "20601234567",
        nombre_razon_social: "Transportes del Norte S.A.C.",
        telefono: "987654321",
        correo: "contacto@transportesnorte.pe",
        direccion: "Piura",
        estado: "Activo",
        fecha_registro: "2026-10-03"
    },
    {
        id_cliente: 3,
        id_tipo_cliente: 2,
        tipo_documento: "RUC",
        nro_documento: "20607891234",
        nombre_razon_social: "Taller Automotriz Piura",
        telefono: "986123456",
        correo: "ventas@tallerpiura.pe",
        direccion: "Castilla, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-05"
    },
    {
        id_cliente: 4,
        id_tipo_cliente: 1,
        tipo_documento: "DNI",
        nro_documento: "46781239",
        nombre_razon_social: "María Fernanda Ruiz",
        telefono: "985321654",
        correo: "maria.ruiz@gmail.com",
        direccion: "Castilla, Piura",
        estado: "Inactivo",
        fecha_registro: "2026-10-08"
    },
    {
        id_cliente: 5,
        id_tipo_cliente: 1,
        tipo_documento: "DNI",
        nro_documento: "47891236",
        nombre_razon_social: "Pedro Antonio García",
        telefono: "984567123",
        correo: "pedro.garcia@gmail.com",
        direccion: "Veintiséis de Octubre, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-10"
    }
];

let siguienteId = 6;


// ============================================
// ELEMENTOS
// ============================================

const tabla = document.getElementById("tabla-clientes");

const buscar = document.getElementById("buscar-cliente");
const filtroTipo = document.getElementById("filtro-tipo");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-cliente");
const formulario = document.getElementById("form-cliente");

const inputId = document.getElementById("cliente-id");
const inputTipo = document.getElementById("cliente-tipo");
const inputNombre = document.getElementById("cliente-nombre");
const inputTipoDocumento = document.getElementById("cliente-tipo-documento");
const inputDocumento = document.getElementById("cliente-documento");
const inputTelefono = document.getElementById("cliente-telefono");
const inputCorreo = document.getElementById("cliente-correo");
const inputDireccion = document.getElementById("cliente-direccion");
const inputEstado = document.getElementById("cliente-estado");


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

function obtenerNombreTipo(id) {
    const tipo = tiposCliente.find(
        t => t.id_tipo_cliente === Number(id)
    );

    return tipo ? tipo.nombre : "Tipo no disponible";
}

function obtenerDocumento(cliente) {
    if (!cliente.tipo_documento || !cliente.nro_documento) {
        return "Sin documento";
    }

    return `${cliente.tipo_documento}: ${cliente.nro_documento}`;
}

function formatearFecha(fecha) {
    if (!fecha) return "—";

    const partes = fecha.split("-");

    if (partes.length !== 3) return fecha;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


// ============================================
// CARGAR TIPOS DE CLIENTE
// ============================================

function cargarTiposCliente() {

    const valorFiltro = filtroTipo.value;
    const valorFormulario = inputTipo.value;

    filtroTipo.innerHTML =
        '<option value="">Todos los tipos</option>';

    inputTipo.innerHTML =
        '<option value="">Selecciona un tipo</option>';

    tiposCliente.forEach(tipo => {

        filtroTipo.add(new Option(
            tipo.nombre,
            tipo.id_tipo_cliente
        ));

        inputTipo.add(new Option(
            tipo.nombre,
            tipo.id_tipo_cliente
        ));

    });

    if ([...filtroTipo.options].some(
        opcion => opcion.value === valorFiltro
    )) {
        filtroTipo.value = valorFiltro;
    }

    if ([...inputTipo.options].some(
        opcion => opcion.value === valorFormulario
    )) {
        inputTipo.value = valorFormulario;
    }

}


// ============================================
// FILTRAR CLIENTES
// ============================================

function obtenerClientesFiltrados() {

    const texto = buscar.value.trim().toLowerCase();

    return clientes.filter(cliente => {

        const tipo = obtenerNombreTipo(
            cliente.id_tipo_cliente
        ).toLowerCase();

        const coincideTexto =
            cliente.nombre_razon_social.toLowerCase().includes(texto) ||
            (cliente.nro_documento || "").toLowerCase().includes(texto) ||
            (cliente.tipo_documento || "").toLowerCase().includes(texto) ||
            (cliente.telefono || "").toLowerCase().includes(texto) ||
            (cliente.correo || "").toLowerCase().includes(texto);

        const coincideTipo =
            !filtroTipo.value ||
            cliente.id_tipo_cliente === Number(filtroTipo.value);

        const coincideEstado =
            !filtroEstado.value ||
            cliente.estado === filtroEstado.value;

        return coincideTexto && coincideTipo && coincideEstado;

    });

}


// ============================================
// RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-clientes").textContent =
        clientes.length;

    document.getElementById("total-activos").textContent =
        clientes.filter(c => c.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        clientes.filter(c => c.estado === "Inactivo").length;

}


// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarClientes() {

    const filtrados = obtenerClientesFiltrados();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${clientes.length} clientes`;

    if (filtrados.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="8" class="tabla-vacia">
                    <i class="fa-solid fa-users"></i>
                    No se encontraron clientes.
                </td>
            </tr>
        `;

        return;
    }

    tabla.innerHTML = filtrados.map(cliente => `

        <tr>

            <td>${cliente.id_cliente}</td>

            <td>
                <strong class="nombre-cliente">
                    ${escaparHTML(cliente.nombre_razon_social)}
                </strong>
            </td>

            <td>
                ${escaparHTML(
                    obtenerNombreTipo(cliente.id_tipo_cliente)
                )}
            </td>

            <td>
                ${escaparHTML(obtenerDocumento(cliente))}
            </td>

            <td>
                ${escaparHTML(cliente.telefono || "—")}
            </td>

            <td>
                ${escaparHTML(cliente.correo || "—")}
            </td>

            <td>
                <span class="badge-estado ${
                    cliente.estado === "Activo" ? "activo" : "inactivo"
                }">
                    ${escaparHTML(cliente.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-cliente">

                    <button type="button"
                            class="btn-accion editar"
                            data-accion="editar"
                            data-id="${cliente.id_cliente}"
                            title="Editar cliente">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button type="button"
                            class="btn-accion desactivar"
                            data-accion="estado"
                            data-id="${cliente.id_cliente}"
                            title="${
                                cliente.estado === "Activo"
                                    ? "Desactivar cliente"
                                    : "Activar cliente"
                            }">
                        <i class="fa-solid ${
                            cliente.estado === "Activo"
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
        cambiarEstadoCliente(id);
    }

});


// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscar.addEventListener("input", renderizarClientes);

filtroTipo.addEventListener("change", renderizarClientes);

filtroEstado.addEventListener("change", renderizarClientes);


// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
    document.getElementById("buscar-cliente").value = "";
    document.getElementById("filtro-tipo").value = "";
    document.getElementById("filtro-estado").value = "";

    renderizarClientes();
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

document.getElementById("btn-nuevo-cliente")
    .addEventListener("click", () => {

        formulario.reset();
        inputId.value = "";

        cargarTiposCliente();

        inputEstado.value = "Activo";

        document.getElementById("titulo-modal").textContent =
            "Nuevo cliente";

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
// EDITAR CLIENTE
// ============================================

function abrirModalEditar(id) {

    const cliente = clientes.find(
        c => c.id_cliente === id
    );

    if (!cliente) return;

    cargarTiposCliente();

    inputId.value = cliente.id_cliente;
    inputTipo.value = String(cliente.id_tipo_cliente);
    inputNombre.value = cliente.nombre_razon_social;
    inputTipoDocumento.value = cliente.tipo_documento || "";
    inputDocumento.value = cliente.nro_documento || "";
    inputTelefono.value = cliente.telefono || "";
    inputCorreo.value = cliente.correo || "";
    inputDireccion.value = cliente.direccion || "";
    inputEstado.value = cliente.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar cliente";

    abrirModal();

}


// ============================================
// VALIDAR DOCUMENTO
// ============================================

function validarDocumento(tipo, numero) {

    if (!tipo && !numero) {
        return true;
    }

    if (!tipo || !numero) {
        alert("Selecciona el tipo de documento e ingresa su número.");
        return false;
    }

    if (!/^\d+$/.test(numero)) {
        alert("El número de documento debe contener solo números.");
        return false;
    }

    if (tipo === "DNI" && numero.length !== 8) {
        alert("El DNI debe contener exactamente 8 dígitos.");
        return false;
    }

    if (tipo === "RUC" && numero.length !== 11) {
        alert("El RUC debe contener exactamente 11 dígitos.");
        return false;
    }

    return true;

}


// ============================================
// GUARDAR CLIENTE
// ============================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = inputId.value.trim();
    const idTipoCliente = Number(inputTipo.value);

    const nombre = inputNombre.value.trim();
    const tipoDocumento = inputTipoDocumento.value;
    const numeroDocumento = inputDocumento.value.trim();

    const telefono = inputTelefono.value.trim();
    const correo = inputCorreo.value.trim();
    const direccion = inputDireccion.value.trim();
    const estado = inputEstado.value;

    if (!idTipoCliente || !nombre) {

        alert("Completa los campos obligatorios.");

        return;
    }

    if (!validarDocumento(tipoDocumento, numeroDocumento)) {
        return;
    }

    const tipoSeleccionado = tiposCliente.find(
        t => t.id_tipo_cliente === idTipoCliente
    );

    if (
        tipoSeleccionado?.nombre === "Empresa" &&
        tipoDocumento &&
        tipoDocumento !== "RUC"
    ) {
        alert("Para una empresa debes utilizar el RUC.");
        return;
    }

    const documentoDuplicado = numeroDocumento
        ? clientes.some(cliente =>
            cliente.tipo_documento === tipoDocumento &&
            cliente.nro_documento === numeroDocumento &&
            cliente.id_cliente !== Number(id)
        )
        : false;

    if (documentoDuplicado) {

        alert("Ya existe un cliente registrado con ese documento.");

        return;
    }

    if (id) {

        const cliente = clientes.find(
            c => c.id_cliente === Number(id)
        );

        if (!cliente) return;

        cliente.id_tipo_cliente = idTipoCliente;
        cliente.tipo_documento = tipoDocumento;
        cliente.nro_documento = numeroDocumento;
        cliente.nombre_razon_social = nombre;
        cliente.telefono = telefono;
        cliente.correo = correo;
        cliente.direccion = direccion;
        cliente.estado = estado;

    } else {

        const fechaActual = new Date();
        const fechaRegistro =
            `${fechaActual.getFullYear()}-${String(
                fechaActual.getMonth() + 1
            ).padStart(2, "0")}-${String(
                fechaActual.getDate()
            ).padStart(2, "0")}`;

        clientes.push({

            id_cliente: siguienteId++,
            id_tipo_cliente: idTipoCliente,
            tipo_documento: tipoDocumento,
            nro_documento: numeroDocumento,
            nombre_razon_social: nombre,
            telefono,
            correo,
            direccion,
            estado,
            fecha_registro: fechaRegistro

        });

    }

    renderizarClientes();

    cerrarModal();

    alert(
        "Cliente guardado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

});


// ============================================
// ACTIVAR / DESACTIVAR CLIENTE
// ============================================

function cambiarEstadoCliente(id) {

    const cliente = clientes.find(
        c => c.id_cliente === id
    );

    if (!cliente) return;

    const nuevoEstado =
        cliente.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";

    if (!confirm(
        `¿Deseas ${accion} al cliente "${cliente.nombre_razon_social}"?`
    )) {
        return;
    }

    cliente.estado = nuevoEstado;

    renderizarClientes();

    alert(
        "Estado actualizado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

}


// ============================================
// INICIALIZACIÓN
// ============================================

cargarTiposCliente();

renderizarClientes();