
// ============================================
// MOVIMIENTOS DEMOSTRATIVOS
// No existe conexión con una base de datos.
// Módulo exclusivamente de consulta.
// ============================================

// ============================================
// MOVIMIENTOS DEMOSTRATIVOS
// No existe conexión con una base de datos.
// Módulo exclusivamente de consulta.
// ============================================

const movimientos = [
    // ========================================
    // COMPRA N.º 1
    // Repuestos del Norte S.A.C.
    // Miguel Sánchez - 08/10/2026
    // Factura F001-000125
    // ========================================

    {
        id: 1,
        id_producto: 1,
        sku: "FIL-001",
        producto: "Filtro de aceite",
        id_ubicacion: 1,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-01",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-08T09:15:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 20,
        id_compra: 1,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Reposición de filtros y bujías. Factura F001-000125."
    },
    {
        id: 2,
        id_producto: 3,
        sku: "BUJ-003",
        producto: "Bujía de encendido",
        id_ubicacion: 4,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-02",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-08T09:15:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 30,
        id_compra: 1,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Reposición de filtros y bujías. Factura F001-000125."
    },
    {
        id: 3,
        id_producto: 4,
        sku: "FIL-004",
        producto: "Filtro de aire del motor",
        id_ubicacion: 1,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-01",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-08T09:15:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 12,
        id_compra: 1,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Reposición de filtros y bujías. Factura F001-000125."
    },

    // ========================================
    // COMPRA N.º 2
    // Importaciones Automotrices S.A.C.
    // Rosa Delgado - 12/10/2026
    // Factura F002-000087
    // ========================================

    {
        id: 4,
        id_producto: 2,
        sku: "PAS-002",
        producto: "Pastillas de freno delanteras",
        id_ubicacion: 3,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-01",
        id_empleado: 1,
        empleado: "Rosa Delgado",
        fecha: "2026-10-12T10:30:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 8,
        id_compra: 2,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Compra de componentes de freno. Factura F002-000087."
    },
    {
        id: 5,
        id_producto: 14,
        sku: "PAS-014",
        producto: "Disco de freno delantero",
        id_ubicacion: 10,
        almacen: "Almacén principal",
        piso: 2,
        codigo: "C-02",
        id_empleado: 1,
        empleado: "Rosa Delgado",
        fecha: "2026-10-12T10:30:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 5,
        id_compra: 2,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Compra de componentes de freno. Factura F002-000087."
    },

    // ========================================
    // COMPRA N.º 3
    // Lubricantes del Pacífico S.A.C.
    // Miguel Sánchez - 16/10/2026
    // Boleta B001-000342
    // ========================================

    {
        id: 6,
        id_producto: 6,
        sku: "LUB-006",
        producto: "Aceite de motor 1 litro",
        id_ubicacion: 6,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-02",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-16T11:20:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 24,
        id_compra: 3,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Aceites y refrigerantes. Boleta B001-000342."
    },
    {
        id: 7,
        id_producto: 9,
        sku: "LUB-009",
        producto: "Aceite de motor 5W-30 4 litros",
        id_ubicacion: 6,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-02",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-16T11:20:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 6,
        id_compra: 3,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Aceites y refrigerantes. Boleta B001-000342."
    },
    {
        id: 8,
        id_producto: 16,
        sku: "REF-016",
        producto: "Refrigerante para radiador 1 litro",
        id_ubicacion: 11,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-03",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-10-16T11:20:00",
        tipo: "Entrada",
        motivo: "Compra",
        cantidad: 18,
        id_compra: 3,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Aceites y refrigerantes. Boleta B001-000342."
    },

    // ========================================
    // VENTA N.º 1
    // Consumidor final
    // Diego Ordinola - 31/10/2026
    // Boleta B001-00000001
    // ========================================

    {
        id: 9,
        id_producto: 1,
        sku: "FIL-001",
        producto: "Filtro de aceite",
        id_ubicacion: 1,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-01",
        id_empleado: 4,
        empleado: "Diego Ordinola",
        fecha: "2026-10-31T10:15:00",
        tipo: "Salida",
        motivo: "Venta",
        cantidad: 2,
        id_compra: null,
        id_venta: 1,
        referencia_traslado: null,
        observacion: "Venta a consumidor final. Boleta B001-00000001."
    },
    {
        id: 10,
        id_producto: 6,
        sku: "LUB-006",
        producto: "Aceite de motor 1 litro",
        id_ubicacion: 9,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-04",
        id_empleado: 4,
        empleado: "Diego Ordinola",
        fecha: "2026-10-31T10:15:00",
        tipo: "Salida",
        motivo: "Venta",
        cantidad: 1,
        id_compra: null,
        id_venta: 1,
        referencia_traslado: null,
        observacion: "Venta a consumidor final. Boleta B001-00000001."
    },

    // ========================================
    // VENTA N.º 2
    // Juan Carlos López
    // Carla Bayona - 01/11/2026
    // Boleta B001-00000002
    // ========================================

    {
        id: 11,
        id_producto: 3,
        sku: "BUJ-003",
        producto: "Bujía de encendido",
        id_ubicacion: 13,
        almacen: "Almacén principal",
        piso: 2,
        codigo: "B-01",
        id_empleado: 3,
        empleado: "Carla Bayona",
        fecha: "2026-11-01T14:20:00",
        tipo: "Salida",
        motivo: "Venta",
        cantidad: 4,
        id_compra: null,
        id_venta: 2,
        referencia_traslado: null,
        observacion: "Venta a Juan Carlos López. Boleta B001-00000002."
    },

    // ========================================
    // VENTA N.º 3
    // Taller Automotriz Piura
    // Miguel Sánchez - 02/11/2026
    // Factura F001-00000001
    // ========================================

    {
        id: 12,
        id_producto: 5,
        sku: "BAT-005",
        producto: "Batería automotriz 12V",
        id_ubicacion: 8,
        almacen: "Almacén principal",
        piso: 2,
        codigo: "B-02",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-11-02T09:40:00",
        tipo: "Salida",
        motivo: "Venta",
        cantidad: 1,
        id_compra: null,
        id_venta: 3,
        referencia_traslado: null,
        observacion: "Venta a Taller Automotriz Piura. Factura F001-00000001."
    },
    {
        id: 13,
        id_producto: 6,
        sku: "LUB-006",
        producto: "Aceite de motor 1 litro",
        id_ubicacion: 9,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-04",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-11-02T09:40:00",
        tipo: "Salida",
        motivo: "Venta",
        cantidad: 2,
        id_compra: null,
        id_venta: 3,
        referencia_traslado: null,
        observacion: "Venta a Taller Automotriz Piura. Factura F001-00000001."
    },

        // ========================================
    // AJUSTES DE STOCK DEMOSTRATIVOS
    // ========================================

    {
        id: 14,
        id_producto: 2,
        sku: "PAS-002",
        producto: "Pastillas de freno delanteras",
        id_ubicacion: 3,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-01",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-11-03T09:15:00",
        tipo: "Entrada",
        motivo: "Ajuste de stock",
        cantidad: 5,
        id_compra: null,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Ajuste por diferencia detectada durante el inventario físico."
    },
    {
        id: 15,
        id_producto: 6,
        sku: "LUB-006",
        producto: "Aceite de motor 1 litro",
        id_ubicacion: 9,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-04",
        id_empleado: 3,
        empleado: "Carla Bayona",
        fecha: "2026-11-03T10:30:00",
        tipo: "Salida",
        motivo: "Ajuste de stock",
        cantidad: 2,
        id_compra: null,
        id_venta: null,
        referencia_traslado: null,
        observacion: "Ajuste por unidades dañadas detectadas durante la revisión."
    },

    // ========================================
    // TRASLADO ENTRE UBICACIONES
    // ========================================

    {
        id: 16,
        id_producto: 1,
        sku: "FIL-001",
        producto: "Filtro de aceite",
        id_ubicacion: 1,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "A-01",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-11-04T11:00:00",
        tipo: "Salida",
        motivo: "Traslado de ubicación",
        cantidad: 5,
        id_compra: null,
        id_venta: null,
        referencia_traslado: "TR-0001",
        observacion: "Salida de 5 unidades hacia la ubicación B-01."
    },
    {
        id: 17,
        id_producto: 1,
        sku: "FIL-001",
        producto: "Filtro de aceite",
        id_ubicacion: 3,
        almacen: "Almacén principal",
        piso: 1,
        codigo: "B-01",
        id_empleado: 2,
        empleado: "Miguel Sánchez",
        fecha: "2026-11-04T11:00:00",
        tipo: "Entrada",
        motivo: "Traslado de ubicación",
        cantidad: 5,
        id_compra: null,
        id_venta: null,
        referencia_traslado: "TR-0001",
        observacion: "Entrada de 5 unidades provenientes de la ubicación A-01."
    }
];

// ============================================
// REGISTRO AUTOMÁTICO DE MOVIMIENTOS
// ============================================

// Siguiente ID disponible.
let siguienteMovimientoId = movimientos.reduce((max, movimiento) => {
    const id = Number(movimiento.id);
    return Number.isFinite(id) ? Math.max(max, id) : max;
}, 0) + 1;

// Siguiente referencia de traslado.
let siguienteTrasladoId = 1;

// Empleado actual de la sesión.
function obtenerEmpleadoMovimiento() {
    return window.empleadoActual || {
        id_empleado: 2,
        nombre: "Miguel Sánchez"
    };
}

// ============================================
// GENERAR REFERENCIA DE TRASLADO
// ============================================

function generarReferenciaTraslado() {
    let referencia;

    do {
        referencia = `TR-${String(siguienteTrasladoId).padStart(4, "0")}`;
        siguienteTrasladoId++;
    } while (
        movimientos.some(m => m.referencia_traslado === referencia)
    );

    return referencia;
}

// ============================================
// REGISTRAR UN MOVIMIENTO
// ============================================

function registrarMovimientoKardex(datos) {

    const cantidad = Number(datos.cantidad);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new Error("La cantidad del movimiento debe ser mayor que cero.");
    }

    if (!["Entrada", "Salida"].includes(datos.tipo)) {
        throw new Error("El tipo de movimiento debe ser Entrada o Salida.");
    }

    const empleado = obtenerEmpleadoMovimiento();

    const movimiento = {
        id: siguienteMovimientoId++,

        id_producto: datos.id_producto,
        sku: datos.sku,
        producto: datos.producto,

        id_ubicacion: datos.id_ubicacion,
        almacen: datos.almacen,
        piso: datos.piso,
        codigo: datos.codigo,

        id_empleado: datos.id_empleado ?? empleado.id_empleado,
        empleado: datos.empleado ?? empleado.nombre,

        fecha: datos.fecha || new Date().toISOString().slice(0, 19),

        tipo: datos.tipo,
        motivo: datos.motivo,
        cantidad,

        id_compra: datos.id_compra ?? null,
        id_venta: datos.id_venta ?? null,

        referencia_traslado: datos.referencia_traslado ?? null,

        observacion: datos.observacion || "Sin observaciones."
    };

    movimientos.push(movimiento);

    actualizarFiltros();
    renderizarMovimientos();

    return movimiento;
}

// ============================================
// REGISTRAR TRASLADO ENTRE UBICACIONES
// Genera automáticamente una salida y una entrada.
// NO modifica el stock: eso corresponde al módulo
// que realiza la operación.
// ============================================

function registrarTrasladoKardex(datos) {

    const cantidad = Number(datos.cantidad);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new Error("La cantidad del traslado debe ser mayor que cero.");
    }

    if (!datos.origen || !datos.destino) {
        throw new Error("Debe indicar la ubicación de origen y destino.");
    }

    if (
        Number(datos.origen.id_ubicacion) ===
        Number(datos.destino.id_ubicacion)
    ) {
        throw new Error("El origen y destino deben ser diferentes.");
    }

    const referencia = generarReferenciaTraslado();

    const datosComunes = {
        id_producto: datos.id_producto,
        sku: datos.sku,
        producto: datos.producto,
        cantidad,
        motivo: "Traslado de ubicación",
        referencia_traslado: referencia,
        observacion: datos.observacion || `Traslado ${referencia}.`,
        id_empleado: datos.id_empleado,
        empleado: datos.empleado
    };

    // Salida de la ubicación de origen.
    registrarMovimientoKardex({
        ...datosComunes,
        id_ubicacion: datos.origen.id_ubicacion,
        almacen: datos.origen.almacen,
        piso: datos.origen.piso,
        codigo: datos.origen.codigo,
        tipo: "Salida",
        observacion: `Salida por traslado hacia ${datos.destino.almacen} - Piso ${datos.destino.piso} - ${datos.destino.codigo}.`
    });

    // Entrada a la ubicación de destino.
    registrarMovimientoKardex({
        ...datosComunes,
        id_ubicacion: datos.destino.id_ubicacion,
        almacen: datos.destino.almacen,
        piso: datos.destino.piso,
        codigo: datos.destino.codigo,
        tipo: "Entrada",
        observacion: `Entrada por traslado desde ${datos.origen.almacen} - Piso ${datos.origen.piso} - ${datos.origen.codigo}.`
    });

    return referencia;
}

// ============================================
// EXPONER FUNCIONES A LOS DEMÁS MÓDULOS
// ============================================

window.Kardex = {
    registrarMovimiento: registrarMovimientoKardex,
    registrarTraslado: registrarTrasladoKardex,
    obtenerMovimientos: () => [...movimientos]
};

// ============================================
// ELEMENTOS DEL DOM
// ============================================

const tablaMovimientos = document.getElementById("tabla-movimientos");
const textoResultados = document.getElementById("texto-resultados");

const buscarMovimiento = document.getElementById("buscar-movimiento");
const filtroTipo = document.getElementById("filtro-tipo");
const filtroMotivo = document.getElementById("filtro-motivo");
const filtroAlmacen = document.getElementById("filtro-almacen");
const filtroPiso = document.getElementById("filtro-piso");
const filtroUbicacion = document.getElementById("filtro-ubicacion");
const filtroDesde = document.getElementById("filtro-desde");
const filtroHasta = document.getElementById("filtro-hasta");

const movimientosExpandidos = new Set();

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

function formatearCantidad(cantidad) {
    return Number(cantidad || 0).toLocaleString("es-PE", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    });
}

function formatearFecha(fecha) {
    const fechaMovimiento = new Date(fecha);

    return fechaMovimiento.toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}

function formatearHora(fecha) {
    const fechaMovimiento = new Date(fecha);

    return fechaMovimiento.toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function obtenerUbicacionCompleta(movimiento) {
    return `${movimiento.almacen} - Piso ${movimiento.piso} - ${movimiento.codigo}`;
}

function formatearReferencia(movimiento) {
    if (movimiento.id_compra !== null) {
        return `Compra N.º ${movimiento.id_compra}`;
    }

    if (movimiento.id_venta !== null) {
        return `Venta N.º ${movimiento.id_venta}`;
    }

    if (movimiento.referencia_traslado) {
        return movimiento.referencia_traslado;
    }

    return "Sin referencia";
}

// ============================================
// GENERAR OPCIONES DE LOS SELECT
// ============================================

function agregarOpciones(select, valores, textoInicial) {
    if (!select) return;

    const valorAnterior = select.value;

    select.innerHTML = "";
    select.add(new Option(textoInicial, ""));

    const valoresUnicos = [...new Set(
        valores
            .filter(valor => valor !== null && valor !== undefined)
            .map(valor => String(valor).trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, "es"));

    valoresUnicos.forEach(valor => {
        select.add(new Option(valor, valor));
    });

    if ([...select.options].some(
        opcion => opcion.value === valorAnterior
    )) {
        select.value = valorAnterior;
    }
}

function actualizarFiltros() {
    agregarOpciones(
        filtroAlmacen,
        movimientos.map(movimiento => movimiento.almacen),
        "Todos los almacenes"
    );

    agregarOpciones(
        filtroPiso,
        movimientos.map(movimiento => movimiento.piso),
        "Todos los pisos"
    );

    agregarOpciones(
        filtroUbicacion,
        movimientos.map(movimiento => movimiento.codigo),
        "Todas las ubicaciones"
    );
}

// ============================================
// FILTRAR MOVIMIENTOS
// ============================================

function obtenerMovimientosFiltrados() {
    const texto = (buscarMovimiento?.value || "").trim().toLowerCase();

    return movimientos.filter(movimiento => {
        const textoMovimiento = [
            movimiento.id,
            movimiento.sku,
            movimiento.producto,
            movimiento.empleado,
            movimiento.almacen,
            movimiento.codigo,
            movimiento.motivo,
            movimiento.referencia_traslado
        ].join(" ").toLowerCase();

        const coincideTexto =
            !texto || textoMovimiento.includes(texto);

        const coincideTipo =
            !filtroTipo?.value ||
            movimiento.tipo === filtroTipo.value;

        const coincideMotivo =
            !filtroMotivo?.value ||
            movimiento.motivo === filtroMotivo.value;

        const coincideAlmacen =
            !filtroAlmacen?.value ||
            movimiento.almacen === filtroAlmacen.value;

        const coincidePiso =
            !filtroPiso?.value ||
            String(movimiento.piso) === String(filtroPiso.value);

        const coincideUbicacion =
            !filtroUbicacion?.value ||
            movimiento.codigo === filtroUbicacion.value;

        const fechaMovimiento = movimiento.fecha.substring(0, 10);

        const coincideDesde =
            !filtroDesde?.value ||
            fechaMovimiento >= filtroDesde.value;

        const coincideHasta =
            !filtroHasta?.value ||
            fechaMovimiento <= filtroHasta.value;

        return coincideTexto &&
            coincideTipo &&
            coincideMotivo &&
            coincideAlmacen &&
            coincidePiso &&
            coincideUbicacion &&
            coincideDesde &&
            coincideHasta;
    });
}

// ============================================
// RESUMEN DE MOVIMIENTOS
// ============================================

function actualizarResumen() {
    const totalMovimientos =
        document.getElementById("total-movimientos");

    const totalEntradas =
        document.getElementById("total-entradas");

    const totalSalidas =
        document.getElementById("total-salidas");

    if (totalMovimientos) {
        totalMovimientos.textContent = movimientos.length;
    }

    if (totalEntradas) {
        totalEntradas.textContent = movimientos.filter(
            movimiento => movimiento.tipo === "Entrada"
        ).length;
    }

    if (totalSalidas) {
        totalSalidas.textContent = movimientos.filter(
            movimiento => movimiento.tipo === "Salida"
        ).length;
    }
}

// ============================================
// DIBUJAR TABLA DE MOVIMIENTOS
// ============================================

function renderizarMovimientos() {
    if (!tablaMovimientos) return;

    const filtrados = obtenerMovimientosFiltrados();

    // Ordenar por fecha y hora descendente.
    // Ordenar por ID descendente.
    filtrados.sort((a, b) => b.id - a.id);

    actualizarResumen();

    if (textoResultados) {
        textoResultados.textContent =
            `Mostrando ${filtrados.length} de ${movimientos.length} movimientos`;
    }

    if (filtrados.length === 0) {
        tablaMovimientos.innerHTML = `
            <tr>
                <td colspan="9" class="tabla-vacia">
                    No se encontraron movimientos con los filtros seleccionados.
                </td>
            </tr>
        `;

        return;
    }

    tablaMovimientos.innerHTML = filtrados.map(movimiento => {
        const expandido = movimientosExpandidos.has(movimiento.id);

        const esEntrada = movimiento.tipo === "Entrada";

        const claseTipo = esEntrada ? "entrada" : "salida";

        const claseFila = esEntrada
            ? "tipo-entrada"
            : "tipo-salida";

        // Identificar visualmente el motivo.
        let claseMotivo = "";

        switch (movimiento.motivo) {
            case "Compra":
                claseMotivo = "motivo-compra";
                break;

            case "Venta":
                claseMotivo = "motivo-venta";
                break;

            case "Ajuste de stock":
                claseMotivo = esEntrada
                    ? "motivo-ajuste-entrada"
                    : "motivo-ajuste-salida";
                break;

            case "Traslado de ubicación":
                claseMotivo = "motivo-traslado";
                break;

            default:
                claseMotivo = "motivo-otro";
        }

        const signo = esEntrada ? "+" : "-";

        return `
            <tr class="fila-movimiento ${claseFila}"
                data-id="${movimiento.id}"
                tabindex="0">

                <td>
                    <button type="button"
                            class="btn-expandir"
                            data-accion="expandir"
                            data-id="${movimiento.id}"
                            aria-expanded="${expandido}"
                            title="Ver detalle">

                        <i class="fa-solid ${
                            expandido
                                ? "fa-chevron-down"
                                : "fa-chevron-right"
                        }"></i>

                    </button>
                </td>

                <td>
                    <span class="id-movimiento">
                        #${movimiento.id}
                    </span>
                </td>

                <td>
                    <div class="fecha-movimiento">
                        <strong>${formatearFecha(movimiento.fecha)}</strong>
                        <span>${formatearHora(movimiento.fecha)}</span>
                    </div>
                </td>

                <td>
                    <span class="producto-movimiento">
                        ${escaparHTML(movimiento.producto)}
                    </span>

                    <span class="sku-movimiento">
                        ${escaparHTML(movimiento.sku)}
                    </span>
                </td>

                <td>
                    <div class="ubicacion-movimiento">
                        ${escaparHTML(movimiento.almacen)}

                        <span>
                            Piso ${escaparHTML(movimiento.piso)}
                            · ${escaparHTML(movimiento.codigo)}
                        </span>
                    </div>
                </td>

                <td>
                    <span class="empleado-movimiento">
                        ${escaparHTML(movimiento.empleado)}
                    </span>
                </td>

                <td>
                    <span class="badge-tipo ${claseTipo}">
                        ${escaparHTML(movimiento.tipo)}
                    </span>
                </td>

                <td>
                    <span class="motivo-movimiento ${claseMotivo}">
                        ${escaparHTML(movimiento.motivo)}
                    </span>
                </td>

                <td>
                    <span class="cantidad-movimiento ${claseTipo}">
                        ${signo}${formatearCantidad(movimiento.cantidad)}
                    </span>
                </td>

            </tr>

            ${expandido ? renderizarDetalleMovimiento(movimiento) : ""}
        `;
    }).join("");
}

// ============================================
// DETALLE DEL MOVIMIENTO
// ============================================

function renderizarDetalleMovimiento(movimiento) {
    const referencia = formatearReferencia(movimiento);

    const observacion = movimiento.observacion || "Sin observaciones.";

    return `
        <tr class="fila-detalle">
            <td colspan="9">

                <div class="detalle-movimiento">

                    <h4>
                        Detalle del movimiento #${movimiento.id}
                    </h4>

                    <div class="datos-detalle-movimiento">

                        <div class="dato-movimiento">
                            <span>ID del producto</span>
                            <strong>${movimiento.id_producto}</strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>ID de la ubicación</span>
                            <strong>${movimiento.id_ubicacion}</strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>ID del empleado</span>
                            <strong>${movimiento.id_empleado}</strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>Referencia de operación</span>
                            <strong>${escaparHTML(referencia)}</strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>ID de compra</span>
                            <strong>
                                ${movimiento.id_compra ?? "No aplica"}
                            </strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>ID de venta</span>
                            <strong>
                                ${movimiento.id_venta ?? "No aplica"}
                            </strong>
                        </div>

                        <div class="dato-movimiento">
                            <span>Referencia de traslado</span>
                            <strong>
                                ${escaparHTML(
                                    movimiento.referencia_traslado || "No aplica"
                                )}
                            </strong>
                        </div>

                        <div class="dato-movimiento observacion-movimiento">
                            <span>Observación</span>
                            <strong>${escaparHTML(observacion)}</strong>
                        </div>

                    </div>

                </div>

            </td>
        </tr>
    `;
}

// ============================================
// EXPANDIR Y CONTRAER DETALLE
// ============================================

function alternarDetalle(id) {
    if (movimientosExpandidos.has(id)) {
        movimientosExpandidos.delete(id);
    } else {
        movimientosExpandidos.add(id);
    }

    renderizarMovimientos();
}

// ============================================
// EVENTOS DE LA TABLA
// ============================================

if (tablaMovimientos) {
    tablaMovimientos.addEventListener("click", evento => {
        const boton = evento.target.closest("button[data-accion]");

        if (boton) {
            const id = Number(boton.dataset.id);

            if (boton.dataset.accion === "expandir") {
                alternarDetalle(id);
            }

            return;
        }

        const fila = evento.target.closest("tr.fila-movimiento");

        if (fila) {
            alternarDetalle(Number(fila.dataset.id));
        }
    });

    tablaMovimientos.addEventListener("keydown", evento => {
        const fila = evento.target.closest("tr.fila-movimiento");

        if (!fila || evento.target.closest("button")) {
            return;
        }

        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            alternarDetalle(Number(fila.dataset.id));
        }
    });
}

// ============================================
// FILTROS EN TIEMPO REAL
// ============================================

[
    buscarMovimiento,
    filtroTipo,
    filtroMotivo,
    filtroAlmacen,
    filtroPiso,
    filtroUbicacion,
    filtroDesde,
    filtroHasta
].filter(Boolean).forEach(control => {
    control.addEventListener("input", renderizarMovimientos);
    control.addEventListener("change", renderizarMovimientos);
});

// ============================================
// LIMPIAR FILTROS
// ============================================

const botonLimpiarFiltros =
    document.getElementById("btn-limpiar-filtros");

if (botonLimpiarFiltros) {
    botonLimpiarFiltros.addEventListener("click", () => {
        [
            buscarMovimiento,
            filtroTipo,
            filtroMotivo,
            filtroAlmacen,
            filtroPiso,
            filtroUbicacion,
            filtroDesde,
            filtroHasta
        ].filter(Boolean).forEach(control => {
            control.value = "";
        });

        renderizarMovimientos();
    });
}

// ============================================
// INICIALIZACIÓN
// ============================================

actualizarFiltros();
renderizarMovimientos();
