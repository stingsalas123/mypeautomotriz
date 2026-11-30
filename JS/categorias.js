// ============================================
// CATEGORÍAS DEMOSTRATIVAS
// Sin conexión con una base de datos.
// ============================================

let categorias = [
    {
        id: 1,
        nombre: "Filtros",
        descripcion: "Filtros de aceite, aire del motor, combustible y aire acondicionado.",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Frenos",
        descripcion: "Pastillas y discos de freno para vehículos.",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Encendido y eléctrico",
        descripcion: "Bujías, alternadores y componentes del sistema eléctrico automotriz.",
        estado: "Activo"
    },
    {
        id: 4,
        nombre: "Baterías",
        descripcion: "Baterías automotrices de diferentes capacidades y especificaciones.",
        estado: "Activo"
    },
    {
        id: 5,
        nombre: "Lubricantes y fluidos",
        descripcion: "Aceites de motor y refrigerantes para vehículos.",
        estado: "Activo"
    },
    {
        id: 6,
        nombre: "Iluminación",
        descripcion: "Focos y componentes del sistema de iluminación automotriz.",
        estado: "Activo"
    },
    {
        id: 7,
        nombre: "Accesorios",
        descripcion: "Accesorios automotrices, como plumillas limpiaparabrisas.",
        estado: "Activo"
    },
    {
        id: 8,
        nombre: "Suspensión y dirección",
        descripcion: "Amortiguadores, rodamientos y componentes relacionados.",
        estado: "Activo"
    },
    {
        id: 9,
        nombre: "Motor",
        descripcion: "Correas de distribución y otros componentes del motor.",
        estado: "Activo"
    }
];

let siguienteId = 10;

// ============================================
// ELEMENTOS DEL HTML
// ============================================

const tabla = document.getElementById("tabla-categorias");
const buscar = document.getElementById("buscar-categoria");
const filtroEstado = document.getElementById("filtro-estado");
const modal = document.getElementById("modal-categoria");
const formulario = document.getElementById("form-categoria");

// ============================================
// SEGURIDAD: ESCAPAR TEXTO HTML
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
// ACTUALIZAR TARJETAS DE RESUMEN
// ============================================

function actualizarResumen() {
    document.getElementById("total-registros").textContent =
        categorias.length;

    document.getElementById("total-activos").textContent =
        categorias.filter(c => c.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        categorias.filter(c => c.estado === "Inactivo").length;
}

// ============================================
// MOSTRAR CATEGORÍAS
// ============================================

function renderizarCategorias() {
    const texto = buscar.value.trim().toLocaleLowerCase("es");
    const estado = filtroEstado.value;

    const filtradas = categorias.filter(categoria => {
        const coincideTexto =
            categoria.nombre.toLocaleLowerCase("es").includes(texto) ||
            (categoria.descripcion || "")
                .toLocaleLowerCase("es")
                .includes(texto);

        const coincideEstado =
            !estado || categoria.estado === estado;

        return coincideTexto && coincideEstado;
    });

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtradas.length} de ${categorias.length} categorías`;

    tabla.innerHTML = filtradas.length
        ? filtradas.map(categoria => `
            <tr>
                <td>${String(categoria.id).padStart(3, "0")}</td>

                <td>
                    <span class="nombre-registro">
                        ${escaparHTML(categoria.nombre)}
                    </span>
                </td>

                <td>
                    <span class="descripcion-registro">
                        ${escaparHTML(
                            categoria.descripcion || "Sin descripción"
                        )}
                    </span>
                </td>

                <td>
                    <span class="badge-estado ${
                        categoria.estado === "Activo"
                            ? "activo"
                            : "inactivo"
                    }">
                        ${escaparHTML(categoria.estado)}
                    </span>
                </td>

                <td>
                    <div class="acciones-catalogo">

                        <button type="button"
                                class="btn-accion"
                                data-accion="editar"
                                data-id="${categoria.id}"
                                title="Editar categoría"
                                aria-label="Editar categoría">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                                class="btn-accion estado"
                                data-accion="estado"
                                data-id="${categoria.id}"
                                title="${
                                    categoria.estado === "Activo"
                                        ? "Desactivar categoría"
                                        : "Reactivar categoría"
                                }"
                                aria-label="${
                                    categoria.estado === "Activo"
                                        ? "Desactivar categoría"
                                        : "Reactivar categoría"
                                }">
                            <i class="fa-solid ${
                                categoria.estado === "Activo"
                                    ? "fa-ban"
                                    : "fa-rotate-left"
                            }"></i>
                        </button>

                    </div>
                </td>
            </tr>
        `).join("")
        : `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    <i class="fa-solid fa-layer-group"></i>
                    No se encontraron categorías.
                </td>
            </tr>
        `;

    actualizarResumen();
}

// ============================================
// ABRIR Y CERRAR MODAL
// ============================================

function abrirModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("categoria-nombre").focus();
}

function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    formulario.reset();
    document.getElementById("categoria-id").value = "";
}

// ============================================
// NUEVA CATEGORÍA
// ============================================

document.getElementById("btn-nueva-categoria")
    .addEventListener("click", () => {

        formulario.reset();

        document.getElementById("categoria-id").value = "";
        document.getElementById("categoria-estado").value = "Activo";
        document.getElementById("titulo-modal").textContent =
            "Nueva categoría";

        abrirModal();
    });

// ============================================
// EDITAR CATEGORÍA
// ============================================

function editarCategoria(id) {
    const categoria = categorias.find(c => c.id === id);

    if (!categoria) return;

    document.getElementById("categoria-id").value = categoria.id;
    document.getElementById("categoria-nombre").value =
        categoria.nombre;
    document.getElementById("categoria-descripcion").value =
        categoria.descripcion || "";
    document.getElementById("categoria-estado").value =
        categoria.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar categoría";

    abrirModal();
}

// ============================================
// EDITAR Y CAMBIAR ESTADO DESDE LA TABLA
// ============================================

tabla.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;

    if (accion === "editar") {
        editarCategoria(id);
    }

    if (accion === "estado") {
        const categoria = categorias.find(c => c.id === id);

        if (!categoria) return;

        const nuevoEstado =
            categoria.estado === "Activo" ? "Inactivo" : "Activo";

        const mensaje = nuevoEstado === "Inactivo"
            ? `¿Deseas desactivar la categoría "${categoria.nombre}"?`
            : `¿Deseas reactivar la categoría "${categoria.nombre}"?`;

        if (confirm(mensaje)) {
            categoria.estado = nuevoEstado;
            renderizarCategorias();
        }
    }
});

// ============================================
// GUARDAR CATEGORÍA
// ============================================

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const id = Number(
        document.getElementById("categoria-id").value
    );

    const nombre = document.getElementById("categoria-nombre")
        .value.trim();

    const descripcion = document.getElementById("categoria-descripcion")
        .value.trim();

    const estado = document.getElementById("categoria-estado").value;

    if (!nombre) {
        alert("Ingresa el nombre de la categoría.");
        return;
    }

    if (nombre.length > 80) {
        alert("El nombre no puede superar los 80 caracteres.");
        return;
    }

    if (descripcion.length > 200) {
        alert("La descripción no puede superar los 200 caracteres.");
        return;
    }

    // Validar el nombre UNIQUE, sin distinguir mayúsculas/minúsculas.
    const duplicada = categorias.some(categoria =>
        categoria.nombre.toLocaleLowerCase("es") ===
            nombre.toLocaleLowerCase("es") &&
        categoria.id !== id
    );

    if (duplicada) {
        alert("Ya existe una categoría con ese nombre.");
        return;
    }

    if (id) {
        // Actualizar el registro existente.
        const categoria = categorias.find(c => c.id === id);

        if (!categoria) return;

        Object.assign(categoria, {
            nombre,
            descripcion,
            estado
        });

    } else {
        // Crear un nuevo registro.
        categorias.push({
            id: siguienteId++,
            nombre,
            descripcion,
            estado
        });
    }

    renderizarCategorias();
    cerrarModal();
});

// ============================================
// FILTROS
// ============================================

buscar.addEventListener("input", renderizarCategorias);
filtroEstado.addEventListener("change", renderizarCategorias);

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {
        buscar.value = "";
        filtroEstado.value = "";

        renderizarCategorias();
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
// INICIALIZAR MÓDULO
// ============================================

renderizarCategorias();