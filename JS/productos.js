
/* ============================================
   PRODUCTOS AUTOPARTES
   Interacciones de la página de productos
   Datos demostrativos: sin conexión a MySQL
   ============================================ */

// ============================================
// PRODUCTOS DEMOSTRATIVOS
// No existe conexión con una base de datos.
// ============================================

let productos = [
    {
        id: 1,
        sku: "FIL-001",
        descripcion: "Filtro de aceite",
        marca: "Bosch",
        categoria: "Filtros",
        proveedor: "Repuestos del Norte S.A.C.",
        unidad: "Unidad",
        oem: "OF-123",
        costo: 22.00,
        precio: 35.00,
        minimo: 10,
        notas_compatibilidad: "Vehículos Toyota y Hyundai, según modelo.",
        fecha_registro: "2026-10-01",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-01", cantidad: 12 },
            { almacen: "Exhibición", piso: 1, codigo: "E-01", cantidad: 4 }
        ]
    },
    {
        id: 2,
        sku: "PAS-002",
        descripcion: "Pastillas de freno delanteras",
        marca: "Brembo",
        categoria: "Frenos",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Juego",
        oem: "BR-456",
        costo: 85.00,
        precio: 125.00,
        minimo: 8,
        notas_compatibilidad: "Verificar medidas y modelo del vehículo.",
        fecha_registro: "2026-10-02",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-02", cantidad: 5 },
            { almacen: "Exhibición", piso: 1, codigo: "E-02", cantidad: 2 }
        ]
    },
    {
        id: 3,
        sku: "BUJ-003",
        descripcion: "Bujía de encendido",
        marca: "NGK",
        categoria: "Encendido y eléctrico",
        proveedor: "Repuestos del Norte S.A.C.",
        unidad: "Unidad",
        oem: "NG-789",
        costo: 16.00,
        precio: 28.50,
        minimo: 10,
        notas_compatibilidad: "Confirmar referencia de bujía según motor.",
        fecha_registro: "2026-10-03",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-01", cantidad: 15 }
        ]
    },
    {
        id: 4,
        sku: "FIL-004",
        descripcion: "Filtro de aire del motor",
        marca: "Mann-Filter",
        categoria: "Filtros",
        proveedor: "Distribuidora Filtros Perú S.A.C.",
        unidad: "Unidad",
        oem: "MA-222",
        costo: 31.00,
        precio: 48.00,
        minimo: 5,
        notas_compatibilidad: "Comprobar dimensiones y referencia OEM.",
        fecha_registro: "2026-10-04",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-03", cantidad: 15 },
            { almacen: "Exhibición", piso: 1, codigo: "E-03", cantidad: 3 }
        ]
    },
    {
        id: 5,
        sku: "BAT-005",
        descripcion: "Batería automotriz 12V",
        marca: "Bosch",
        categoria: "Baterías",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "BT-555",
        costo: 245.00,
        precio: 320.00,
        minimo: 4,
        notas_compatibilidad: "Verificar voltaje, capacidad y dimensiones.",
        fecha_registro: "2026-10-05",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-02", cantidad: 5 }
        ]
    },
    {
        id: 6,
        sku: "LUB-006",
        descripcion: "Aceite de motor 1 litro",
        marca: "Mobil",
        categoria: "Lubricantes y fluidos",
        proveedor: "Lubricantes del Pacífico S.A.C.",
        unidad: "Litro",
        oem: "AC-101",
        costo: 23.00,
        precio: 32.00,
        minimo: 12,
        notas_compatibilidad: "Seleccionar viscosidad según recomendación del fabricante.",
        fecha_registro: "2026-10-06",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-04", cantidad: 18 },
            { almacen: "Exhibición", piso: 1, codigo: "E-04", cantidad: 6 }
        ]
    },
    {
        id: 7,
        sku: "PAS-007",
        descripcion: "Pastillas de freno traseras",
        marca: "Brembo",
        categoria: "Frenos",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Juego",
        oem: "BR-789",
        costo: 64.00,
        precio: 95.00,
        minimo: 6,
        notas_compatibilidad: "Verificar sistema de frenos y modelo del vehículo.",
        fecha_registro: "2026-10-07",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-02", cantidad: 12 },
            { almacen: "Exhibición", piso: 1, codigo: "E-02", cantidad: 3 }
        ]
    },
    {
        id: 8,
        sku: "FIL-008",
        descripcion: "Filtro de combustible",
        marca: "Mann-Filter",
        categoria: "Filtros",
        proveedor: "Distribuidora Filtros Perú S.A.C.",
        unidad: "Unidad",
        oem: "MF-208",
        costo: 27.00,
        precio: 42.00,
        minimo: 8,
        notas_compatibilidad: "Confirmar tipo de combustible y referencia OEM.",
        fecha_registro: "2026-10-08",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-03", cantidad: 14 }
        ]
    },
    {
        id: 9,
        sku: "LUB-009",
        descripcion: "Aceite de motor 5W-30 4 litros",
        marca: "Mobil",
        categoria: "Lubricantes y fluidos",
        proveedor: "Lubricantes del Pacífico S.A.C.",
        unidad: "Envase",
        oem: "MO-530",
        costo: 108.00,
        precio: 145.00,
        minimo: 6,
        notas_compatibilidad: "Verificar viscosidad y especificaciones requeridas.",
        fecha_registro: "2026-10-09",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-04", cantidad: 10 },
            { almacen: "Exhibición", piso: 1, codigo: "E-04", cantidad: 4 }
        ]
    },
    {
        id: 10,
        sku: "BAT-010",
        descripcion: "Batería automotriz 12V 55Ah",
        marca: "Bosch",
        categoria: "Baterías",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "BT-055",
        costo: 290.00,
        precio: 380.00,
        minimo: 4,
        notas_compatibilidad: "Verificar capacidad de 55Ah, dimensiones y terminales.",
        fecha_registro: "2026-10-10",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-02", cantidad: 7 }
        ]
    },
    {
        id: 11,
        sku: "BUJ-011",
        descripcion: "Juego de bujías de encendido",
        marca: "NGK",
        categoria: "Encendido y eléctrico",
        proveedor: "Repuestos del Norte S.A.C.",
        unidad: "Juego",
        oem: "NG-411",
        costo: 59.00,
        precio: 86.00,
        minimo: 5,
        notas_compatibilidad: "Cantidad y referencia según el motor del vehículo.",
        fecha_registro: "2026-10-11",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-01", cantidad: 9 },
            { almacen: "Exhibición", piso: 1, codigo: "E-06", cantidad: 2 }
        ]
    },
    {
        id: 12,
        sku: "LUM-012",
        descripcion: "Foco halógeno H4",
        marca: "Philips",
        categoria: "Iluminación",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "PH-H4",
        costo: 15.00,
        precio: 25.00,
        minimo: 10,
        notas_compatibilidad: "Verificar tipo de foco y sistema eléctrico.",
        fecha_registro: "2026-10-12",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 3, codigo: "C-01", cantidad: 20 }
        ]
    },
    {
        id: 13,
        sku: "LIM-013",
        descripcion: "Plumillas limpiaparabrisas",
        marca: "Bosch",
        categoria: "Accesorios",
        proveedor: "Repuestos del Norte S.A.C.",
        unidad: "Par",
        oem: "BO-PL13",
        costo: 24.00,
        precio: 38.00,
        minimo: 6,
        notas_compatibilidad: "Verificar longitud y tipo de acople.",
        fecha_registro: "2026-10-13",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 3, codigo: "C-02", cantidad: 11 },
            { almacen: "Exhibición", piso: 1, codigo: "E-05", cantidad: 2 }
        ]
    },
    {
        id: 14,
        sku: "PAS-014",
        descripcion: "Disco de freno delantero",
        marca: "Brembo",
        categoria: "Frenos",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "BR-014",
        costo: 128.00,
        precio: 185.00,
        minimo: 4,
        notas_compatibilidad: "Confirmar diámetro y especificaciones del disco.",
        fecha_registro: "2026-10-14",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-03", cantidad: 8 }
        ]
    },
    {
        id: 15,
        sku: "FIL-015",
        descripcion: "Filtro de aire acondicionado",
        marca: "Mann-Filter",
        categoria: "Filtros",
        proveedor: "Distribuidora Filtros Perú S.A.C.",
        unidad: "Unidad",
        oem: "MF-015",
        costo: 34.00,
        precio: 52.00,
        minimo: 5,
        notas_compatibilidad: "Comprobar dimensiones y referencia del filtro.",
        fecha_registro: "2026-10-15",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-03", cantidad: 7 },
            { almacen: "Exhibición", piso: 1, codigo: "E-03", cantidad: 2 }
        ]
    },
    {
        id: 16,
        sku: "REF-016",
        descripcion: "Refrigerante para radiador 1 litro",
        marca: "Mobil",
        categoria: "Lubricantes y fluidos",
        proveedor: "Lubricantes del Pacífico S.A.C.",
        unidad: "Litro",
        oem: "MO-R016",
        costo: 14.00,
        precio: 22.00,
        minimo: 8,
        notas_compatibilidad: "Usar el tipo de refrigerante recomendado por el fabricante.",
        fecha_registro: "2026-10-16",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 1, codigo: "A-04", cantidad: 16 }
        ]
    },
    {
        id: 17,
        sku: "ALT-017",
        descripcion: "Alternador automotriz",
        marca: "Bosch",
        categoria: "Encendido y eléctrico",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "BO-ALT17",
        costo: 420.00,
        precio: 580.00,
        minimo: 2,
        notas_compatibilidad: "Verificar amperaje, conexiones y modelo del vehículo.",
        fecha_registro: "2026-10-17",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-04", cantidad: 3 }
        ]
    },
    {
        id: 18,
        sku: "AMO-018",
        descripcion: "Amortiguador delantero",
        marca: "Monroe",
        categoria: "Suspensión y dirección",
        proveedor: "Repuestos del Norte S.A.C.",
        unidad: "Unidad",
        oem: "MN-018",
        costo: 150.00,
        precio: 210.00,
        minimo: 4,
        notas_compatibilidad: "Confirmar lado de instalación y modelo del vehículo.",
        fecha_registro: "2026-10-18",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-03", cantidad: 0 },
            { almacen: "Exhibición", piso: 1, codigo: "E-05", cantidad: 0 }
        ]
    },
    {
        id: 19,
        sku: "ROD-019",
        descripcion: "Rodamiento de rueda",
        marca: "SKF",
        categoria: "Suspensión y dirección",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "SKF-019",
        costo: 49.00,
        precio: 78.00,
        minimo: 5,
        notas_compatibilidad: "Verificar medidas y referencia del rodamiento.",
        fecha_registro: "2026-10-19",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-04", cantidad: 10 }
        ]
    },
    {
        id: 20,
        sku: "COR-020",
        descripcion: "Correa de distribución",
        marca: "Gates",
        categoria: "Motor",
        proveedor: "Importaciones Automotrices S.A.C.",
        unidad: "Unidad",
        oem: "GT-020",
        costo: 76.00,
        precio: 115.00,
        minimo: 3,
        notas_compatibilidad: "Confirmar referencia y aplicación según motor.",
        fecha_registro: "2026-10-20",
        estado: "Activo",
        ubicaciones: [
            { almacen: "Almacén principal", piso: 2, codigo: "B-04", cantidad: 5 },
            { almacen: "Exhibición", piso: 1, codigo: "E-06", cantidad: 1 }
        ]
    }
];
let siguienteId = 21;

// ============================================
// NORMALIZAR UNIDADES EXISTENTES
// No se declara ni se duplica el catálogo unidades.
// Los productos trabajan con abreviaturas.
// ============================================

const equivalenciasUnidad = {
    "Unidad": "und",
    "und": "und",
    "Litro": "L",
    "L": "L",
    "Galón": "gal",
    "Galon": "gal",
    "gal": "gal",
    "Juego": "jgo",
    "jgo": "jgo",
    "Par": "par",
    "par": "par",
    "Caja": "cja",
    "cja": "cja",
    "Frasco": "fco",
    "fco": "fco",
    "Rollo": "rol",
    "rol": "rol",
    "Envase": "und"
};

productos.forEach(producto => {
    producto.unidad = equivalenciasUnidad[producto.unidad] ||
        producto.unidad ||
        "und";
});

// Abreviaturas permitidas en el formulario.
// El catálogo oficial se administra en su propio módulo.
const abreviaturasUnidad = [
    "und", "L", "gal", "jgo", "par", "cja", "fco", "rol"
];

// ============================================
// ELEMENTOS DEL DOM
// ============================================

const tablaProductos = document.getElementById("tabla-productos");
const textoResultados = document.getElementById("texto-resultados");

const buscarProducto = document.getElementById("buscar-producto");
const filtroMarca = document.getElementById("filtro-marca");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroProveedor = document.getElementById("filtro-proveedor");
const filtroAlmacen = document.getElementById("filtro-almacen");
const filtroPiso = document.getElementById("filtro-piso");
const filtroUbicacion = document.getElementById("filtro-ubicacion");
const filtroStock = document.getElementById("filtro-stock");
const filtroEstado = document.getElementById("filtro-estado");

const modalProducto = document.getElementById("modal-producto");
const formularioProducto = document.getElementById("form-producto");

const selectMarcaProducto = document.getElementById("producto-marca");
const selectCategoriaProducto = document.getElementById("producto-categoria");
const selectProveedorProducto = document.getElementById("producto-proveedor");
const selectUnidadProducto = document.getElementById("producto-unidad");

const productosExpandidos = new Set();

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

function obtenerValor(id) {
    return document.getElementById(id)?.value?.trim() ?? "";
}

function establecerValor(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.value = valor ?? "";
    }
}

function obtenerFechaLocal() {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function formatearPrecio(precio) {
    return Number(precio || 0).toLocaleString("es-PE", {
        style: "currency",
        currency: "PEN"
    });
}

function obtenerUbicaciones(producto) {
    return Array.isArray(producto.ubicaciones)
        ? producto.ubicaciones
        : [];
}

function obtenerStock(producto) {
    return obtenerUbicaciones(producto).reduce(
        (total, ubicacion) => total + Number(ubicacion.cantidad || 0),
        0
    );
}

function obtenerEstadoStock(producto) {
    const stock = obtenerStock(producto);
    const minimo = Number(producto.minimo || 0);

    if (stock <= 0) {
        return "agotado";
    }

    if (stock <= minimo) {
        return "bajo";
    }

    return "normal";
}

function ubicacionCompleta(ubicacion) {
    return `${ubicacion.almacen} - Piso ${ubicacion.piso} - ${ubicacion.codigo}`;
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
        filtroMarca,
        productos.map(producto => producto.marca),
        "Todas las marcas"
    );

    agregarOpciones(
        filtroCategoria,
        productos.map(producto => producto.categoria),
        "Todas las categorías"
    );

    agregarOpciones(
        filtroProveedor,
        productos.map(producto => producto.proveedor),
        "Todos los proveedores"
    );

    agregarOpciones(
        filtroAlmacen,
        productos.flatMap(producto =>
            obtenerUbicaciones(producto).map(ubicacion => ubicacion.almacen)
        ),
        "Todos los almacenes"
    );

    agregarOpciones(
        filtroPiso,
        productos.flatMap(producto =>
            obtenerUbicaciones(producto).map(ubicacion => ubicacion.piso)
        ),
        "Todos los pisos"
    );

    agregarOpciones(
        filtroUbicacion,
        productos.flatMap(producto =>
            obtenerUbicaciones(producto).map(ubicacion => ubicacion.codigo)
        ),
        "Todas las ubicaciones"
    );

    // Selects del formulario.
    agregarOpciones(
        selectMarcaProducto,
        productos.map(producto => producto.marca),
        "Seleccionar marca"
    );

    agregarOpciones(
        selectCategoriaProducto,
        productos.map(producto => producto.categoria),
        "Seleccionar categoría"
    );

    agregarOpciones(
        selectProveedorProducto,
        productos.map(producto => producto.proveedor),
        "Seleccionar proveedor"
    );

    // La unidad se muestra únicamente mediante su abreviatura.
    if (selectUnidadProducto) {
        const unidadAnterior = selectUnidadProducto.value;

        selectUnidadProducto.innerHTML = "";
        selectUnidadProducto.add(
            new Option("Seleccionar unidad", "")
        );

        abreviaturasUnidad.forEach(abreviatura => {
            selectUnidadProducto.add(
                new Option(abreviatura, abreviatura)
            );
        });

        if ([...selectUnidadProducto.options].some(
            opcion => opcion.value === unidadAnterior
        )) {
            selectUnidadProducto.value = unidadAnterior;
        }
    }
}

// ============================================
// FILTRAR PRODUCTOS
// ============================================

function obtenerProductosFiltrados() {
    const texto = (buscarProducto?.value || "").trim().toLowerCase();

    return productos.filter(producto => {
        const textoProducto = [
            producto.sku,
            producto.descripcion,
            producto.marca,
            producto.categoria,
            producto.proveedor,
            producto.unidad,
            producto.oem
        ].join(" ").toLowerCase();

        const coincideTexto =
            !texto || textoProducto.includes(texto);

        const coincideMarca =
            !filtroMarca?.value ||
            producto.marca === filtroMarca.value;

        const coincideCategoria =
            !filtroCategoria?.value ||
            producto.categoria === filtroCategoria.value;

        const coincideProveedor =
            !filtroProveedor?.value ||
            producto.proveedor === filtroProveedor.value;

        const coincideEstado =
            !filtroEstado?.value ||
            producto.estado === filtroEstado.value;

        const estadoStock = obtenerEstadoStock(producto);

        const coincideStock =
            !filtroStock?.value ||
            filtroStock.value === estadoStock ||
            (
                filtroStock.value === "disponible" &&
                estadoStock === "normal"
            );

        const tieneFiltroUbicacion =
            Boolean(filtroAlmacen?.value) ||
            Boolean(filtroPiso?.value) ||
            Boolean(filtroUbicacion?.value);

        const coincideUbicacion = !tieneFiltroUbicacion ||
            obtenerUbicaciones(producto).some(ubicacion => {
                const coincideAlmacen =
                    !filtroAlmacen?.value ||
                    ubicacion.almacen === filtroAlmacen.value;

                const coincidePiso =
                    !filtroPiso?.value ||
                    String(ubicacion.piso) === String(filtroPiso.value);

                const coincideCodigo =
                    !filtroUbicacion?.value ||
                    ubicacion.codigo === filtroUbicacion.value;

                return coincideAlmacen &&
                    coincidePiso &&
                    coincideCodigo;
            });

        return coincideTexto &&
            coincideMarca &&
            coincideCategoria &&
            coincideProveedor &&
            coincideEstado &&
            coincideStock &&
            coincideUbicacion;
    });
}

// ============================================
// RESUMEN DE PRODUCTOS
// ============================================

function actualizarResumen() {
    const totalProductos = document.getElementById("total-productos");
    const totalStockBajo = document.getElementById("total-stock-bajo");
    const totalAgotados = document.getElementById("total-agotados");

    if (totalProductos) {
        totalProductos.textContent = productos.length;
    }

    if (totalStockBajo) {
        totalStockBajo.textContent = productos.filter(producto =>
            producto.estado === "Activo" &&
            obtenerEstadoStock(producto) === "bajo"
        ).length;
    }

    if (totalAgotados) {
        totalAgotados.textContent = productos.filter(producto =>
            producto.estado === "Activo" &&
            obtenerEstadoStock(producto) === "agotado"
        ).length;
    }
}

// ============================================
// DIBUJAR TABLA DE PRODUCTOS
// ============================================

function renderizarProductos() {
    if (!tablaProductos) return;

    const filtrados = obtenerProductosFiltrados();

    actualizarResumen();

    if (textoResultados) {
        textoResultados.textContent =
            `Mostrando ${filtrados.length} de ${productos.length} productos`;
    }

    if (filtrados.length === 0) {
        tablaProductos.innerHTML = `
            <tr>
                <td colspan="11" class="tabla-vacia">
                    No se encontraron productos con los filtros seleccionados.
                </td>
            </tr>
        `;
        return;
    }

    tablaProductos.innerHTML = filtrados.map(producto => {
        const stock = obtenerStock(producto);
        const estadoStock = obtenerEstadoStock(producto);
        const expandido = productosExpandidos.has(producto.id);

        const claseStock = estadoStock === "agotado"
            ? "stock-agotado"
            : estadoStock === "bajo"
                ? "stock-bajo"
                : "";

        return `
            <tr class="fila-producto ${claseStock}"
                data-id="${producto.id}">

                <td>
                    <button type="button"
                            class="btn-expandir"
                            data-accion="expandir"
                            data-id="${producto.id}"
                            aria-expanded="${expandido}"
                            title="Ver ubicaciones">
                        <i class="fa-solid ${
                            expandido
                                ? "fa-chevron-down"
                                : "fa-chevron-right"
                        }"></i>
                    </button>
                </td>

                <td>
                    <span class="sku-producto">
                        ${escaparHTML(producto.sku)}
                    </span>
                </td>

                <td>
                    <span class="nombre-producto">
                        ${escaparHTML(producto.descripcion)}
                    </span>
                    <span class="codigo-oem">
                        OEM: ${escaparHTML(producto.oem || "No registrado")}
                    </span>
                </td>

                <td>${escaparHTML(producto.marca)}</td>

                <td>${escaparHTML(producto.categoria)}</td>

                <td>${escaparHTML(producto.proveedor || "No registrado")}</td>

                <td>${escaparHTML(producto.unidad || "—")}</td>

                <td>${formatearPrecio(producto.precio)}</td>

                <td>
                    <span class="stock-numero ${estadoStock}">
                        ${stock}
                    </span>
                    ${
                        estadoStock === "bajo"
                            ? '<i class="fa-solid fa-triangle-exclamation" title="Stock bajo"></i>'
                            : ""
                    }
                    ${
                        estadoStock === "agotado"
                            ? '<i class="fa-solid fa-circle-exclamation" title="Agotado"></i>'
                            : ""
                    }
                </td>

                <td>
                    <span class="badge-estado ${
                        producto.estado === "Activo" ? "activo" : "inactivo"
                    }">
                        ${escaparHTML(producto.estado)}
                    </span>
                </td>

                <td>
                    <div class="acciones-producto">
                        <button type="button"
                                class="btn-accion editar"
                                data-accion="editar"
                                data-id="${producto.id}"
                                title="Editar producto">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                                class="btn-accion desactivar"
                                data-accion="estado"
                                data-id="${producto.id}"
                                title="${
                                    producto.estado === "Activo"
                                        ? "Desactivar producto"
                                        : "Reactivar producto"
                                }">
                            <i class="fa-solid ${
                                producto.estado === "Activo"
                                    ? "fa-ban"
                                    : "fa-rotate-left"
                            }"></i>
                        </button>
                    </div>
                </td>
            </tr>

            ${expandido ? renderizarDetalleUbicaciones(producto) : ""}
        `;
    }).join("");
}

// ============================================
// DETALLE DE UBICACIONES
// ============================================

function renderizarDetalleUbicaciones(producto) {
    const ubicaciones = obtenerUbicaciones(producto);

    const contenido = ubicaciones.length === 0
        ? `
            <p class="sin-ubicaciones">
                Este producto todavía no tiene ubicaciones asignadas.
            </p>
        `
        : `
            <div class="tabla-scroll">
                <table class="tabla-ubicaciones">
                    <thead>
                        <tr>
                            <th style="background-color: #424956">Almacén</th>
                            <th style="background-color: #424956">Piso</th>
                            <th style="background-color: #424956">Ubicación</th>
                            <th style="background-color: #424956">Cantidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ubicaciones.map(ubicacion => `
                            <tr>
                                <td style="background-color: #ffffff !important">${escaparHTML(ubicacion.almacen)}</td>
                                <td style="background-color: #ffffff !important">${escaparHTML(ubicacion.piso)}</td>
                                <td style="background-color: #ffffff !important">${escaparHTML(ubicacion.codigo)}</td>
                                <td style="background-color: #ffffff !important">
                                    <strong>
                                        ${Number(ubicacion.cantidad || 0)}
                                    </strong>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;

    return `
        <tr class="fila-detalle">
            <td colspan="11">
                <div class="detalle-ubicaciones">
                    <h4>
                        Ubicaciones de ${escaparHTML(producto.sku)}
                    </h4>
                    ${contenido}
                </div>
            </td>
        </tr>
    `;
}

function alternarDetalle(id) {
    if (productosExpandidos.has(id)) {
        productosExpandidos.delete(id);
    } else {
        productosExpandidos.add(id);
    }

    renderizarProductos();
}

// ============================================
// EVENTOS DE LA TABLA
// ============================================

if (tablaProductos) {
    tablaProductos.addEventListener("click", evento => {
        const boton = evento.target.closest("button[data-accion]");

        if (boton) {
            const id = Number(boton.dataset.id);

            switch (boton.dataset.accion) {
                case "expandir":
                    alternarDetalle(id);
                    break;

                case "editar":
                    abrirModalEditar(id);
                    break;

                case "estado":
                    cambiarEstadoProducto(id);
                    break;
            }

            return;
        }

        const fila = evento.target.closest("tr.fila-producto");

        if (fila) {
            alternarDetalle(Number(fila.dataset.id));
        }
    });
}

// ============================================
// FILTROS EN TIEMPO REAL
// ============================================

[
    buscarProducto,
    filtroMarca,
    filtroCategoria,
    filtroProveedor,
    filtroAlmacen,
    filtroPiso,
    filtroUbicacion,
    filtroStock,
    filtroEstado
].filter(Boolean).forEach(control => {
    control.addEventListener("input", renderizarProductos);
    control.addEventListener("change", renderizarProductos);
});

const botonLimpiarFiltros =
    document.getElementById("btn-limpiar-filtros");

if (botonLimpiarFiltros) {
    botonLimpiarFiltros.addEventListener("click", () => {
        [
            buscarProducto,
            filtroMarca,
            filtroCategoria,
            filtroProveedor,
            filtroAlmacen,
            filtroPiso,
            filtroUbicacion,
            filtroStock,
            filtroEstado
        ].filter(Boolean).forEach(control => {
            control.value = "";
        });

        renderizarProductos();
    });
}

// ============================================
// ABRIR Y CERRAR MODAL
// ============================================

function abrirModal() {
    if (!modalProducto) return;

    modalProducto.hidden = false;
    modalProducto.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    if (!modalProducto) return;

    modalProducto.hidden = true;
    modalProducto.style.display = "none";
    document.body.style.overflow = "";

    formularioProducto?.reset();

    establecerValor("producto-id", "");
}

const botonNuevoProducto =
    document.getElementById("btn-nuevo-producto");

const botonCerrarModal =
    document.getElementById("btn-cerrar-modal");

const botonCancelarModal =
    document.getElementById("btn-cancelar-modal");

if (botonNuevoProducto) {
    botonNuevoProducto.addEventListener("click", () => {
        formularioProducto?.reset();

        establecerValor("producto-id", "");
        establecerValor("titulo-modal", "Nuevo producto");
        establecerValor("producto-estado", "Activo");
        establecerValor("producto-fecha", obtenerFechaLocal());

        const titulo = document.getElementById("titulo-modal");

        if (titulo) {
            titulo.textContent = "Nuevo producto";
        }

        abrirModal();
    });
}

botonCerrarModal?.addEventListener("click", cerrarModal);
botonCancelarModal?.addEventListener("click", cerrarModal);

modalProducto?.addEventListener("click", evento => {
    if (evento.target === modalProducto) {
        cerrarModal();
    }
});

document.addEventListener("keydown", evento => {
    if (
        evento.key === "Escape" &&
        modalProducto &&
        !modalProducto.hidden
    ) {
        cerrarModal();
    }
});

// ============================================
// EDITAR PRODUCTO
// ============================================

function abrirModalEditar(id) {
    const producto = productos.find(item => item.id === id);

    if (!producto) return;

    actualizarFiltros();

    establecerValor("producto-id", producto.id);
    establecerValor("producto-sku", producto.sku);
    establecerValor("producto-descripcion", producto.descripcion);
    establecerValor("producto-oem", producto.oem);
    establecerValor("producto-costo", producto.costo);
    establecerValor("producto-precio", producto.precio);
    establecerValor("producto-minimo", producto.minimo);
    establecerValor("producto-estado", producto.estado);
    establecerValor("producto-fecha", producto.fecha_registro);
    establecerValor("producto-notas", producto.notas_compatibilidad);

    if (selectMarcaProducto) {
        selectMarcaProducto.value = producto.marca;
    }

    if (selectCategoriaProducto) {
        selectCategoriaProducto.value = producto.categoria;
    }

    if (selectProveedorProducto) {
        selectProveedorProducto.value = producto.proveedor;
    }

    if (selectUnidadProducto) {
        selectUnidadProducto.value = producto.unidad;
    }

    const titulo = document.getElementById("titulo-modal");

    if (titulo) {
        titulo.textContent = "Editar producto";
    }

    abrirModal();
}

// ============================================
// GUARDAR PRODUCTO
// ============================================

if (formularioProducto) {
    formularioProducto.addEventListener("submit", evento => {
        evento.preventDefault();

        const id = Number(obtenerValor("producto-id")) || null;

        const sku = obtenerValor("producto-sku");
        const descripcion = obtenerValor("producto-descripcion");
        const marca = selectMarcaProducto?.value || "";
        const categoria = selectCategoriaProducto?.value || "";
        const proveedor = selectProveedorProducto?.value || "";
        const unidad = selectUnidadProducto?.value || "";

        const oem = obtenerValor("producto-oem");

        const costo = Number(obtenerValor("producto-costo"));
        const precio = Number(obtenerValor("producto-precio"));
        const minimo = Number(obtenerValor("producto-minimo"));

        const estado = obtenerValor("producto-estado") || "Activo";

        const fechaRegistro =
            obtenerValor("producto-fecha") || obtenerFechaLocal();

        const notasCompatibilidad = obtenerValor("producto-notas");

        if (
            !sku ||
            !descripcion ||
            !marca ||
            !categoria ||
            !proveedor ||
            !unidad
        ) {
            alert("Completa los campos obligatorios del producto.");
            return;
        }

        if (!abreviaturasUnidad.includes(unidad)) {
            alert("Selecciona una abreviatura de unidad válida.");
            return;
        }

        if (
            !Number.isFinite(costo) ||
            !Number.isFinite(precio) ||
            !Number.isFinite(minimo) ||
            costo < 0 ||
            precio < 0 ||
            minimo < 0
        ) {
            alert("El costo, el precio y el stock mínimo deben ser números válidos y no negativos.");
            return;
        }

        const skuDuplicado = productos.some(producto =>
            producto.sku.toLowerCase() === sku.toLowerCase() &&
            producto.id !== id
        );

        if (skuDuplicado) {
            alert("Ya existe un producto con ese SKU.");
            return;
        }

        if (id !== null) {
            // Actualizar el producto existente, sin crear otro registro.
            const producto = productos.find(item => item.id === id);

            if (!producto) {
                alert("No se encontró el producto que deseas editar.");
                return;
            }

            producto.sku = sku;
            producto.descripcion = descripcion;
            producto.marca = marca;
            producto.categoria = categoria;
            producto.proveedor = proveedor;
            producto.unidad = unidad;
            producto.oem = oem;
            producto.costo = costo;
            producto.precio = precio;
            producto.minimo = minimo;
            producto.notas_compatibilidad = notasCompatibilidad;
            producto.fecha_registro = fechaRegistro;
            producto.estado = estado;
        } else {
            // Crear un producto nuevo sin asignarle ubicaciones ficticias.
            productos.push({
                id: siguienteId++,
                sku,
                descripcion,
                marca,
                categoria,
                proveedor,
                unidad,
                oem,
                costo,
                precio,
                minimo,
                notas_compatibilidad: notasCompatibilidad,
                fecha_registro: fechaRegistro,
                estado,
                ubicaciones: []
            });
        }

        actualizarFiltros();
        renderizarProductos();
        cerrarModal();

        alert(
            "Producto guardado en la demostración. " +
            "Los cambios no se guardan permanentemente porque no hay conexión con una base de datos."
        );
    });
}

// ============================================
// DESACTIVAR Y REACTIVAR PRODUCTO
// ============================================

function cambiarEstadoProducto(id) {
    const producto = productos.find(item => item.id === id);

    if (!producto) return;

    const nuevoEstado =
        producto.estado === "Activo" ? "Inactivo" : "Activo";

    const accion =
        nuevoEstado === "Activo" ? "reactivar" : "desactivar";

    if (!confirm(`¿Deseas ${accion} el producto ${producto.sku}?`)) {
        return;
    }

    producto.estado = nuevoEstado;

    renderizarProductos();
}

// ============================================
// INICIALIZACIÓN
// ============================================

if (modalProducto) {
    modalProducto.hidden = true;
    modalProducto.style.display = "none";
}

actualizarFiltros();
renderizarProductos();
