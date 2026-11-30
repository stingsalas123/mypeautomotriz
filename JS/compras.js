// ============================================
// MÓDULO COMPRAS - DATOS DEMOSTRATIVOS
// No existe conexión con la base de datos.
// Estructura basada en compras y detalle_compra.
// ============================================

const proveedores = [
    "Repuestos del Norte S.A.C.",
    "Importaciones Automotrices S.A.C.",
    "Distribuidora Filtros Perú S.A.C.",
    "Lubricantes del Pacífico S.A.C."
];

const empleados = [
    "Rosa Delgado",
    "Miguel Sánchez",
    "Carla Bayona",
    "Diego Ordinola"
];

const condicionesPago = [
    "Contado",
    "Crédito a 7 días",
    "Crédito a 15 días",
    "Crédito a 30 días"
];

const metodosPago = [
    "Efectivo",
    "Yape",
    "Plin",
    "Transferencia",
    "Tarjeta"
];

const tiposComprobante = [
    "Factura",
    "Boleta"
];

const productos = [
    {id:1,sku:"FIL-001",descripcion:"Filtro de aceite",costo:22,ubicaciones:["Almacén principal - 1er piso - A-01","Exhibición - 1er piso - E-01"]},
    {id:2,sku:"PAS-002",descripcion:"Pastillas de freno delanteras",costo:85,ubicaciones:["Almacén principal - 1er piso - B-01"]},
    {id:3,sku:"BUJ-003",descripcion:"Bujía de encendido",costo:16,ubicaciones:["Almacén principal - 1er piso - A-02"]},
    {id:4,sku:"FIL-004",descripcion:"Filtro de aire del motor",costo:31,ubicaciones:["Almacén principal - 1er piso - A-01"]},
    {id:5,sku:"BAT-005",descripcion:"Batería automotriz 12V",costo:245,ubicaciones:["Almacén principal - 2do piso - C-01"]},
    {id:6,sku:"LUB-006",descripcion:"Aceite de motor 1 litro",costo:23,ubicaciones:["Almacén principal - 1er piso - B-02","Exhibición - 1er piso - E-02"]},
    {id:7,sku:"PAS-007",descripcion:"Pastillas de freno traseras",costo:64,ubicaciones:["Almacén principal - 1er piso - B-01"]},
    {id:8,sku:"FIL-008",descripcion:"Filtro de combustible",costo:27,ubicaciones:["Almacén principal - 1er piso - A-02"]},
    {id:9,sku:"LUB-009",descripcion:"Aceite de motor 5W-30 4 litros",costo:108,ubicaciones:["Almacén principal - 1er piso - B-02"]},
    {id:10,sku:"BAT-010",descripcion:"Batería automotriz 12V 55Ah",costo:290,ubicaciones:["Almacén principal - 2do piso - C-01"]},
    {id:11,sku:"BUJ-011",descripcion:"Juego de bujías de encendido",costo:59,ubicaciones:["Almacén principal - 1er piso - A-02"]},
    {id:12,sku:"LUM-012",descripcion:"Foco halógeno H4",costo:15,ubicaciones:["Exhibición - 1er piso - E-03"]},
    {id:13,sku:"LIM-013",descripcion:"Plumillas limpiaparabrisas",costo:24,ubicaciones:["Exhibición - 1er piso - E-04"]},
    {id:14,sku:"PAS-014",descripcion:"Disco de freno delantero",costo:128,ubicaciones:["Almacén principal - 2do piso - C-02"]},
    {id:15,sku:"FIL-015",descripcion:"Filtro de aire acondicionado",costo:34,ubicaciones:["Almacén principal - 1er piso - A-01"]},
    {id:16,sku:"REF-016",descripcion:"Refrigerante para radiador 1 litro",costo:14,ubicaciones:["Almacén principal - 1er piso - B-03"]},
    {id:17,sku:"ALT-017",descripcion:"Alternador automotriz",costo:420,ubicaciones:["Almacén principal - 2do piso - C-02"]},
    {id:18,sku:"AMO-018",descripcion:"Amortiguador delantero",costo:150,ubicaciones:["Almacén principal - 2do piso - C-02"]},
    {id:19,sku:"ROD-019",descripcion:"Rodamiento de rueda",costo:49,ubicaciones:["Almacén principal - 1er piso - B-04"]},
    {id:20,sku:"COR-020",descripcion:"Correa de distribución",costo:76,ubicaciones:["Almacén principal - 1er piso - B-04"]}
];

let compras = [
    {
        id:1,
        proveedor:proveedores[0],
        empleado:empleados[1],
        condicion:"Contado",
        metodo:"Transferencia",
        fecha:"2026-10-08",
        tipoComprobante:"Factura",
        numeroComprobante:"F001-000125",
        observaciones:"Reposición de filtros y bujías.",
        estado:"Registrada",
        detalles:[
            {productoId:1,ubicacion:productos[0].ubicaciones[0],cantidad:20,costoUnitario:22},
            {productoId:3,ubicacion:productos[2].ubicaciones[0],cantidad:30,costoUnitario:16},
            {productoId:4,ubicacion:productos[3].ubicaciones[0],cantidad:12,costoUnitario:31}
        ]
    },
    {
        id:2,
        proveedor:proveedores[1],
        empleado:empleados[0],
        condicion:"Crédito 30 días",
        metodo:"",
        fecha:"2026-10-12",
        tipoComprobante:"Factura",
        numeroComprobante:"F002-000087",
        observaciones:"Compra de componentes de freno.",
        estado:"Registrada",
        detalles:[
            {productoId:2,ubicacion:productos[1].ubicaciones[0],cantidad:8,costoUnitario:85},
            {productoId:14,ubicacion:productos[13].ubicaciones[0],cantidad:5,costoUnitario:128}
        ]
    },
    {
        id:3,
        proveedor:proveedores[3],
        empleado:empleados[1],
        condicion:"Contado",
        metodo:"Yape",
        fecha:"2026-10-16",
        tipoComprobante:"Boleta",
        numeroComprobante:"B001-000342",
        observaciones:"Aceites y refrigerantes.",
        estado:"Registrada",
        detalles:[
            {productoId:6,ubicacion:productos[5].ubicaciones[0],cantidad:24,costoUnitario:23},
            {productoId:9,ubicacion:productos[8].ubicaciones[0],cantidad:6,costoUnitario:108},
            {productoId:16,ubicacion:productos[15].ubicaciones[0],cantidad:18,costoUnitario:14}
        ]
    },
    {
        id:4,
        proveedor:proveedores[2],
        empleado:empleados[0],
        condicion:"Crédito 15 días",
        metodo:"",
        fecha:"2026-10-20",
        tipoComprobante:"Factura",
        numeroComprobante:"F003-000051",
        observaciones:"Compra anulada por duplicidad de comprobante.",
        estado:"Anulada",
        detalles:[
            {productoId:8,ubicacion:productos[7].ubicaciones[0],cantidad:10,costoUnitario:27}
        ]
    }
];

let siguienteId = 5;

const $ = id => document.getElementById(id);

const moneda = valor =>
    new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    }).format(Number(valor) || 0);

const escaparHTML = valor =>
    String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[caracter]));

const obtenerProducto = id =>
    productos.find(producto => producto.id === Number(id));

const calcularTotal = compra =>
    compra.detalles.reduce(
        (suma, detalle) =>
            suma + Number(detalle.cantidad) * Number(detalle.costoUnitario),
        0
    );

const fechaActual = () => {
    const hoy = new Date();

    return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
};

// ============================================
// CARGAR OPCIONES DE LOS SELECT
// ============================================

function cargarOpciones(id, valores, textoInicial, incluirVacio = false) {
    const select = $(id);

    if (!select) return;

    select.innerHTML =
        (incluirVacio ? `<option value="">${textoInicial}</option>` : "") +
        valores.map(valor =>
            `<option value="${escaparHTML(valor)}">${escaparHTML(valor)}</option>`
        ).join("");
}

function inicializarCombos() {
    cargarOpciones("filtro-proveedor", proveedores, "Todos los proveedores", true);
    cargarOpciones("filtro-condicion", condicionesPago, "Todas", true);

    cargarOpciones("compra-proveedor", proveedores, "Selecciona un proveedor");
    cargarOpciones("compra-empleado", empleados, "Selecciona un empleado");
    cargarOpciones("compra-condicion", condicionesPago, "Selecciona una condición");
    cargarOpciones("compra-metodo", metodosPago, "No especificado", true);
    cargarOpciones("compra-tipo-comprobante", tiposComprobante, "Selecciona un tipo");
}

// ============================================
// TARJETAS DE RESUMEN
// ============================================

function actualizarResumen() {
    const registradas = compras.filter(c => c.estado === "Registrada");

    $("total-compras").textContent = compras.length;

    $("total-registradas").textContent = registradas.length;

    $("total-anuladas").textContent =
        compras.filter(c => c.estado === "Anulada").length;

    $("monto-compras").textContent = moneda(
        registradas.reduce((suma, c) => suma + calcularTotal(c), 0)
    );
}

// ============================================
// FILTROS
// ============================================

function obtenerComprasFiltradas() {
    const busqueda = $("buscar-compra").value.trim().toLowerCase();

    const proveedor = $("filtro-proveedor").value;
    const condicion = $("filtro-condicion").value;
    const estado = $("filtro-estado").value;

    const desde = $("filtro-desde").value;
    const hasta = $("filtro-hasta").value;

    return compras.filter(c => {
        const coincideTexto =
            !busqueda ||
            c.numeroComprobante.toLowerCase().includes(busqueda) ||
            c.proveedor.toLowerCase().includes(busqueda);

        return (
            coincideTexto &&
            (!proveedor || c.proveedor === proveedor) &&
            (!condicion || c.condicion === condicion) &&
            (!estado || c.estado === estado) &&
            (!desde || c.fecha >= desde) &&
            (!hasta || c.fecha <= hasta)
        );
    }).sort((a, b) =>
        b.fecha.localeCompare(a.fecha) || b.id - a.id
    );
}

// ============================================
// RENDERIZAR TABLA
// ============================================

function renderizarTabla() {
    const lista = obtenerComprasFiltradas();

    $("texto-resultados").textContent =
        `Mostrando ${lista.length} de ${compras.length} compras`;

    if (!lista.length) {
        $("tabla-compras").innerHTML = `
            <tr>
                <td colspan="10" class="tabla-vacia">
                    No se encontraron compras con los filtros seleccionados.
                </td>
            </tr>
        `;

        return;
    }

    $("tabla-compras").innerHTML = lista.map(c => {
        const total = calcularTotal(c);

        return `
            <tr class="fila-compra" data-id="${c.id}" tabindex="0">

                <td>
                    <button
                        type="button"
                        class="btn-expandir"
                        data-accion="expandir"
                        data-id="${c.id}"
                        aria-expanded="false"
                        aria-label="Ver detalle">

                        <i class="fa-solid fa-chevron-right"></i>
                    </button>
                </td>

                <td class="numero-compra">
                    ${String(c.id).padStart(4, "0")}
                </td>

                <td>${formatearFecha(c.fecha)}</td>

                <td>${escaparHTML(c.proveedor)}</td>

                <td>
                    ${escaparHTML(c.tipoComprobante)}
                    <small class="codigo-comprobante">
                        ${escaparHTML(c.numeroComprobante)}
                    </small>
                </td>

                <td>${escaparHTML(c.condicion)}</td>

                <td>${escaparHTML(c.metodo || "No especificado")}</td>

                <td class="importe-compra">${moneda(total)}</td>

                <td>
                    <span class="badge-estado ${c.estado.toLowerCase()}">
                        ${c.estado}
                    </span>
                </td>

                <td>
                    <div class="acciones-compra">

                        <button
                            type="button"
                            class="btn-accion ver"
                            data-accion="ver"
                            data-id="${c.id}"
                            title="Consultar detalle">

                            <i class="fa-solid fa-eye"></i>
                        </button>

                        <button
                            type="button"
                            class="btn-accion anular"
                            data-accion="anular"
                            data-id="${c.id}"
                            title="Anular compra"
                            ${c.estado === "Anulada" ? "disabled" : ""}>

                            <i class="fa-solid fa-ban"></i>
                        </button>

                    </div>
                </td>

            </tr>
        `;
    }).join("");
}

function formatearFecha(fecha) {
    if (!fecha) return "—";

    const [anio, mes, dia] = fecha.split("-");

    return `${dia}/${mes}/${anio}`;
}

// ============================================
// DETALLE DE COMPRA
// ============================================

function renderizarDetalleCompra(id) {
    const compra = compras.find(c => c.id === Number(id));

    if (!compra) return;

    const fila = $("tabla-compras").querySelector(`tr[data-id="${id}"]`);

    if (!fila) return;

    const existente = fila.nextElementSibling;

    if (existente?.classList.contains("fila-detalle-compra")) {
        existente.remove();

        fila.querySelector("[data-accion='expandir']")
            ?.setAttribute("aria-expanded", "false");

        return;
    }

    document.querySelectorAll(".fila-detalle-compra").forEach(e => e.remove());

    document.querySelectorAll("[data-accion='expandir']").forEach(b =>
        b.setAttribute("aria-expanded", "false")
    );

    fila.querySelector("[data-accion='expandir']")
        ?.setAttribute("aria-expanded", "true");

    const lineas = compra.detalles.map(d => {
        const p = obtenerProducto(d.productoId);

        return `
            <tr>
                <td>${p ? escaparHTML(p.sku) : "—"}</td>

                <td>
                    ${p ? escaparHTML(p.descripcion) : "Producto no disponible"}
                </td>

                <td>${escaparHTML(d.ubicacion)}</td>

                <td>${Number(d.cantidad).toLocaleString("es-PE")}</td>

                <td>${moneda(d.costoUnitario)}</td>

                <td>${moneda(d.cantidad * d.costoUnitario)}</td>
            </tr>
        `;
    }).join("");

    const detalle = document.createElement("tr");

    detalle.className = "fila-detalle-compra";

    detalle.innerHTML = `
        <td colspan="10">

            <div class="detalle-compra">

                <h4>
                    Detalle de la compra ${String(compra.id).padStart(4, "0")}
                </h4>

                <table class="tabla-productos-compra">

                    <thead>
                        <tr>
                            <th>SKU</th>
                            <th>Producto</th>
                            <th>Ubicación de ingreso</th>
                            <th>Cantidad</th>
                            <th>Costo unitario</th>
                            <th>Importe</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${lineas}
                    </tbody>

                    <tfoot>
                        <tr>
                            <th colspan="5">Total de compra</th>
                            <th>${moneda(calcularTotal(compra))}</th>
                        </tr>
                    </tfoot>

                </table>

                ${compra.observaciones ? `
                    <p class="observacion-compra">
                        <strong>Observaciones:</strong>
                        ${escaparHTML(compra.observaciones)}
                    </p>
                ` : ""}

            </div>

        </td>
    `;

    fila.after(detalle);
}

// ============================================
// AGREGAR PRODUCTOS AL DETALLE
// ============================================

function crearFilaDetalle(detalle = {
    productoId: "",
    ubicacion: "",
    cantidad: 1,
    costoUnitario: ""
}) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>
            <select class="select-producto" required>
                <option value="">Selecciona producto</option>

                ${productos.map(p => `
                    <option
                        value="${p.id}"
                        ${Number(detalle.productoId) === p.id ? "selected" : ""}>

                        ${escaparHTML(p.sku)} - ${escaparHTML(p.descripcion)}

                    </option>
                `).join("")}

            </select>
        </td>

        <td>
            <select class="select-ubicacion" required>
                <option value="">Selecciona ubicación</option>
            </select>
        </td>

        <td>
            <input
                class="cantidad-detalle"
                type="number"
                min="0.001"
                step="0.001"
                value="${detalle.cantidad ?? 1}"
                required>
        </td>

        <td>
            <input
                class="costo-detalle"
                type="number"
                min="0"
                step="0.01"
                value="${detalle.costoUnitario ?? ""}"
                required>
        </td>

        <td class="importe-detalle">
            ${moneda((Number(detalle.cantidad) || 0) * (Number(detalle.costoUnitario) || 0))}
        </td>

        <td>
            <button
                type="button"
                class="btn-quitar-detalle"
                title="Quitar producto">

                <i class="fa-solid fa-trash"></i>

            </button>
        </td>
    `;

    const selectProducto = tr.querySelector(".select-producto");

    if (detalle.productoId) {
        actualizarUbicaciones(tr, detalle.ubicacion);
    }

    selectProducto.addEventListener("change", () => {
        const p = obtenerProducto(selectProducto.value);

        tr.querySelector(".costo-detalle").value =
            p ? p.costo.toFixed(2) : "";

        actualizarUbicaciones(tr);

        actualizarImporteFila(tr);
    });

    tr.querySelectorAll(".cantidad-detalle, .costo-detalle")
        .forEach(input => {
            input.addEventListener("input", () =>
                actualizarImporteFila(tr)
            );
        });

    tr.querySelector(".btn-quitar-detalle")
        .addEventListener("click", () => {

            if ($("tabla-detalles").children.length === 1) {
                alert("La compra debe tener al menos un producto.");
                return;
            }

            tr.remove();

            actualizarTotalFormulario();
        });

    $("tabla-detalles").appendChild(tr);

    actualizarImporteFila(tr);
}

// ============================================
// UBICACIONES SEGÚN PRODUCTO
// ============================================

function actualizarUbicaciones(fila, seleccionada = "") {
    const producto = obtenerProducto(
        fila.querySelector(".select-producto").value
    );

    const select = fila.querySelector(".select-ubicacion");

    select.innerHTML =
        '<option value="">Selecciona ubicación</option>' +
        (
            producto
                ? producto.ubicaciones.map(u => `
                    <option
                        value="${escaparHTML(u)}"
                        ${u === seleccionada ? "selected" : ""}>

                        ${escaparHTML(u)}

                    </option>
                `).join("")
                : ""
        );
}

// ============================================
// CÁLCULOS DEL FORMULARIO
// ============================================

function actualizarImporteFila(fila) {
    const cantidad = Number(
        fila.querySelector(".cantidad-detalle").value
    ) || 0;

    const costo = Number(
        fila.querySelector(".costo-detalle").value
    ) || 0;

    fila.querySelector(".importe-detalle").textContent =
        moneda(cantidad * costo);

    actualizarTotalFormulario();
}

function actualizarTotalFormulario() {
    let total = 0;

    $("tabla-detalles").querySelectorAll("tr").forEach(fila => {
        const cantidad = Number(
            fila.querySelector(".cantidad-detalle").value
        ) || 0;

        const costo = Number(
            fila.querySelector(".costo-detalle").value
        ) || 0;

        total += cantidad * costo;
    });

    $("total-formulario").textContent = moneda(total);
}

// ============================================
// ABRIR Y CERRAR MODAL
// ============================================

function abrirModal(compra = null) {
    $("form-compra").reset();

    $("tabla-detalles").innerHTML = "";

    $("titulo-modal").textContent =
        compra ? "Editar compra" : "Nueva compra";

    $("compra-id").value = compra ? compra.id : "";

    $("compra-fecha").value =
        compra ? compra.fecha : fechaActual();

    if (compra) {
        $("compra-proveedor").value = compra.proveedor;
        $("compra-empleado").value = compra.empleado;
        $("compra-condicion").value = compra.condicion;
        $("compra-metodo").value = compra.metodo;
        $("compra-tipo-comprobante").value = compra.tipoComprobante;
        $("compra-numero-comprobante").value = compra.numeroComprobante;
        $("compra-observaciones").value = compra.observaciones || "";

        compra.detalles.forEach(d => crearFilaDetalle(d));

    } else {
        crearFilaDetalle();
    }

    $("modal-compra").hidden = false;

    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    $("modal-compra").hidden = true;

    document.body.style.overflow = "";
}

// ============================================
// GUARDAR COMPRA
// ============================================

function guardarCompra(evento) {
    evento.preventDefault();

    const filas = [
        ...$("tabla-detalles").querySelectorAll("tr")
    ];

    if (!filas.length) {
        alert("Agrega al menos un producto a la compra.");
        return;
    }

    const detalles = [];

    for (const fila of filas) {
        const productoId = Number(
            fila.querySelector(".select-producto").value
        );

        const ubicacion =
            fila.querySelector(".select-ubicacion").value;

        const cantidad = Number(
            fila.querySelector(".cantidad-detalle").value
        );

        const costoUnitario = Number(
            fila.querySelector(".costo-detalle").value
        );

        if (
            !productoId ||
            !ubicacion ||
            !(cantidad > 0) ||
            costoUnitario < 0 ||
            fila.querySelector(".costo-detalle").value === ""
        ) {
            alert("Revisa los productos, ubicaciones, cantidades y costos ingresados.");
            return;
        }

        detalles.push({
            productoId,
            ubicacion,
            cantidad,
            costoUnitario
        });
    }

    const id = $("compra-id").value
        ? Number($("compra-id").value)
        : null;

    const anterior = id
        ? compras.find(c => c.id === id)
        : null;

    const compra = {
        id: id || siguienteId++,

        proveedor: $("compra-proveedor").value,

        empleado: $("compra-empleado").value,

        condicion: $("compra-condicion").value,

        metodo: $("compra-metodo").value,

        fecha: $("compra-fecha").value,

        tipoComprobante: $("compra-tipo-comprobante").value,

        numeroComprobante: $("compra-numero-comprobante").value.trim(),

        observaciones: $("compra-observaciones").value.trim(),

        estado: anterior?.estado || "Registrada",

        detalles
    };

    if (anterior) {
        compras = compras.map(c =>
            c.id === id ? compra : c
        );

    } else {
        compras.push(compra);
    }

    cerrarModal();

    actualizarResumen();

    renderizarTabla();
}

// ============================================
// ANULAR COMPRA
// ============================================

function anularCompra(id) {
    const compra = compras.find(c => c.id === Number(id));

    if (!compra || compra.estado === "Anulada") return;

    if (!confirm(`¿Deseas anular la compra ${compra.numeroComprobante}?`)) {
        return;
    }

    compra.estado = "Anulada";

    actualizarResumen();

    renderizarTabla();
}

// ============================================
// LIMPIAR FILTROS
// ============================================

function limpiarFiltros() {
    [
        "buscar-compra",
        "filtro-proveedor",
        "filtro-condicion",
        "filtro-estado",
        "filtro-desde",
        "filtro-hasta"
    ].forEach(id => {
        $(id).value = "";
    });

    renderizarTabla();
}

// ============================================
// EVENTOS DE LA PANTALLA
// ============================================

inicializarCombos();

actualizarResumen();

renderizarTabla();

$("btn-nueva-compra").addEventListener("click", () =>
    abrirModal()
);

$("btn-cerrar-modal").addEventListener("click", cerrarModal);

$("btn-cancelar").addEventListener("click", cerrarModal);

$("btn-agregar-detalle").addEventListener("click", () =>
    crearFilaDetalle()
);

$("form-compra").addEventListener("submit", guardarCompra);

$("btn-limpiar-filtros").addEventListener("click", limpiarFiltros);

[
    "buscar-compra",
    "filtro-proveedor",
    "filtro-condicion",
    "filtro-estado",
    "filtro-desde",
    "filtro-hasta"
].forEach(id => {
    $(id).addEventListener(
        id === "buscar-compra" ? "input" : "change",
        renderizarTabla
    );
});

$("tabla-compras").addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");

    if (boton) {
        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        if (accion === "expandir" || accion === "ver") {
            renderizarDetalleCompra(id);
        }

        if (accion === "anular") {
            anularCompra(id);
        }

        return;
    }

    const fila = evento.target.closest("tr.fila-compra");

    if (fila) {
        renderizarDetalleCompra(Number(fila.dataset.id));
    }
});

$("tabla-compras").addEventListener("keydown", evento => {
    if (
        (evento.key === "Enter" || evento.key === " ") &&
        evento.target.matches("tr.fila-compra")
    ) {
        evento.preventDefault();

        renderizarDetalleCompra(Number(evento.target.dataset.id));
    }
});

$("modal-compra").addEventListener("click", evento => {
    if (evento.target === $("modal-compra")) {
        cerrarModal();
    }
});

document.addEventListener("keydown", evento => {
    if (
        evento.key === "Escape" &&
        !$("modal-compra").hidden
    ) {
        cerrarModal();
    }
});