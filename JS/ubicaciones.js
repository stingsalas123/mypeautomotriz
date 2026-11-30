
 // ============================================
 // UBICACIONES DEMOSTRATIVAS
 // Sin conexión a una base de datos.
 // ============================================

const almacenesDisponibles = [
    { id_almacen: 1, nombre: "Almacén principal" },
    { id_almacen: 2, nombre: "Exhibición" }
];

let ubicaciones = [
    // ============================================
    // ALMACÉN PRINCIPAL
    // ============================================
    {
        id_ubicacion: 1,
        id_almacen: 1,
        piso: "1",
        codigo: "A-01",
        descripcion: "Estante de filtros de aceite",
        estado: "Activo"
    },
    {
        id_ubicacion: 2,
        id_almacen: 1,
        piso: "1",
        codigo: "A-02",
        descripcion: "Estante de pastillas de freno",
        estado: "Activo"
    },
    {
        id_ubicacion: 3,
        id_almacen: 1,
        piso: "1",
        codigo: "A-03",
        descripcion: "Estante de filtros de aire",
        estado: "Activo"
    },
    {
        id_ubicacion: 4,
        id_almacen: 1,
        piso: "1",
        codigo: "A-04",
        descripcion: "Estante de lubricantes y aceites",
        estado: "Activo"
    },
    {
        id_ubicacion: 5,
        id_almacen: 1,
        piso: "2",
        codigo: "B-01",
        descripcion: "Estante de bujías y componentes eléctricos",
        estado: "Activo"
    },
    {
        id_ubicacion: 6,
        id_almacen: 1,
        piso: "2",
        codigo: "B-02",
        descripcion: "Espacio para baterías automotrices",
        estado: "Activo"
    },
    {
        id_ubicacion: 7,
        id_almacen: 1,
        piso: "2",
        codigo: "B-03",
        descripcion: "Estante de repuestos variados",
        estado: "Activo"
    },
    {
        id_ubicacion: 8,
        id_almacen: 1,
        piso: "2",
        codigo: "B-04",
        descripcion: "Estante de componentes de motor",
        estado: "Activo"
    },
    {
        id_ubicacion: 9,
        id_almacen: 1,
        piso: "3",
        codigo: "C-01",
        descripcion: "Estante de iluminación automotriz",
        estado: "Activo"
    },
    {
        id_ubicacion: 10,
        id_almacen: 1,
        piso: "3",
        codigo: "C-02",
        descripcion: "Estante de accesorios automotrices",
        estado: "Activo"
    },

    // ============================================
    // EXHIBICIÓN
    // ============================================
    {
        id_ubicacion: 11,
        id_almacen: 2,
        piso: "1",
        codigo: "E-01",
        descripcion: "Exhibición de filtros de aceite",
        estado: "Activo"
    },
    {
        id_ubicacion: 12,
        id_almacen: 2,
        piso: "1",
        codigo: "E-02",
        descripcion: "Exhibición de pastillas de freno",
        estado: "Activo"
    },
    {
        id_ubicacion: 13,
        id_almacen: 2,
        piso: "1",
        codigo: "E-03",
        descripcion: "Exhibición de filtros de aire",
        estado: "Activo"
    },
    {
        id_ubicacion: 14,
        id_almacen: 2,
        piso: "1",
        codigo: "E-04",
        descripcion: "Exhibición de aceites y lubricantes",
        estado: "Activo"
    },
    {
        id_ubicacion: 15,
        id_almacen: 2,
        piso: "1",
        codigo: "E-05",
        descripcion: "Exhibición de baterías automotrices",
        estado: "Activo"
    },
    {
        id_ubicacion: 16,
        id_almacen: 2,
        piso: "1",
        codigo: "E-06",
        descripcion: "Exhibición de bujías",
        estado: "Activo"
    }
];

let siguienteId = 17;

// ============================================
// ELEMENTOS
// ============================================

const tabla = document.getElementById("tabla-ubicaciones");
const buscar = document.getElementById("buscar-ubicacion");
const filtroAlmacen = document.getElementById("filtro-almacen");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-ubicacion");
const formulario = document.getElementById("form-ubicacion");

const inputId = document.getElementById("ubicacion-id");
const inputAlmacen = document.getElementById("ubicacion-almacen");
const inputPiso = document.getElementById("ubicacion-piso");
const inputCodigo = document.getElementById("ubicacion-codigo");
const inputDescripcion = document.getElementById("ubicacion-descripcion");
const inputEstado = document.getElementById("ubicacion-estado");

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

function obtenerNombreAlmacen(id) {
    const almacen = almacenesDisponibles.find(
        a => a.id_almacen === Number(id)
    );

    return almacen ? almacen.nombre : "Almacén no disponible";
}

// ============================================
// CARGAR ALMACENES EN LOS SELECTORES
// ============================================

function cargarAlmacenes() {
    const valorFiltro = filtroAlmacen.value;
    const valorFormulario = inputAlmacen.value;

    filtroAlmacen.innerHTML =
        '<option value="">Todos los almacenes</option>';

    inputAlmacen.innerHTML =
        '<option value="">Selecciona un almacén</option>';

    almacenesDisponibles.forEach(almacen => {
        filtroAlmacen.add(new Option(
            almacen.nombre,
            almacen.id_almacen
        ));

        inputAlmacen.add(new Option(
            almacen.nombre,
            almacen.id_almacen
        ));
    });

    if ([...filtroAlmacen.options].some(
        opcion => opcion.value === valorFiltro
    )) {
        filtroAlmacen.value = valorFiltro;
    }

    if ([...inputAlmacen.options].some(
        opcion => opcion.value === valorFormulario
    )) {
        inputAlmacen.value = valorFormulario;
    }
}

// ============================================
// FILTRAR UBICACIONES
// ============================================

function obtenerUbicacionesFiltradas() {
    const texto = buscar.value.trim().toLowerCase();

    return ubicaciones.filter(ubicacion => {
        const coincideTexto =
            ubicacion.piso.toLowerCase().includes(texto) ||
            ubicacion.codigo.toLowerCase().includes(texto) ||
            (ubicacion.descripcion || "").toLowerCase().includes(texto) ||
            obtenerNombreAlmacen(ubicacion.id_almacen)
                .toLowerCase().includes(texto);

        const coincideAlmacen =
            !filtroAlmacen.value ||
            ubicacion.id_almacen === Number(filtroAlmacen.value);

        const coincideEstado =
            !filtroEstado.value ||
            ubicacion.estado === filtroEstado.value;

        return coincideTexto && coincideAlmacen && coincideEstado;
    });
}

// ============================================
// RESUMEN
// ============================================

function actualizarResumen() {
    document.getElementById("total-ubicaciones").textContent =
        ubicaciones.length;

    document.getElementById("total-activas").textContent =
        ubicaciones.filter(u => u.estado === "Activo").length;

    document.getElementById("total-inactivas").textContent =
        ubicaciones.filter(u => u.estado === "Inactivo").length;
}

// ============================================
// MOSTRAR TABLA
// ============================================

function renderizarUbicaciones() {
    const filtradas = obtenerUbicacionesFiltradas();

    actualizarResumen();

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtradas.length} de ${ubicaciones.length} ubicaciones`;

    if (filtradas.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="7" class="tabla-vacia">
                    <i class="fa-solid fa-location-dot"></i>
                    No se encontraron ubicaciones.
                </td>
            </tr>
        `;
        return;
    }

    tabla.innerHTML = filtradas.map(ubicacion => `
        <tr class="fila-ubicacion">
            <td>${ubicacion.id_ubicacion}</td>

            <td>${escaparHTML(
                obtenerNombreAlmacen(ubicacion.id_almacen)
            )}</td>

            <td>${escaparHTML(ubicacion.piso)}</td>

            <td>
                <strong>${escaparHTML(ubicacion.codigo)}</strong>
            </td>

            <td>${escaparHTML(
                ubicacion.descripcion || "Sin descripción"
            )}</td>

            <td>
                <span class="badge-estado ${
                    ubicacion.estado === "Activo" ? "activo" : "inactivo"
                }">
                    ${escaparHTML(ubicacion.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-ubicacion">
                    <button type="button"
                            class="btn-accion editar"
                            data-accion="editar"
                            data-id="${ubicacion.id_ubicacion}"
                            title="Editar ubicación">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button type="button"
                            class="btn-accion desactivar"
                            data-accion="estado"
                            data-id="${ubicacion.id_ubicacion}"
                            title="${
                                ubicacion.estado === "Activo"
                                    ? "Desactivar ubicación"
                                    : "Activar ubicación"
                            }">
                        <i class="fa-solid ${
                            ubicacion.estado === "Activo"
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
        cambiarEstadoUbicacion(id);
    }
});

// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

buscar.addEventListener("input", renderizarUbicaciones);
filtroAlmacen.addEventListener("change", renderizarUbicaciones);
filtroEstado.addEventListener("change", renderizarUbicaciones);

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

document.getElementById("btn-nueva-ubicacion")
    .addEventListener("click", () => {
        formulario.reset();
        inputId.value = "";
        inputEstado.value = "Activo";

        cargarAlmacenes();

        document.getElementById("titulo-modal").textContent =
            "Nueva ubicación";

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
// EDITAR UBICACIÓN
// ============================================

function abrirModalEditar(id) {
    const ubicacion = ubicaciones.find(
        u => u.id_ubicacion === id
    );

    if (!ubicacion) return;

    cargarAlmacenes();

    inputId.value = ubicacion.id_ubicacion;
    inputAlmacen.value = String(ubicacion.id_almacen);
    inputPiso.value = ubicacion.piso;
    inputCodigo.value = ubicacion.codigo;
    inputDescripcion.value = ubicacion.descripcion || "";
    inputEstado.value = ubicacion.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar ubicación";

    abrirModal();
}

// ============================================
// GUARDAR UBICACIÓN
// ============================================

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const id = inputId.value.trim();
    const idAlmacen = Number(inputAlmacen.value);
    const piso = inputPiso.value.trim();
    const codigo = inputCodigo.value.trim();
    const descripcion = inputDescripcion.value.trim();
    const estado = inputEstado.value;

    if (!idAlmacen || !piso || !codigo) {
        alert("Completa los campos obligatorios.");
        return;
    }

    const duplicada = ubicaciones.some(ubicacion =>
        ubicacion.id_almacen === idAlmacen &&
        ubicacion.piso.toLowerCase() === piso.toLowerCase() &&
        ubicacion.codigo.toLowerCase() === codigo.toLowerCase() &&
        ubicacion.id_ubicacion !== Number(id)
    );

    if (duplicada) {
        alert(
            "Ya existe una ubicación con ese piso y código " +
            "en el almacén seleccionado."
        );
        return;
    }

    if (id) {
        const ubicacion = ubicaciones.find(
            u => u.id_ubicacion === Number(id)
        );

        if (!ubicacion) return;

        ubicacion.id_almacen = idAlmacen;
        ubicacion.piso = piso;
        ubicacion.codigo = codigo;
        ubicacion.descripcion = descripcion;
        ubicacion.estado = estado;

    } else {
        ubicaciones.push({
            id_ubicacion: siguienteId++,
            id_almacen: idAlmacen,
            piso,
            codigo,
            descripcion,
            estado
        });
    }

    renderizarUbicaciones();
    cerrarModal();

    alert(
        "Ubicación guardada en la demostración. " +
        "No se modificó ninguna base de datos."
    );
});

// ============================================
// ACTIVAR / DESACTIVAR
// ============================================

function cambiarEstadoUbicacion(id) {
    const ubicacion = ubicaciones.find(
        u => u.id_ubicacion === id
    );

    if (!ubicacion) return;

    const nuevoEstado =
        ubicacion.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "activar" : "desactivar";

    if (!confirm(
        `¿Deseas ${accion} la ubicación ${ubicacion.codigo}?`
    )) {
        return;
    }

    ubicacion.estado = nuevoEstado;

    renderizarUbicaciones();

    alert(
        "Estado actualizado en la demostración. " +
        "No se modificó ninguna base de datos."
    );
}

// ============================================
// INICIALIZACIÓN
// ============================================

cargarAlmacenes();
renderizarUbicaciones();
