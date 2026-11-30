// ============================================
// EMPLEADOS DEMOSTRATIVOS
// Sin conexión a una base de datos.
// ============================================

// Catálogo demostrativo de roles.
// Los ID deben coincidir con la tabla roles.

const roles = [
    { id_rol: 1, nombre: "Administrador" },
    { id_rol: 2, nombre: "Almacenero" },
    { id_rol: 3, nombre: "Vendedor" }
];

let empleados = [
    {
        id_empleado: 1,
        id_rol: 1,
        nombre: "Shelviert Salas",
        documento: "72732685",
        telefono: "987123456",
        usuario_sistema: "ashelsalas",
        password_hash: "demo_hash_001",
        estado: "Activo",
        fecha_registro: "2026-10-01"
    },
    {
        id_empleado: 2,
        id_rol: 2,
        nombre: "Miguel Sánchez",
        documento: "46781239",
        telefono: "986123456",
        usuario_sistema: "msanchez",
        password_hash: "demo_hash_002",
        estado: "Activo",
        fecha_registro: "2026-10-03"
    },
    {
        id_empleado: 3,
        id_rol: 3,
        nombre: "Carla Bayona",
        documento: "47891236",
        telefono: "985321654",
        usuario_sistema: "cbayona",
        password_hash: "demo_hash_003",
        estado: "Activo",
        fecha_registro: "2026-10-05"
    },
    {
        id_empleado: 4,
        id_rol: 3,
        nombre: "Diego Ordinola",
        documento: "48912367",
        telefono: "984567123",
        usuario_sistema: "dordinola",
        password_hash: "demo_hash_004",
        estado: "Activo",
        fecha_registro: "2026-10-08"
    },
    {
        id_empleado: 5,
        id_rol: 2,
        nombre: "Luis Castillo",
        documento: "41234567",
        telefono: "983456789",
        usuario_sistema: "lcastillo",
        password_hash: "demo_hash_005",
        estado: "Inactivo",
        fecha_registro: "2026-10-10"
    }
];

let siguienteId = 6;


// ============================================
// ELEMENTOS
// ============================================

const tabla = document.getElementById("tabla-empleados");

const buscar = document.getElementById("buscar-empleado");
const filtroRol = document.getElementById("filtro-rol");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-empleado");
const formulario = document.getElementById("form-empleado");

const inputId = document.getElementById("empleado-id");
const inputRol = document.getElementById("empleado-rol");
const inputNombre = document.getElementById("empleado-nombre");
const inputDocumento = document.getElementById("empleado-documento");
const inputTelefono = document.getElementById("empleado-telefono");
const inputUsuario = document.getElementById("empleado-usuario");
const inputPassword = document.getElementById("empleado-password");
const inputEstado = document.getElementById("empleado-estado");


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


function obtenerNombreRol(id) {

    const rol = roles.find(
        r => r.id_rol === Number(id)
    );

    return rol ? rol.nombre : "Rol no disponible";

}


function formatearFecha(fecha) {

    if (!fecha) return "—";

    const partes = fecha.split("-");

    if (partes.length !== 3) return fecha;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


function obtenerFechaActual() {

    const fecha = new Date();

    return `${fecha.getFullYear()}-${String(
        fecha.getMonth() + 1
    ).padStart(2, "0")}-${String(
        fecha.getDate()
    ).padStart(2, "0")}`;

}


// ============================================
// CARGAR ROLES
// ============================================

function cargarRoles() {

    const valorFiltro = filtroRol.value;
    const valorFormulario = inputRol.value;

    filtroRol.innerHTML =
        '<option value="">Todos los roles</option>';

    inputRol.innerHTML =
        '<option value="">Selecciona un rol</option>';

    roles.forEach(rol => {

        filtroRol.add(new Option(
            rol.nombre,
            rol.id_rol
        ));

        inputRol.add(new Option(
            rol.nombre,
            rol.id_rol
        ));

    });

    if ([...filtroRol.options].some(
        opcion => opcion.value === valorFiltro
    )) {
        filtroRol.value = valorFiltro;
    }

    if ([...inputRol.options].some(
        opcion => opcion.value === valorFormulario
    )) {
        inputRol.value = valorFormulario;
    }

}


// ============================================
// FILTRAR EMPLEADOS
// ============================================

function obtenerEmpleadosFiltrados() {

    const texto = buscar.value.trim().toLowerCase();

    return empleados.filter(empleado => {

        const nombreRol = obtenerNombreRol(
            empleado.id_rol
        ).toLowerCase();

        const coincideTexto =
            empleado.nombre.toLowerCase().includes(texto) ||
            (empleado.documento || "").toLowerCase().includes(texto) ||
            (empleado.telefono || "").toLowerCase().includes(texto) ||
            empleado.usuario_sistema.toLowerCase().includes(texto) ||
            nombreRol.includes(texto);

        const coincideRol =
            !filtroRol.value ||
            empleado.id_rol === Number(filtroRol.value);

        const coincideEstado =
            !filtroEstado.value ||
            empleado.estado === filtroEstado.value;

        return coincideTexto && coincideRol && coincideEstado;

    });

}


// ============================================
// RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-empleados").textContent =
        empleados.length;

    document.getElementById("total-activos").textContent =
        empleados.filter(e => e.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        empleados.filter(e => e.estado === "Inactivo").length;

}


// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarEmpleados() {

    const filtrados = obtenerEmpleadosFiltrados();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${empleados.length} empleados`;

    if (filtrados.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="9" class="tabla-vacia">
                    <i class="fa-solid fa-users"></i>
                    No se encontraron empleados.
                </td>
            </tr>
        `;

        return;
    }

    tabla.innerHTML = filtrados.map(empleado => `

        <tr>

            <td>${empleado.id_empleado}</td>

            <td>
                <strong class="nombre-empleado">
                    ${escaparHTML(empleado.nombre)}
                </strong>
            </td>

            <td>
                ${escaparHTML(
                    obtenerNombreRol(empleado.id_rol)
                )}
            </td>

            <td>
                ${escaparHTML(empleado.documento || "—")}
            </td>

            <td>
                ${escaparHTML(empleado.telefono || "—")}
            </td>

            <td>
                ${escaparHTML(empleado.usuario_sistema)}
            </td>

            <td>
                ${formatearFecha(empleado.fecha_registro)}
            </td>

            <td>
                <span class="badge-estado ${
                    empleado.estado === "Activo" ? "activo" : "inactivo"
                }">
                    ${escaparHTML(empleado.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-empleado">

                    <button type="button"
                            class="btn-accion editar"
                            data-accion="editar"
                            data-id="${empleado.id_empleado}"
                            title="Editar empleado">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button type="button"
                            class="btn-accion desactivar"
                            data-accion="estado"
                            data-id="${empleado.id_empleado}"
                            title="${
                                empleado.estado === "Activo"
                                    ? "Desactivar empleado"
                                    : "Activar empleado"
                            }">
                        <i class="fa-solid ${
                            empleado.estado === "Activo"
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
        cambiarEstadoEmpleado(id);
    }

});


// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscar.addEventListener("input", renderizarEmpleados);

filtroRol.addEventListener("change", renderizarEmpleados);

filtroEstado.addEventListener("change", renderizarEmpleados);


// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {

        buscar.value = "";
        filtroRol.value = "";
        filtroEstado.value = "";

        renderizarEmpleados();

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

    // Restablecer el campo de contraseña.
    inputPassword.required = true;

    inputPassword.placeholder = "Ingresa una contraseña";

}


document.getElementById("btn-nuevo-empleado")
    .addEventListener("click", () => {

        formulario.reset();

        inputId.value = "";

        cargarRoles();

        inputEstado.value = "Activo";

        inputPassword.required = true;

        inputPassword.placeholder = "Ingresa una contraseña";

        document.getElementById("titulo-modal").textContent =
            "Nuevo empleado";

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
// EDITAR EMPLEADO
// ============================================

function abrirModalEditar(id) {

    const empleado = empleados.find(
        e => e.id_empleado === id
    );

    if (!empleado) return;

    formulario.reset();

    cargarRoles();

    inputId.value = empleado.id_empleado;
    inputRol.value = String(empleado.id_rol);
    inputNombre.value = empleado.nombre;
    inputDocumento.value = empleado.documento || "";
    inputTelefono.value = empleado.telefono || "";
    inputUsuario.value = empleado.usuario_sistema;
    inputEstado.value = empleado.estado;

    // La contraseña no se muestra ni se recupera.
    // Si se deja vacía, se conserva la existente.

    inputPassword.value = "";
    inputPassword.required = false;
    inputPassword.placeholder =
        "Dejar vacío para conservar la contraseña";

    document.getElementById("titulo-modal").textContent =
        "Editar empleado";

    abrirModal();

}


// ============================================
// VALIDAR DOCUMENTO
// ============================================

function validarDocumento(documento) {

    if (!documento) {
        return true;
    }

    if (!/^\d+$/.test(documento)) {

        alert("El documento debe contener solamente números.");

        return false;
    }

    return true;

}


// ============================================
// GUARDAR EMPLEADO
// ============================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = inputId.value.trim();

    const idRol = Number(inputRol.value);

    const nombre = inputNombre.value.trim();
    const documento = inputDocumento.value.trim();
    const telefono = inputTelefono.value.trim();
    const usuario = inputUsuario.value.trim();
    const password = inputPassword.value;
    const estado = inputEstado.value;

    // Validar campos obligatorios.

    if (!idRol || !nombre || !usuario) {

        alert("Completa los campos obligatorios.");

        return;
    }

    if (!id && !password) {

        alert("Debes ingresar una contraseña para el nuevo empleado.");

        return;
    }

    if (!validarDocumento(documento)) {
        return;
    }

    // Validar usuario duplicado.

    const usuarioDuplicado = empleados.some(empleado =>
        empleado.usuario_sistema.toLowerCase() === usuario.toLowerCase() &&
        empleado.id_empleado !== Number(id)
    );

    if (usuarioDuplicado) {

        alert("Ya existe un empleado registrado con ese usuario.");

        return;
    }

    // Validar documento duplicado.

    const documentoDuplicado = documento
        ? empleados.some(empleado =>
            empleado.documento === documento &&
            empleado.id_empleado !== Number(id)
        )
        : false;

    if (documentoDuplicado) {

        alert("Ya existe un empleado registrado con ese documento.");

        return;
    }

    // ========================================
    // EDITAR
    // ========================================

    if (id) {

        const empleado = empleados.find(
            e => e.id_empleado === Number(id)
        );

        if (!empleado) return;

        empleado.id_rol = idRol;
        empleado.nombre = nombre;
        empleado.documento = documento;
        empleado.telefono = telefono;
        empleado.usuario_sistema = usuario;
        empleado.estado = estado;

        // Si se ingresó una contraseña nueva,
        // se actualiza el valor demostrativo.
        // En el sistema real debe guardarse un hash seguro.

        if (password) {
            empleado.password_hash = `demo_actualizacion_${Date.now()}`;
        }

    } else {

        // ====================================
        // REGISTRAR
        // ====================================

        empleados.push({

            id_empleado: siguienteId++,
            id_rol: idRol,
            nombre,
            documento,
            telefono,
            usuario_sistema: usuario,

            // Valor ficticio para la demostración.
            // No representa un hash seguro.
            password_hash: `demo_nuevo_${Date.now()}`,

            estado,
            fecha_registro: obtenerFechaActual()

        });

    }

    renderizarEmpleados();

    cerrarModal();

    alert(
        "Empleado guardado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

});


// ============================================
// ACTIVAR / DESACTIVAR EMPLEADO
// ============================================

function cambiarEstadoEmpleado(id) {

    const empleado = empleados.find(
        e => e.id_empleado === id
    );

    if (!empleado) return;

    const nuevoEstado =
        empleado.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";

    if (!confirm(
        `¿Deseas ${accion} al empleado "${empleado.nombre}"?`
    )) {
        return;
    }

    empleado.estado = nuevoEstado;

    renderizarEmpleados();

    alert(
        "Estado actualizado en la demostración. " +
        "No se modificó ninguna base de datos."
    );

}


// ============================================
// INICIALIZACIÓN
// ============================================

cargarRoles();

renderizarEmpleados();