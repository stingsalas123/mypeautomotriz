
// ============================================
// CONDICIONES DE PAGO DEMOSTRATIVAS
// Sin conexión con una base de datos.
// ============================================

let condiciones = [
    {
        id: 1,
        nombre: "Contado",
        dias_credito: 0,
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Crédito a 7 días",
        dias_credito: 7,
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Crédito a 15 días",
        dias_credito: 15,
        estado: "Activo"
    },
    {
        id: 4,
        nombre: "Crédito a 30 días",
        dias_credito: 30,
        estado: "Activo"
    },
    {
        id: 5,
        nombre: "Crédito a 45 días",
        dias_credito: 45,
        estado: "Inactivo"
    }
];

let siguienteId = 6;

// ============================================
// ELEMENTOS DEL DOM
// ============================================

const tabla = document.getElementById("tabla-condiciones");
const buscar = document.getElementById("buscar-condicion");
const filtroEstado = document.getElementById("filtro-estado");

const modal = document.getElementById("modal-condicion");
const formulario = document.getElementById("form-condicion");

// ============================================
// ESCAPAR HTML
// ============================================

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// ============================================
// ACTUALIZAR RESUMEN
// ============================================

function actualizarResumen() {

    document.getElementById("total-registros").textContent =
        condiciones.length;

    document.getElementById("total-activos").textContent =
        condiciones.filter(c => c.estado === "Activo").length;

    document.getElementById("total-inactivos").textContent =
        condiciones.filter(c => c.estado === "Inactivo").length;
}

// ============================================
// MOSTRAR DÍAS DE CRÉDITO
// ============================================

function mostrarDias(dias) {

    if (dias === 0) {
        return `
            <span class="dias-credito contado">
                Contado
            </span>
        `;
    }

    return `
        <span class="dias-credito">
            ${dias} ${dias === 1 ? "día" : "días"}
        </span>
    `;
}

// ============================================
// RENDERIZAR TABLA
// ============================================

function renderizarCondiciones() {

    const texto = buscar.value.trim().toLocaleLowerCase("es");
    const estado = filtroEstado.value;

    const filtradas = condiciones.filter(c =>

        c.nombre.toLocaleLowerCase("es").includes(texto) &&

        (!estado || c.estado === estado)
    );

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtradas.length} de ${condiciones.length} condiciones de pago`;

    tabla.innerHTML = filtradas.length
        ? filtradas.map(c => `

            <tr>

                <td>
                    ${String(c.id).padStart(3, "0")}
                </td>

                <td>
                    <span class="nombre-registro">
                        ${escaparHTML(c.nombre)}
                    </span>
                </td>

                <td>
                    ${mostrarDias(c.dias_credito)}
                </td>

                <td>
                    <span class="badge-estado ${c.estado === "Activo" ? "activo" : "inactivo"}">
                        ${c.estado}
                    </span>
                </td>

                <td>
                    <div class="acciones-catalogo">

                        <button
                            type="button"
                            class="btn-accion"
                            data-accion="editar"
                            data-id="${c.id}"
                            title="Editar">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            type="button"
                            class="btn-accion estado"
                            data-accion="estado"
                            data-id="${c.id}"
                            title="${c.estado === "Activo" ? "Desactivar" : "Reactivar"}">

                            <i class="fa-solid ${c.estado === "Activo" ? "fa-ban" : "fa-rotate-left"}"></i>

                        </button>

                    </div>
                </td>

            </tr>

        `).join("")

        : `
            <tr>
                <td colspan="5" class="tabla-vacia">
                    <i class="fa-solid fa-list-check"></i>
                    No se encontraron condiciones de pago.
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

    document.getElementById("condicion-nombre").focus();
}

function cerrarModal() {

    modal.hidden = true;
    document.body.style.overflow = "";

    formulario.reset();

    document.getElementById("condicion-id").value = "";
}

// ============================================
// NUEVA CONDICIÓN
// ============================================

document.getElementById("btn-nueva-condicion")
    .addEventListener("click", () => {

        formulario.reset();

        document.getElementById("condicion-id").value = "";
        document.getElementById("condicion-dias").value = 0;
        document.getElementById("condicion-estado").value = "Activo";

        document.getElementById("titulo-modal").textContent =
            "Nueva condición de pago";

        abrirModal();
    });

// ============================================
// EDITAR CONDICIÓN
// ============================================

function editarCondicion(id) {

    const condicion = condiciones.find(c => c.id === id);

    if (!condicion) return;

    document.getElementById("condicion-id").value =
        condicion.id;

    document.getElementById("condicion-nombre").value =
        condicion.nombre;

    document.getElementById("condicion-dias").value =
        condicion.dias_credito;

    document.getElementById("condicion-estado").value =
        condicion.estado;

    document.getElementById("titulo-modal").textContent =
        "Editar condición de pago";

    abrirModal();
}

// ============================================
// ACTIVAR / DESACTIVAR CONDICIÓN
// ============================================

function cambiarEstado(id) {

    const condicion = condiciones.find(c => c.id === id);

    if (!condicion) return;

    const nuevoEstado =
        condicion.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "reactivar" : "desactivar";

    if (confirm(`¿Deseas ${accion} la condición "${condicion.nombre}"?`)) {

        condicion.estado = nuevoEstado;

        renderizarCondiciones();
    }
}

// ============================================
// EVENTOS DE LA TABLA
// ============================================

tabla.addEventListener("click", evento => {

    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "editar") {
        editarCondicion(id);
    }

    if (boton.dataset.accion === "estado") {
        cambiarEstado(id);
    }
});

// ============================================
// GUARDAR CONDICIÓN
// ============================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = Number(
        document.getElementById("condicion-id").value
    );

    const nombre = document.getElementById("condicion-nombre")
        .value.trim();

    const diasCredito = Number(
        document.getElementById("condicion-dias").value
    );

    const estado = document.getElementById("condicion-estado").value;

    // VALIDAR NOMBRE

    if (!nombre) {
        return alert("Ingresa el nombre de la condición de pago.");
    }

    // VALIDAR DÍAS DE CRÉDITO

    if (
        !Number.isInteger(diasCredito) ||
        diasCredito < 0
    ) {
        return alert("Los días de crédito deben ser un número entero igual o mayor a cero.");
    }

    // VALIDAR NOMBRE DUPLICADO

    const duplicada = condiciones.some(c =>
        c.nombre.toLocaleLowerCase("es") === nombre.toLocaleLowerCase("es") &&
        c.id !== id
    );

    if (duplicada) {
        return alert("Ya existe una condición de pago con ese nombre.");
    }

    // EDITAR REGISTRO

    if (id) {

        const condicion = condiciones.find(c => c.id === id);

        if (!condicion) return;

        Object.assign(condicion, {
            nombre,
            dias_credito: diasCredito,
            estado
        });

    }

    // REGISTRAR NUEVO

    else {

        condiciones.push({
            id: siguienteId++,
            nombre,
            dias_credito: diasCredito,
            estado
        });

    }

    renderizarCondiciones();

    cerrarModal();
});

// ============================================
// BUSCADOR Y FILTROS
// ============================================

[buscar, filtroEstado].forEach(control => {

    control.addEventListener("input", renderizarCondiciones);

    control.addEventListener("change", renderizarCondiciones);

});

// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {

        buscar.value = "";
        filtroEstado.value = "";

        renderizarCondiciones();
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

renderizarCondiciones();
