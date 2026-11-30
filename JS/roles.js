// ============================================
// ROLES DEMOSTRATIVOS
// Sin conexión a una base de datos.
// ============================================

let roles = [
    {
        id_rol: 1,
        nombre: "Administrador",
        descripcion: "Gestiona el sistema y supervisa las operaciones.",
        estado: "Activo"
    },
    {
        id_rol: 2,
        nombre: "Almacenero",
        descripcion: "Gestiona los productos, almacenes y movimientos de inventario.",
        estado: "Activo"
    },
    {
        id_rol: 3,
        nombre: "Vendedor",
        descripcion: "Registra ventas y atiende a los clientes.",
        estado: "Activo"
    }
];

let siguienteId = 4;


// ============================================
// ELEMENTOS
// ============================================

const tabla = document.getElementById("tabla-roles");

const buscar = document.getElementById("buscar-rol");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-rol");
const formulario = document.getElementById("form-rol");

const inputId = document.getElementById("rol-id");
const inputNombre = document.getElementById("rol-nombre");
const inputDescripcion = document.getElementById("rol-descripcion");
const inputEstado = document.getElementById("rol-estado");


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
// FILTRAR ROLES
// ============================================

function obtenerRolesFiltrados() {

    const texto = buscar.value.trim().toLowerCase();

    return roles.filter(rol => {

        const coincideTexto =
            rol.nombre.toLowerCase().includes(texto) ||
            (rol.descripcion || "").toLowerCase().includes(texto);

        const coincideEstado =
            !filtroEstado.value ||
            rol.estado === filtroEstado.value;

        return coincideTexto && coincideEstado;

    });

}


// ============================================
// RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-roles").textContent =
        roles.length;

    document.getElementById("total-activos").textContent =
        roles.filter(r => r.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        roles.filter(r => r.estado === "Inactivo").length;

}


// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarRoles() {

    const filtrados = obtenerRolesFiltrados();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${roles.length} roles`;

    if (filtrados.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    <i class="fa-solid fa-user-shield"></i>
                    No se encontraron roles.
                </td>
            </tr>
        `;

        return;
    }

    tabla.innerHTML = filtrados.map(rol => `

        <tr>

            <td>${rol.id_rol}</td>

            <td>
                <strong class="nombre-rol">
                    ${escaparHTML(rol.nombre)}
                </strong>
            </td>

            <td class="descripcion-rol">
                ${escaparHTML(rol.descripcion || "—")}
            </td>

            <td>
                <span class="badge-estado ${
                    rol.estado === "Activo" ? "activo" : "inactivo"
                }">
                    ${escaparHTML(rol.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-rol">

                    <button type="button"
                            class="btn-accion editar"
                            data-accion="editar"
                            data-id="${rol.id_rol}"
                            title="Editar rol">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button type="button"
                            class="btn-accion desactivar"
                            data-accion="estado"
                            data-id="${rol.id_rol}"
                            title="${
                                rol.estado === "Activo"
                                    ? "Desactivar rol"
                                    : "Activar rol"
                            }">
                        <i class="fa-solid ${
                            rol.estado === "Activo"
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
        cambiarEstadoRol(id);
    }

});


// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscar.addEventListener("input", renderizarRoles);

filtroEstado.addEventListener("change", renderizarRoles);


// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {

        buscar.value = "";
        filtroEstado.value = "";

        renderizarRoles();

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

    inputEstado.value = "Activo";

}


// ============================================
// NUEVO ROL
// ============================================

document.getElementById("btn-nuevo-rol")
    .addEventListener("click", () => {

        formulario.reset();

        inputId.value = "";

        inputEstado.value = "Activo";

        document.getElementById("titulo-modal").textContent =
            "Nuevo rol";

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
// EDITAR ROL
// ============================================

function abrirModalEditar(id) {

    const rol = roles.find(
        r => r.id_rol === id
    );

    if (!rol) return;

    formulario.reset();

    inputId.value = rol.id_rol;
    inputNombre.value = rol.nombre;
    inputDescripcion.value = rol.descripcion || "";
    inputEstado.value = rol.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar rol";

    abrirModal();

}


// ============================================
// GUARDAR ROL
// ============================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = inputId.value.trim();

    const nombre = inputNombre.value.trim();
    const descripcion = inputDescripcion.value.trim();
    const estado = inputEstado.value;

    // Validar nombre obligatorio.

    if (!nombre) {

        alert("Ingresa el nombre del rol.");

        return;
    }

    // Validar nombre duplicado.

    const nombreDuplicado = roles.some(rol =>
        rol.nombre.toLowerCase() === nombre.toLowerCase() &&
        rol.id_rol !== Number(id)
    );

    if (nombreDuplicado) {

        alert("Ya existe un rol registrado con ese nombre.");

        return;
    }

    // ========================================
    // EDITAR
    // ========================================

    if (id) {

        const rol = roles.find(
            r => r.id_rol === Number(id)
        );

        if (!rol) return;

        rol.nombre = nombre;
        rol.descripcion = descripcion;
        rol.estado = estado;

    } else {

        // ====================================
        // REGISTRAR
        // ====================================

        roles.push({

            id_rol: siguienteId++,
            nombre,
            descripcion,
            estado

        });

    }

    renderizarRoles();

    cerrarModal();

    alert(
        "Rol guardado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

});


// ============================================
// ACTIVAR / DESACTIVAR ROL
// ============================================

function cambiarEstadoRol(id) {

    const rol = roles.find(
        r => r.id_rol === id
    );

    if (!rol) return;

    const nuevoEstado =
        rol.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";

    if (!confirm(
        `¿Deseas ${accion} el rol "${rol.nombre}"?`
    )) {
        return;
    }

    rol.estado = nuevoEstado;

    renderizarRoles();

    alert(
        "Estado actualizado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

}


// ============================================
// INICIALIZACIÓN
// ============================================

renderizarRoles();