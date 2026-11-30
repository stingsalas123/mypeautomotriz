/* ============================================
   MÓDULO DE PROVEEDORES
   Demostración sin conexión a MySQL
============================================ */


// ============================================
// DATOS DEMOSTRATIVOS
// ============================================

let proveedores = [
    {
        id_proveedor: 1,
        tipo_documento: "RUC",
        nro_documento: "20123456789",
        nombre_razon_social: "Importaciones Automotrices S.A.C.",
        contacto: "Carlos Mendoza",
        telefono: "987654321",
        correo: "ventas@importacionesauto.com",
        direccion: "Av. Sánchez Cerro 1250, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-01T09:30:00"
    },
    {
        id_proveedor: 2,
        tipo_documento: "RUC",
        nro_documento: "20456789123",
        nombre_razon_social: "Repuestos del Norte S.A.C.",
        contacto: "Luis Ramírez",
        telefono: "956789123",
        correo: "contacto@repuestosnorte.com",
        direccion: "Av. Grau 850, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-03T10:15:00"
    },
    {
        id_proveedor: 3,
        tipo_documento: "RUC",
        nro_documento: "20678912345",
        nombre_razon_social: "Lubricantes del Pacífico S.A.C.",
        contacto: "María Torres",
        telefono: "945678123",
        correo: "ventas@lubricantespacifico.com",
        direccion: "Av. Progreso 420, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-05T11:00:00"
    },
    {
        id_proveedor: 4,
        tipo_documento: "RUC",
        nro_documento: "20567891234",
        nombre_razon_social: "Distribuidora Filtros Perú S.A.C.",
        contacto: "Jorge Castillo",
        telefono: "934567812",
        correo: "pedidos@filtrosperu.com",
        direccion: "Calle Los Tallanes 315, Piura",
        estado: "Activo",
        fecha_registro: "2026-10-08T08:45:00"
    }
];

let siguienteIdProveedor = 5;


// ============================================
// ELEMENTOS DEL DOM
// ============================================

const tablaProveedores = document.getElementById("tabla-proveedores");

const totalProveedores = document.getElementById("total-proveedores");
const proveedoresActivos = document.getElementById("proveedores-activos");
const proveedoresInactivos = document.getElementById("proveedores-inactivos");

const buscarProveedor = document.getElementById("buscar-proveedor");
const filtroTipoDocumento = document.getElementById("filtro-tipo-documento");
const filtroEstado = document.getElementById("filtro-estado");

const textoResultados = document.getElementById("texto-resultados");

const btnNuevoProveedor = document.getElementById("btn-nuevo-proveedor");
const btnLimpiar = document.getElementById("btn-limpiar");

const modalProveedor = document.getElementById("modal-proveedor");
const formProveedor = document.getElementById("form-proveedor");

const tituloModal = document.getElementById("titulo-modal");

const cerrarModal = document.getElementById("cerrar-modal");
const cancelarModal = document.getElementById("cancelar-modal");

const campoId = document.getElementById("tipo-documento");
const campoDocumento = document.getElementById("nro-documento");
const campoNombre = document.getElementById("nombre-razon-social");
const campoContacto = document.getElementById("contacto-proveedor");
const campoTelefono = document.getElementById("telefono-proveedor");
const campoCorreo = document.getElementById("correo-proveedor");
const campoDireccion = document.getElementById("direccion-proveedor");
const campoEstado = document.getElementById("estado-proveedor");


// ============================================
// FUNCIONES AUXILIARES
// ============================================

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entidades[caracter];
    });
}


function formatearFecha(fecha) {

    if (!fecha) {
        return "—";
    }

    const partes = fecha.split("T");
    const [anio, mes, dia] = partes[0].split("-");

    return `${dia}/${mes}/${anio}`;
}


function formatearDocumento(proveedor) {

    if (!proveedor.tipo_documento && !proveedor.nro_documento) {
        return "—";
    }

    return `
        <span class="documento-proveedor">
            ${escaparHTML(proveedor.tipo_documento || "")}
            ${escaparHTML(proveedor.nro_documento || "")}
        </span>
    `;
}


// ============================================
// RESUMEN DE PROVEEDORES
// ============================================

function actualizarResumen() {

    const activos = proveedores.filter(
        proveedor => proveedor.estado === "Activo"
    ).length;

    const inactivos = proveedores.filter(
        proveedor => proveedor.estado === "Inactivo"
    ).length;

    totalProveedores.textContent = proveedores.length;
    proveedoresActivos.textContent = activos;
    proveedoresInactivos.textContent = inactivos;
}


// ============================================
// FILTRAR PROVEEDORES
// ============================================

function obtenerProveedoresFiltrados() {

    const texto = buscarProveedor.value.trim().toLowerCase();
    const tipoDocumento = filtroTipoDocumento.value;
    const estado = filtroEstado.value;

    return proveedores.filter(proveedor => {

        const coincideBusqueda =
            proveedor.nombre_razon_social.toLowerCase().includes(texto) ||
            (proveedor.nro_documento || "").toLowerCase().includes(texto) ||
            (proveedor.contacto || "").toLowerCase().includes(texto) ||
            (proveedor.telefono || "").toLowerCase().includes(texto) ||
            (proveedor.correo || "").toLowerCase().includes(texto);

        const coincideTipo =
            !tipoDocumento ||
            proveedor.tipo_documento === tipoDocumento;

        const coincideEstado =
            !estado ||
            proveedor.estado === estado;

        return coincideBusqueda && coincideTipo && coincideEstado;
    });
}


// ============================================
// MOSTRAR PROVEEDORES
// ============================================

function cargarProveedores() {

    const lista = obtenerProveedoresFiltrados();

    tablaProveedores.innerHTML = "";

    if (lista.length === 0) {

        tablaProveedores.innerHTML = `
            <tr>
                <td colspan="9" class="tabla-vacia">
                    <i class="fa-solid fa-box-open"></i>
                    No se encontraron proveedores.
                </td>
            </tr>
        `;

    } else {

        lista.forEach(proveedor => {

            const fila = document.createElement("tr");

            const claseEstado =
                proveedor.estado === "Activo" ? "activo" : "inactivo";

            const accionEstado =
                proveedor.estado === "Activo" ? "desactivar" : "";

            const iconoEstado =
                proveedor.estado === "Activo"
                    ? "fa-ban"
                    : "fa-check";

            const tituloEstado =
                proveedor.estado === "Activo"
                    ? "Desactivar proveedor"
                    : "Activar proveedor";

            fila.innerHTML = `
                <td>${proveedor.id_proveedor}</td>

                <td>
                    ${formatearDocumento(proveedor)}
                </td>

                <td>
                    <span class="nombre-proveedor">
                        ${escaparHTML(proveedor.nombre_razon_social)}
                    </span>
                </td>

                <td>
                    ${escaparHTML(proveedor.contacto || "—")}
                </td>

                <td>
                    ${escaparHTML(proveedor.telefono || "—")}
                </td>

                <td>
                    <span class="correo-proveedor">
                        ${escaparHTML(proveedor.correo || "—")}
                    </span>
                </td>

                <td>
                    ${formatearFecha(proveedor.fecha_registro)}
                </td>

                <td>
                    <span class="badge-estado ${claseEstado}">
                        ${proveedor.estado}
                    </span>
                </td>

                <td>
                    <div class="acciones-proveedor">

                        <button type="button"
                                class="btn-accion"
                                data-accion="editar"
                                data-id="${proveedor.id_proveedor}"
                                title="Editar proveedor">

                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                                class="btn-accion ${accionEstado}"
                                data-accion="estado"
                                data-id="${proveedor.id_proveedor}"
                                title="${tituloEstado}">

                            <i class="fa-solid ${iconoEstado}"></i>
                        </button>

                    </div>
                </td>
            `;

            tablaProveedores.appendChild(fila);
        });
    }

    textoResultados.textContent =
        `Mostrando ${lista.length} de ${proveedores.length} proveedores`;

    actualizarResumen();
}


// ============================================
// ABRIR MODAL
// ============================================

function abrirModal() {

    modalProveedor.hidden = false;
    document.body.style.overflow = "hidden";
}


function cerrarVentanaModal() {

    modalProveedor.hidden = true;
    document.body.style.overflow = "";

    formProveedor.reset();

    campoEstado.value = "Activo";
    campoDocumento.setCustomValidity("");
}


// ============================================
// NUEVO PROVEEDOR
// ============================================

function nuevoProveedor() {

    formProveedor.reset();

    document.getElementById("id-proveedor").value = "";

    tituloModal.textContent = "Nuevo proveedor";

    campoEstado.value = "Activo";

    abrirModal();

    campoNombre.focus();
}


// ============================================
// EDITAR PROVEEDOR
// ============================================

function editarProveedor(id) {

    const proveedor = proveedores.find(
        p => p.id_proveedor === id
    );

    if (!proveedor) {
        return;
    }

    formProveedor.reset();

    document.getElementById("id-proveedor").value =
        proveedor.id_proveedor;

    campoId.value = proveedor.tipo_documento || "";
    campoDocumento.value = proveedor.nro_documento || "";
    campoNombre.value = proveedor.nombre_razon_social;
    campoContacto.value = proveedor.contacto || "";
    campoTelefono.value = proveedor.telefono || "";
    campoCorreo.value = proveedor.correo || "";
    campoDireccion.value = proveedor.direccion || "";
    campoEstado.value = proveedor.estado;

    tituloModal.textContent = "Editar proveedor";

    abrirModal();

    campoNombre.focus();
}


// ============================================
// VALIDAR DOCUMENTO
// ============================================

function validarDocumento() {

    const tipo = campoId.value;
    const documento = campoDocumento.value.trim();

    campoDocumento.setCustomValidity("");

    if (!documento) {
        return true;
    }

    if (tipo === "RUC" && !/^\d{11}$/.test(documento)) {

        campoDocumento.setCustomValidity(
            "El RUC debe contener exactamente 11 dígitos."
        );

        campoDocumento.reportValidity();
        return false;
    }

    if (tipo === "DNI" && !/^\d{8}$/.test(documento)) {

        campoDocumento.setCustomValidity(
            "El DNI debe contener exactamente 8 dígitos."
        );

        campoDocumento.reportValidity();
        return false;
    }

    return true;
}


// ============================================
// VALIDAR DOCUMENTO DUPLICADO
// ============================================

function documentoDuplicado(documento, idActual) {

    if (!documento) {
        return false;
    }

    return proveedores.some(proveedor =>
        proveedor.nro_documento === documento &&
        proveedor.id_proveedor !== idActual
    );
}


// ============================================
// GUARDAR PROVEEDOR
// ============================================

function guardarProveedor(evento) {

    evento.preventDefault();

    const id = document.getElementById("id-proveedor").value;

    const tipoDocumento = campoId.value;
    const nroDocumento = campoDocumento.value.trim();

    const nombre = campoNombre.value.trim();
    const contacto = campoContacto.value.trim();
    const telefono = campoTelefono.value.trim();
    const correo = campoCorreo.value.trim();
    const direccion = campoDireccion.value.trim();
    const estado = campoEstado.value;

    if (!validarDocumento()) {
        return;
    }

    const idActual = id ? Number(id) : null;

    if (documentoDuplicado(nroDocumento, idActual)) {

        alert("Ya existe un proveedor registrado con ese número de documento.");

        campoDocumento.focus();
        return;
    }

    const datosProveedor = {
        tipo_documento: tipoDocumento,
        nro_documento: nroDocumento,
        nombre_razon_social: nombre,
        contacto: contacto,
        telefono: telefono,
        correo: correo,
        direccion: direccion,
        estado: estado
    };

    if (idActual) {

        // ACTUALIZAR PROVEEDOR

        const indice = proveedores.findIndex(
            proveedor => proveedor.id_proveedor === idActual
        );

        if (indice === -1) {
            return;
        }

        proveedores[indice] = {
            ...proveedores[indice],
            ...datosProveedor
        };

        alert("Proveedor actualizado correctamente.");

    } else {

        // REGISTRAR NUEVO PROVEEDOR

        const nuevoRegistro = {
            id_proveedor: siguienteIdProveedor++,
            ...datosProveedor,
            fecha_registro: new Date().toISOString()
        };

        proveedores.push(nuevoRegistro);

        alert("Proveedor registrado correctamente.");
    }

    cerrarVentanaModal();
    cargarProveedores();
}


// ============================================
// CAMBIAR ESTADO
// ============================================

function cambiarEstadoProveedor(id) {

    const proveedor = proveedores.find(
        p => p.id_proveedor === id
    );

    if (!proveedor) {
        return;
    }

    const nuevoEstado =
        proveedor.estado === "Activo" ? "Inactivo" : "Activo";

    const mensaje =
        nuevoEstado === "Inactivo"
            ? "¿Deseas desactivar este proveedor?"
            : "¿Deseas activar este proveedor?";

    if (!confirm(mensaje)) {
        return;
    }

    proveedor.estado = nuevoEstado;

    cargarProveedores();
}


// ============================================
// LIMPIAR FILTROS
// ============================================

function limpiarFiltros() {

    buscarProveedor.value = "";
    filtroTipoDocumento.value = "";
    filtroEstado.value = "";

    cargarProveedores();
}


// ============================================
// EVENTOS
// ============================================

// Nuevo proveedor
btnNuevoProveedor.addEventListener("click", nuevoProveedor);


// Cerrar modal
cerrarModal.addEventListener("click", cerrarVentanaModal);
cancelarModal.addEventListener("click", cerrarVentanaModal);


// Cerrar al hacer clic fuera del modal
modalProveedor.addEventListener("click", evento => {

    if (evento.target === modalProveedor) {
        cerrarVentanaModal();
    }
});


// Cerrar con tecla Escape
document.addEventListener("keydown", evento => {

    if (evento.key === "Escape" && !modalProveedor.hidden) {
        cerrarVentanaModal();
    }
});


// Guardar formulario
formProveedor.addEventListener("submit", guardarProveedor);


// Filtros
buscarProveedor.addEventListener("input", cargarProveedores);
filtroTipoDocumento.addEventListener("change", cargarProveedores);
filtroEstado.addEventListener("change", cargarProveedores);


// Limpiar filtros
btnLimpiar.addEventListener("click", limpiarFiltros);


// Validación de documento
campoDocumento.addEventListener("input", () => {
    campoDocumento.setCustomValidity("");
});


// Acciones de la tabla
tablaProveedores.addEventListener("click", evento => {

    const boton = evento.target.closest("button[data-accion]");

    if (!boton) {
        return;
    }

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;

    if (accion === "editar") {
        editarProveedor(id);
    }

    if (accion === "estado") {
        cambiarEstadoProveedor(id);
    }
});


// ============================================
// INICIALIZACIÓN
// ============================================

cargarProveedores();