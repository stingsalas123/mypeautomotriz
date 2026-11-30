
// ============================================
// MÓDULO DE VENTAS
// Demostración sin conexión a MySQL
// ============================================


// ============================================
// EMPLEADOS DEMOSTRATIVOS
// ============================================

const empleadosVenta = [
    { id: 1, nombre: "Miguel Sánchez" },
    { id: 2, nombre: "Carla Bayona" },
    { id: 3, nombre: "Diego Ordinola" }
];

// Empleado que tiene la sesión iniciada.
// En el sistema real se obtendrá desde Spring Security.
const empleadoSesion = empleadosVenta[1];


// ============================================
// PRODUCTOS Y STOCK DEMOSTRATIVO
// ============================================

const productosVenta = [
    {
        id: 1,
        sku: "FIL-001",
        descripcion: "Filtro de aceite",
        precio: 35.00,
        ubicaciones: [
            { id: 1, nombre: "Almacén principal - Piso 1 - A-01", stock: 12 },
            { id: 2, nombre: "Exhibición - Piso 1 - E-01", stock: 4 }
        ]
    },
    {
        id: 2,
        sku: "PAS-002",
        descripcion: "Pastillas de freno delanteras",
        precio: 125.00,
        ubicaciones: [
            { id: 3, nombre: "Almacén principal - Piso 1 - A-02", stock: 5 },
            { id: 4, nombre: "Exhibición - Piso 1 - E-02", stock: 2 }
        ]
    },
    {
        id: 3,
        sku: "BUJ-003",
        descripcion: "Bujía de encendido",
        precio: 28.50,
        ubicaciones: [
            { id: 5, nombre: "Almacén principal - Piso 2 - B-01", stock: 15 }
        ]
    },
    {
        id: 4,
        sku: "FIL-004",
        descripcion: "Filtro de aire del motor",
        precio: 48.00,
        ubicaciones: [
            { id: 6, nombre: "Almacén principal - Piso 1 - A-03", stock: 15 },
            { id: 7, nombre: "Exhibición - Piso 1 - E-03", stock: 3 }
        ]
    },
    {
        id: 5,
        sku: "BAT-005",
        descripcion: "Batería automotriz 12V",
        precio: 320.00,
        ubicaciones: [
            { id: 8, nombre: "Almacén principal - Piso 2 - B-02", stock: 5 }
        ]
    },
    {
        id: 6,
        sku: "LUB-006",
        descripcion: "Aceite de motor 1 litro",
        precio: 32.00,
        ubicaciones: [
            { id: 9, nombre: "Almacén principal - Piso 1 - A-04", stock: 18 },
            { id: 10, nombre: "Exhibición - Piso 1 - E-04", stock: 6 }
        ]
    }
];


// ============================================
// CLIENTES DEMOSTRATIVOS
// ============================================

const clientesVenta = [
    {
        id: "",
        nombre: "Cliente general / consumidor final",
        tipoCliente: "",
        tipoDocumento: "",
        documento: "",
        razonSocial: "",
        telefono: ""
    },
    {
        id: "1",
        nombre: "Transportes del Norte S.A.C.",
        tipoCliente: "Empresa",
        tipoDocumento: "RUC",
        documento: "20601234567",
        razonSocial: "TRANSPORTES DEL NORTE S.A.C.",
        telefono: "987654321"
    },
    {
        id: "2",
        nombre: "Juan Carlos López",
        tipoCliente: "Persona natural",
        tipoDocumento: "DNI",
        documento: "45678912",
        razonSocial: "",
        telefono: "987123456"
    },
    {
        id: "3",
        nombre: "Taller Automotriz Piura",
        tipoCliente: "Empresa",
        tipoDocumento: "RUC",
        documento: "20607891234",
        razonSocial: "TALLER AUTOMOTRIZ PIURA S.A.C.",
        telefono: "986123456"
    }
];

let siguienteClienteId = 4;


// ============================================
// CONDICIONES DE PAGO
// ============================================

const condicionesVenta = [
    { id: "Contado", nombre: "Contado" },
    { id: "Crédito 7 días", nombre: "Crédito 7 días" },
    { id: "Crédito 15 días", nombre: "Crédito 15 días" },
    { id: "Crédito 30 días", nombre: "Crédito 30 días" }
];


// ============================================
// MÉTODOS DE PAGO
// ============================================

const metodosVenta = [
    { id: "Efectivo", nombre: "Efectivo" },
    { id: "Yape", nombre: "Yape" },
    { id: "Plin", nombre: "Plin" },
    { id: "Transferencia", nombre: "Transferencia" },
    { id: "Tarjeta", nombre: "Tarjeta" }
];


// ============================================
// VARIABLES
// ============================================

let ventas = [];
let siguienteVentaId = 4;
let detalleTemporal = [];
let ventaSeleccionada = null;

let siguienteBoleta = 3;
let siguienteFactura = 2;


// ============================================
// ELEMENTOS HTML
// ============================================

const modalVenta = document.getElementById("modal-venta");
const modalClienteVenta = document.getElementById("modal-cliente-venta");
const modalComprobante = document.getElementById("modal-comprobante");

const formularioVenta = document.getElementById("form-venta");
const formularioClienteVenta = document.getElementById("form-cliente-venta");

const tablaVentas = document.getElementById("tabla-ventas");
const tablaDetalle = document.getElementById("detalle-productos-venta");

const selectorProducto = document.getElementById("producto-venta");
const selectorUbicacion = document.getElementById("ubicacion-venta");

const campoCantidad = document.getElementById("cantidad-venta");
const campoPrecio = document.getElementById("precio-venta");

const buscadorCliente = document.getElementById("venta-cliente-busqueda");
const selectorCliente = document.getElementById("venta-cliente");
const resultadosCliente = document.getElementById("cliente-resultados");

const selectorComprobante = document.getElementById("venta-comprobante");
const selectorCondicion = document.getElementById("venta-condicion");
const selectorMetodo = document.getElementById("venta-metodo");

const selectorTipoCliente = document.getElementById("cliente-tipo");
const selectorTipoDocumento = document.getElementById("cliente-tipo-documento");

const campoDocumentoCliente = document.getElementById("cliente-documento");
const campoNombreCliente = document.getElementById("cliente-nombre");
const campoTelefonoCliente = document.getElementById("cliente-telefono");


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

function moneda(valor) {
    return Number(valor || 0).toLocaleString("es-PE", {
        style: "currency",
        currency: "PEN"
    });
}

function fechaLocal(diasAtras = 0) {
    const fecha = new Date();

    fecha.setDate(fecha.getDate() - diasAtras);

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function fechaHoraActual() {
    return new Date().toLocaleString("es-PE");
}

function obtenerTotal(detalles) {
    return detalles.reduce(
        (total, detalle) => total + detalle.cantidad * detalle.precio,
        0
    );
}

function obtenerCorrelativo(tipo) {
    if (tipo === "Boleta") {
        const numero = String(siguienteBoleta).padStart(8, "0");
        siguienteBoleta++;

        return {
            serie: "B001",
            numero
        };
    }

    const numero = String(siguienteFactura).padStart(8, "0");
    siguienteFactura++;

    return {
        serie: "F001",
        numero
    };
}


// ============================================
// VENTAS PRECARGADAS
// ============================================

function cargarVentasIniciales() {

    ventas = [
        {
            id: 3,
            fecha: fechaLocal(0),
            fechaHora: fechaHoraActual(),

            clienteId: "3",
            cliente: "Taller Automotriz Piura",
            documento: "20607891234",
            razonSocial: "TALLER AUTOMOTRIZ PIURA S.A.C.",

            empleadoId: 1,
            empleado: "Miguel Sánchez",

            tipoComprobante: "Factura",
            serie: "F001",
            numero: "00000001",

            condicion: "Contado",
            metodo: "Transferencia",

            observaciones: "Venta de repuestos",
            estado: "Registrada",

            detalles: [
                {
                    productoId: 5,
                    sku: "BAT-005",
                    descripcion: "Batería automotriz 12V",
                    ubicacionId: 8,
                    ubicacionNombre: "Almacén principal - Piso 2 - B-02",
                    cantidad: 1,
                    precio: 320.00
                },
                {
                    productoId: 6,
                    sku: "LUB-006",
                    descripcion: "Aceite de motor 1 litro",
                    ubicacionId: 9,
                    ubicacionNombre: "Almacén principal - Piso 1 - A-04",
                    cantidad: 2,
                    precio: 32.00
                }
            ],

            total: 384.00
        },
        {
            id: 2,
            fecha: fechaLocal(1),
            fechaHora: new Date(Date.now() - 86400000).toLocaleString("es-PE"),

            clienteId: "2",
            cliente: "Juan Carlos López",
            documento: "45678912",
            razonSocial: "",

            empleadoId: 2,
            empleado: "Carla Bayona",

            tipoComprobante: "Boleta",
            serie: "B001",
            numero: "00000002",

            condicion: "Contado",
            metodo: "Yape",

            observaciones: "",
            estado: "Registrada",

            detalles: [
                {
                    productoId: 3,
                    sku: "BUJ-003",
                    descripcion: "Bujía de encendido",
                    ubicacionId: 5,
                    ubicacionNombre: "Almacén principal - Piso 2 - B-01",
                    cantidad: 4,
                    precio: 28.50
                }
            ],

            total: 114.00
        },
        {
            id: 1,
            fecha: fechaLocal(2),
            fechaHora: new Date(Date.now() - 172800000).toLocaleString("es-PE"),

            clienteId: "",
            cliente: "Cliente general / consumidor final",
            documento: "",
            razonSocial: "",

            empleadoId: 3,
            empleado: "Diego Ordinola",

            tipoComprobante: "Boleta",
            serie: "B001",
            numero: "00000001",

            condicion: "Contado",
            metodo: "Efectivo",

            observaciones: "",
            estado: "Registrada",

            detalles: [
                {
                    productoId: 1,
                    sku: "FIL-001",
                    descripcion: "Filtro de aceite",
                    ubicacionId: 1,
                    ubicacionNombre: "Almacén principal - Piso 1 - A-01",
                    cantidad: 2,
                    precio: 35.00
                },
                {
                    productoId: 6,
                    sku: "LUB-006",
                    descripcion: "Aceite de motor 1 litro",
                    ubicacionId: 9,
                    ubicacionNombre: "Almacén principal - Piso 1 - A-04",
                    cantidad: 1,
                    precio: 32.00
                }
            ],

            total: 102.00
        }
    ];
}


// ============================================
// BUSCADOR DE CLIENTES
// ============================================

function obtenerClienteSeleccionado() {
    return clientesVenta.find(
        cliente => cliente.id === selectorCliente.value && cliente.id !== ""
    ) || null;
}


function mostrarResultadosClientes() {

    const busqueda = buscadorCliente.value.trim().toLowerCase();

    resultadosCliente.innerHTML = "";

    if (!busqueda) {
        resultadosCliente.classList.remove("visible");
        selectorCliente.value = "";
        return;
    }

    const coincidencias = clientesVenta.filter(cliente => {

        if (!cliente.id) return false;

        return (
            cliente.nombre.toLowerCase().includes(busqueda) ||
            (cliente.documento || "").toLowerCase().includes(busqueda) ||
            (cliente.razonSocial || "").toLowerCase().includes(busqueda)
        );

    });

    if (coincidencias.length === 0) {

        const mensaje = document.createElement("div");

        mensaje.className = "cliente-sin-resultados";
        mensaje.textContent = "No se encontraron clientes.";

        resultadosCliente.appendChild(mensaje);

    } else {

        coincidencias.forEach(cliente => {

            const resultado = document.createElement("div");

            resultado.className = "cliente-resultado-item";
            resultado.tabIndex = 0;

            const nombre = document.createElement("strong");
            nombre.textContent = cliente.nombre;

            const documento = document.createElement("small");

            documento.textContent = cliente.documento
                ? `${cliente.tipoDocumento}: ${cliente.documento}`
                : "Sin documento";

            resultado.appendChild(nombre);
            resultado.appendChild(documento);

            resultado.addEventListener("click", () => {
                seleccionarCliente(cliente);
            });

            resultado.addEventListener("keydown", evento => {

                if (evento.key === "Enter") {
                    seleccionarCliente(cliente);
                }

            });

            resultadosCliente.appendChild(resultado);

        });

    }

    resultadosCliente.classList.add("visible");
}


function seleccionarCliente(cliente) {

    selectorCliente.value = cliente.id;
    buscadorCliente.value = cliente.nombre;

    resultadosCliente.classList.remove("visible");
}


function limpiarSeleccionCliente() {

    selectorCliente.value = "";
    buscadorCliente.value = "";

    resultadosCliente.classList.remove("visible");
}


buscadorCliente.addEventListener("input", () => {

    selectorCliente.value = "";

    mostrarResultadosClientes();

});


document.addEventListener("click", evento => {

    if (!evento.target.closest(".cliente-buscador-contenedor")) {
        resultadosCliente.classList.remove("visible");
    }

});


// ============================================
// CARGAR SELECTORES
// ============================================

function cargarClientes() {

    if (!obtenerClienteSeleccionado()) {
        selectorCliente.value = "";
    }

}


function cargarCondiciones() {

    selectorCondicion.innerHTML =
        '<option value="">Seleccionar condición</option>';

    condicionesVenta.forEach(condicion => {

        selectorCondicion.add(
            new Option(condicion.nombre, condicion.id)
        );

    });

}


function cargarMetodosPago() {

    selectorMetodo.innerHTML =
        '<option value="">No especificado</option>';

    metodosVenta.forEach(metodo => {

        selectorMetodo.add(
            new Option(metodo.nombre, metodo.id)
        );

    });

}


function cargarProductos() {

    selectorProducto.innerHTML =
        '<option value="">Seleccionar producto</option>';

    productosVenta.forEach(producto => {

        const stockTotal = producto.ubicaciones.reduce(
            (total, ubicacion) => total + ubicacion.stock,
            0
        );

        const opcion = new Option(
            `${producto.sku} - ${producto.descripcion} (Stock: ${stockTotal})`,
            producto.id
        );

        opcion.disabled = stockTotal <= 0;

        selectorProducto.add(opcion);

    });

}


function cargarUbicaciones() {

    const producto = productosVenta.find(
        item => item.id === Number(selectorProducto.value)
    );

    selectorUbicacion.innerHTML = "";

    if (!producto) {

        selectorUbicacion.add(
            new Option("Seleccionar ubicación", "")
        );

        selectorUbicacion.disabled = true;
        campoPrecio.value = "";

        return;
    }

    selectorUbicacion.add(
        new Option("Seleccionar ubicación", "")
    );

    producto.ubicaciones
        .filter(ubicacion => ubicacion.stock > 0)
        .forEach(ubicacion => {

            selectorUbicacion.add(
                new Option(
                    `${ubicacion.nombre} (Stock: ${ubicacion.stock})`,
                    ubicacion.id
                )
            );

        });

    selectorUbicacion.disabled = false;
    campoPrecio.value = producto.precio.toFixed(2);
}


// ============================================
// MODAL NUEVA VENTA
// ============================================

function abrirModalVenta() {

    formularioVenta.reset();

    detalleTemporal = [];

    limpiarSeleccionCliente();

    cargarClientes();
    cargarCondiciones();
    cargarMetodosPago();
    cargarProductos();

    selectorComprobante.value = "Boleta";
    selectorCondicion.value = "Contado";
    selectorMetodo.value = "";
    selectorMetodo.disabled = false;
    campoCantidad.value = "1";
    campoPrecio.value = "";

    cargarUbicaciones();
    renderizarDetalleTemporal();

    modalVenta.hidden = false;
    document.body.style.overflow = "hidden";
}


function cerrarModalVenta() {

    modalVenta.hidden = true;
    modalClienteVenta.hidden = true;

    resultadosCliente.classList.remove("visible");

    document.body.style.overflow = "";
}


document.getElementById("btn-nueva-venta")
    .addEventListener("click", abrirModalVenta);

document.getElementById("cerrar-modal-venta")
    .addEventListener("click", cerrarModalVenta);

document.getElementById("cancelar-modal-venta")
    .addEventListener("click", cerrarModalVenta);


modalVenta.addEventListener("click", evento => {

    if (evento.target === modalVenta) {
        cerrarModalVenta();
    }

});


// ============================================
// REGISTRO RÁPIDO DE CLIENTES
// ============================================

function abrirModalCliente() {

    formularioClienteVenta.reset();

    campoDocumentoCliente.maxLength = 11;
    campoDocumentoCliente.placeholder = "Ingresa el número de documento";

    modalClienteVenta.hidden = false;
}


function cerrarModalCliente() {
    modalClienteVenta.hidden = true;
}


const botonNuevoCliente = document.getElementById("btn-nuevo-cliente-venta");

botonNuevoCliente.addEventListener("click", abrirModalCliente);


document.getElementById("cerrar-modal-cliente")
    .addEventListener("click", cerrarModalCliente);

document.getElementById("cancelar-modal-cliente")
    .addEventListener("click", cerrarModalCliente);


modalClienteVenta.addEventListener("click", evento => {

    if (evento.target === modalClienteVenta) {
        cerrarModalCliente();
    }

});


selectorTipoDocumento.addEventListener("change", () => {

    const esDNI = selectorTipoDocumento.value === "DNI";

    campoDocumentoCliente.maxLength = esDNI ? 8 : 11;

    campoDocumentoCliente.placeholder = esDNI
        ? "Ingresa los 8 dígitos del DNI"
        : "Ingresa los 11 dígitos del RUC";

    campoDocumentoCliente.value = "";

});


campoDocumentoCliente.addEventListener("input", () => {

    campoDocumentoCliente.value =
        campoDocumentoCliente.value.replace(/\D/g, "");

});


// ============================================
// GUARDAR NUEVO CLIENTE
// ============================================

formularioClienteVenta.addEventListener("submit", evento => {

    evento.preventDefault();

    const tipoCliente = selectorTipoCliente.value;
    const tipoDocumento = selectorTipoDocumento.value;
    const documento = campoDocumentoCliente.value.trim();
    const nombre = campoNombreCliente.value.trim();
    const telefono = campoTelefonoCliente.value.trim();

    if (!tipoCliente || !tipoDocumento || !documento || !nombre) {

        alert("Completa todos los campos obligatorios.");
        return;

    }

    if (tipoCliente === "Empresa" && tipoDocumento !== "RUC") {

        alert("Para registrar una empresa debes utilizar un RUC.");
        return;

    }

    const longitudCorrecta = tipoDocumento === "DNI"
        ? documento.length === 8
        : tipoDocumento === "RUC"
            ? documento.length === 11
            : true;

    if (!longitudCorrecta) {

        alert(
            tipoDocumento === "DNI"
                ? "El DNI debe tener 8 dígitos."
                : "El RUC debe tener 11 dígitos."
        );

        return;

    }

    const clienteExistente = clientesVenta.find(cliente =>
        cliente.documento === documento &&
        cliente.tipoDocumento === tipoDocumento &&
        cliente.id !== ""
    );

    if (clienteExistente) {

        alert(
            `Este cliente ya se encuentra registrado:\n${clienteExistente.nombre}`
        );

        seleccionarCliente(clienteExistente);
        cerrarModalCliente();

        return;

    }

    const nuevoCliente = {

        id: String(siguienteClienteId++),

        nombre,

        tipoCliente,

        tipoDocumento,

        documento,

        razonSocial: tipoCliente === "Empresa"
            ? nombre
            : "",

        telefono

    };

    clientesVenta.push(nuevoCliente);

    seleccionarCliente(nuevoCliente);

    cerrarModalCliente();

    alert("Cliente registrado correctamente.");

});


// ============================================
// PRODUCTO Y CONDICIÓN DE PAGO
// ============================================

selectorProducto.addEventListener("change", cargarUbicaciones);


selectorCondicion.addEventListener("change", () => {

    const esContado = selectorCondicion.value === "Contado";

    selectorMetodo.disabled = !esContado;

    if (!esContado) {
        selectorMetodo.value = "";
    }

});


// ============================================
// AGREGAR PRODUCTOS
// ============================================

document.getElementById("btn-agregar-producto")
    .addEventListener("click", () => {

        const producto = productosVenta.find(
            item => item.id === Number(selectorProducto.value)
        );

        const ubicacionId = Number(selectorUbicacion.value);
        const cantidad = Number(campoCantidad.value);

        if (!producto || !ubicacionId) {

            alert("Selecciona un producto y su ubicación.");
            return;

        }

        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            alert("Ingresa una cantidad entera mayor que cero.");
            return;
        }

        const ubicacion = producto.ubicaciones.find(
            item => item.id === ubicacionId
        );

        if (!ubicacion) {

            alert("No se encontró la ubicación seleccionada.");
            return;

        }

        const existente = detalleTemporal.find(item =>
            item.productoId === producto.id &&
            item.ubicacionId === ubicacion.id
        );

        const cantidadAcumulada =
            cantidad + (existente ? existente.cantidad : 0);

        if (cantidadAcumulada > ubicacion.stock) {

            alert(`Stock insuficiente. Disponible: ${ubicacion.stock}.`);
            return;

        }

        if (existente) {

            existente.cantidad = cantidadAcumulada;

        } else {

            detalleTemporal.push({

                productoId: producto.id,
                sku: producto.sku,
                descripcion: producto.descripcion,

                ubicacionId: ubicacion.id,
                ubicacionNombre: ubicacion.nombre,

                cantidad,
                precio: producto.precio

            });

        }

        renderizarDetalleTemporal();

        selectorProducto.value = "";

        cargarUbicaciones();

        campoCantidad.value = "1";

    });


// ============================================
// DETALLE TEMPORAL
// ============================================

function renderizarDetalleTemporal() {

    if (detalleTemporal.length === 0) {

        tablaDetalle.innerHTML = `
            <tr>
                <td colspan="6" class="tabla-venta-vacia">
                    Agrega al menos un producto.
                </td>
            </tr>
        `;

    } else {

        tablaDetalle.innerHTML = detalleTemporal.map(
            (detalle, indice) => `

                <tr>
                    <td>
                        <strong>${escaparHTML(detalle.sku)}</strong><br>
                        ${escaparHTML(detalle.descripcion)}
                    </td>

                    <td>${escaparHTML(detalle.ubicacionNombre)}</td>

                    <td>${detalle.cantidad}</td>

                    <td>${moneda(detalle.precio)}</td>

                    <td>${moneda(detalle.cantidad * detalle.precio)}</td>

                    <td>
                        <button type="button"
                                class="btn-quitar-detalle"
                                data-quitar="${indice}"
                                title="Quitar producto">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>

            `
        ).join("");

    }

    document.getElementById("total-venta-modal").textContent =
        moneda(obtenerTotal(detalleTemporal));

}


tablaDetalle.addEventListener("click", evento => {

    const boton = evento.target.closest("[data-quitar]");

    if (!boton) return;

    detalleTemporal.splice(Number(boton.dataset.quitar), 1);

    renderizarDetalleTemporal();

});


// ============================================
// REGISTRAR VENTA
// ============================================

formularioVenta.addEventListener("submit", evento => {

    evento.preventDefault();

    if (detalleTemporal.length === 0) {

        alert("Agrega al menos un producto a la venta.");
        return;

    }

    if (!selectorCondicion.value) {

        alert("Selecciona una condición de pago.");
        return;

    }

    // Verificar que exista un empleado con sesión iniciada.
    if (!empleadoSesion || !empleadoSesion.id || !empleadoSesion.nombre) {

        alert("No se pudo identificar al empleado que registra la venta.");
        return;

    }

    const tipoComprobante = selectorComprobante.value;

    const cliente = obtenerClienteSeleccionado();

    // Las ventas a crédito necesitan un cliente identificado.
    if (
        selectorCondicion.value !== "Contado" &&
        !cliente
    ) {

        alert("Para registrar una venta al crédito debes identificar al cliente.");
        return;

    }

    // Validar cliente para factura.
    if (tipoComprobante === "Factura") {

        if (
            !cliente ||
            cliente.tipoDocumento !== "RUC" ||
            !/^\d{11}$/.test(cliente.documento) ||
            !cliente.razonSocial
        ) {

            alert(
                "Para emitir una factura debes seleccionar un cliente " +
                "registrado con RUC de 11 dígitos y razón social."
            );

            return;

        }

    }

    // ============================================
// COMPROBAR STOCK ANTES DE REGISTRAR
// ============================================

for (const detalle of detalleTemporal) {

    const producto = productosVenta.find(
        item => item.id === detalle.productoId
    );

    const ubicacion = producto?.ubicaciones.find(
        item => item.id === detalle.ubicacionId
    );

    if (!producto || !ubicacion) {

        alert(
            `No se encontró el producto o ubicación de: ${detalle.descripcion}.`
        );

        return;

    }

    if (
        !Number.isInteger(detalle.cantidad) ||
        detalle.cantidad <= 0 ||
        detalle.cantidad > ubicacion.stock
    ) {

        alert(
            `Stock insuficiente para ${detalle.descripcion}.\n` +
            `Disponible: ${ubicacion.stock}.`
        );

        return;

    }

}

    const correlativo = obtenerCorrelativo(tipoComprobante);

    const venta = {

        id: siguienteVentaId++,

        fecha: fechaLocal(),

        fechaHora: fechaHoraActual(),

        clienteId: cliente ? cliente.id : "",

        cliente: cliente
            ? cliente.nombre
            : "Cliente general / consumidor final",

        documento: cliente ? cliente.documento : "",

        razonSocial: cliente ? cliente.razonSocial : "",

        // Empleado obtenido de la sesión simulada.
        empleadoId: empleadoSesion.id,

        empleado: empleadoSesion.nombre,

        tipoComprobante,

        serie: correlativo.serie,

        numero: correlativo.numero,

        condicion: selectorCondicion.value,

        metodo: selectorMetodo.value || "No especificado",

        observaciones: document.getElementById("venta-observaciones")
            .value.trim(),

        estado: "Registrada",

        detalles: detalleTemporal.map(detalle => ({
            ...detalle
        })),

        total: obtenerTotal(detalleTemporal)

    };

    // Descontar stock de las ubicaciones seleccionadas.
    venta.detalles.forEach(detalle => {

        const producto = productosVenta.find(
            item => item.id === detalle.productoId
        );

        const ubicacion = producto.ubicaciones.find(
            item => item.id === detalle.ubicacionId
        );

        ubicacion.stock -= detalle.cantidad;

    });

    venta.stockDescontado = true;

    ventas.unshift(venta);

    ventaSeleccionada = venta;

    cerrarModalVenta();

    renderizarVentas();

    cargarProductos();

    alert(
        `Venta registrada correctamente.\n\n` +
        `${venta.tipoComprobante}: ${venta.serie}-${venta.numero}\n` +
        `Empleado: ${venta.empleado}\n` +
        `Total: ${moneda(venta.total)}`
    );

    if (confirm("¿Deseas visualizar el comprobante?")) {
        abrirComprobante(venta);
    }

});


// ============================================
// TABLA DE VENTAS Y FILTROS
// ============================================

function renderizarVentas() {

    const busqueda = document.getElementById("buscar-venta")
        .value.trim().toLowerCase();

    const comprobante = document.getElementById("filtro-comprobante").value;

    const estado = document.getElementById("filtro-estado-venta").value;

    const fecha = document.getElementById("filtro-fecha-venta").value;

    const filtradas = ventas.filter(venta => {

        const texto = [
            venta.id,
            venta.cliente,
            venta.documento,
            venta.empleado,
            venta.serie,
            venta.numero,
            venta.tipoComprobante
        ].join(" ").toLowerCase();

        return (
            (!busqueda || texto.includes(busqueda)) &&
            (!comprobante || venta.tipoComprobante === comprobante) &&
            (!estado || venta.estado === estado) &&
            (!fecha || venta.fecha === fecha)
        );

    });

    const registradas = ventas.filter(
        venta => venta.estado === "Registrada"
    );

    document.getElementById("total-ventas").textContent =
        ventas.length;

    document.getElementById("ventas-registradas").textContent =
        registradas.length;

    document.getElementById("importe-vendido").textContent =
        moneda(
            registradas.reduce(
                (total, venta) => total + venta.total,
                0
            )
        );

    document.getElementById("texto-resultados-ventas").textContent =
        `Mostrando ${filtradas.length} de ${ventas.length} ventas`;

    if (filtradas.length === 0) {

        tablaVentas.innerHTML = `
            <tr>
                <td colspan="10" class="tabla-vacia-ventas">
                    No se encontraron ventas.
                </td>
            </tr>
        `;

        return;

    }

    tablaVentas.innerHTML = filtradas.map(venta => `

        <tr>
            <td class="venta-numero">
                ${String(venta.id).padStart(4, "0")}
            </td>

            <td>${escaparHTML(venta.fecha)}</td>

            <td>${escaparHTML(venta.cliente)}</td>

            <td>${escaparHTML(venta.empleado || "No especificado")}</td>

            <td>
                <span class="venta-comprobante">
                    ${escaparHTML(venta.tipoComprobante)}
                </span>

                <span class="venta-serie">
                    ${escaparHTML(venta.serie)}-${escaparHTML(venta.numero)}
                </span>
            </td>

            <td>${escaparHTML(venta.condicion)}</td>

            <td>${escaparHTML(venta.metodo)}</td>

            <td><strong>${moneda(venta.total)}</strong></td>

            <td>
                <span class="estado-venta ${venta.estado === "Registrada" ? "registrada" : "anulada"}">
                    ${escaparHTML(venta.estado)}
                </span>
            </td>

            <td>
                <div class="acciones-venta">

                    <button type="button"
                            class="btn-accion-venta"
                            data-ver-venta="${venta.id}"
                            title="Ver comprobante">
                        <i class="fa-solid fa-eye"></i>
                    </button>

                    <button type="button"
                            class="btn-accion-venta"
                            data-imprimir-venta="${venta.id}"
                            title="Imprimir">
                        <i class="fa-solid fa-print"></i>
                    </button>

                    ${venta.estado === "Registrada" ? `
                        <button type="button"
                                class="btn-accion-venta btn-anular-venta"
                                data-anular-venta="${venta.id}"
                                title="Anular venta">
                            <i class="fa-solid fa-ban"></i>
                        </button>
                    ` : ""}

                </div>
            </td>
        </tr>

    `).join("");

}


// ============================================
// EVENTOS DE FILTROS
// ============================================

[
    "buscar-venta",
    "filtro-comprobante",
    "filtro-estado-venta",
    "filtro-fecha-venta"
].forEach(id => {

    const control = document.getElementById(id);

    control.addEventListener("input", renderizarVentas);
    control.addEventListener("change", renderizarVentas);

});


// ============================================
// LIMPIAR FILTROS
// ============================================

document.getElementById("btn-limpiar-filtros")
    .addEventListener("click", () => {

        document.getElementById("buscar-venta").value = "";

        document.getElementById("filtro-comprobante").value = "";

        document.getElementById("filtro-estado-venta").value = "";

        document.getElementById("filtro-fecha-venta").value = "";

        renderizarVentas();

    });


// ============================================
// VISTA PREVIA DEL COMPROBANTE
// ============================================

function abrirComprobante(venta) {

    if (!venta) return;

    ventaSeleccionada = venta;

    const esFactura = venta.tipoComprobante === "Factura";

    const avisoAnulacion = venta.estado === "Anulada"
    ? `
        <div class="documento-anulado">
            <strong>VENTA ANULADA</strong>
            <p>Representación de demostración. Este comprobante corresponde a una venta anulada.</p>
        </div>
    `
    : "";

    const filas = venta.detalles.map(detalle => `

        <tr>
            <td>
                ${escaparHTML(detalle.descripcion)}
                <small>${escaparHTML(detalle.sku)}</small>
            </td>

            <td>${detalle.cantidad}</td>

            <td>${moneda(detalle.precio)}</td>

            <td>${moneda(detalle.cantidad * detalle.precio)}</td>
        </tr>

    `).join("");

    const datosComprobante = esFactura

        ? `

            <div class="documento-fiscal factura">
                ${avisoAnulacion}
                <div class="factura-cabecera">

                    <div class="factura-empresa">
                        <h2>AUTOPARTES</h2>
                        <p>Venta de repuestos automotrices</p>
                        <p>Piura - Perú</p>
                    </div>

                    <div class="factura-identificacion">
                        <strong>R.U.C. 20123456789</strong>
                        <h2>FACTURA</h2>
                        <strong>${escaparHTML(venta.serie)}-${escaparHTML(venta.numero)}</strong>
                    </div>

                </div>

                <div class="factura-datos-cliente">
                    <p><strong>Señor(es):</strong> ${escaparHTML(venta.razonSocial)}</p>
                    <p><strong>RUC:</strong> ${escaparHTML(venta.documento)}</p>
                    <p><strong>Fecha de emisión:</strong> ${escaparHTML(venta.fecha)}</p>
                    <p><strong>Condición de pago:</strong> ${escaparHTML(venta.condicion)}</p>
                </div>

                <table class="documento-tabla">
                    <thead>
                        <tr>
                            <th>Cantidad</th>
                            <th>Descripción</th>
                            <th>V. unitario</th>
                            <th>Importe</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${venta.detalles.map(detalle => `

                            <tr>
                                <td>${detalle.cantidad}</td>

                                <td>
                                    ${escaparHTML(detalle.descripcion)}
                                    <small>${escaparHTML(detalle.sku)}</small>
                                </td>

                                <td>${moneda(detalle.precio)}</td>

                                <td>${moneda(detalle.cantidad * detalle.precio)}</td>
                            </tr>

                        `).join("")}
                    </tbody>
                </table>

                <div class="factura-totales">
                    <p>
                        <span>Importe total</span>
                        <strong>${moneda(venta.total)}</strong>
                    </p>

                    <p>
                        <span>IGV incluido (referencial)</span>
                        <strong>${moneda(venta.total * 18 / 118)}</strong>
                    </p>

                    <p class="total-final">
                        <span>TOTAL A PAGAR</span>
                        <strong>${moneda(venta.total)}</strong>
                    </p>
                </div>

                <p class="documento-aviso">
                    REPRESENTACIÓN DE DEMOSTRACIÓN. NO VÁLIDA COMO FACTURA ELECTRÓNICA.
                </p>

            </div>

        `

        : `

            <div class="documento-fiscal boleta">
                ${avisoAnulacion}
                <div class="boleta-cabecera">
                    <h2>AUTOPARTES</h2>
                    <p>Venta de repuestos automotrices</p>
                    <p>Piura - Perú</p>

                    <div class="boleta-identificacion">
                        <strong>R.U.C. 20123456789</strong>
                        <h2>BOLETA DE VENTA</h2>
                        <strong>${escaparHTML(venta.serie)}-${escaparHTML(venta.numero)}</strong>
                    </div>
                </div>

                <div class="boleta-datos">
                    <p><strong>Fecha:</strong> ${escaparHTML(venta.fecha)}</p>
                    <p><strong>Cliente:</strong> ${escaparHTML(venta.cliente)}</p>

                    ${venta.documento
                        ? `<p><strong>Documento:</strong> ${escaparHTML(venta.documento)}</p>`
                        : ""
                    }

                    <p><strong>Condición:</strong> ${escaparHTML(venta.condicion)}</p>
                    <p><strong>Vendedor:</strong> ${escaparHTML(venta.empleado || "No especificado")}</p>
                </div>

                <table class="documento-tabla">
                    <thead>
                        <tr>
                            <th>Descripción</th>
                            <th>Cant.</th>
                            <th>P. unitario</th>
                            <th>Importe</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${filas}
                    </tbody>
                </table>

                <div class="boleta-total">
                    <span>IMPORTE TOTAL</span>
                    <strong>${moneda(venta.total)}</strong>
                </div>

                <div class="boleta-pie">
                    <p>Gracias por su preferencia.</p>
                    <p>Conserve este documento.</p>
                </div>

                <p class="documento-aviso">
                    REPRESENTACIÓN DE DEMOSTRACIÓN. NO VÁLIDA COMO BOLETA ELECTRÓNICA.
                </p>

            </div>

        `;

    document.getElementById("contenido-comprobante").innerHTML =
        datosComprobante;

    modalComprobante.hidden = false;

    document.body.style.overflow = "hidden";

}


// ============================================
// EVENTOS DE LA TABLA
// ============================================

tablaVentas.addEventListener("click", evento => {

    const ver = evento.target.closest("[data-ver-venta]");

    const imprimir = evento.target.closest("[data-imprimir-venta]");

    const anular = evento.target.closest("[data-anular-venta]");

    if (ver) {

        const venta = ventas.find(
            item => item.id === Number(ver.dataset.verVenta)
        );

        if (venta) abrirComprobante(venta);

    }

    if (imprimir) {

        const venta = ventas.find(
            item => item.id === Number(imprimir.dataset.imprimirVenta)
        );

        if (venta) abrirComprobante(venta);

    }

    if (anular) {

        anularVenta(anular.dataset.anularVenta);

    }

});


// ============================================
// CERRAR COMPROBANTE
// ============================================

function cerrarComprobante() {

    modalComprobante.hidden = true;

    document.body.style.overflow = "";

}


document.getElementById("cerrar-modal-comprobante")
    .addEventListener("click", cerrarComprobante);

document.getElementById("cerrar-vista-comprobante")
    .addEventListener("click", cerrarComprobante);


modalComprobante.addEventListener("click", evento => {

    if (evento.target === modalComprobante) {
        cerrarComprobante();
    }

});


// ============================================
// IMPRIMIR
// ============================================

document.getElementById("btn-imprimir-comprobante")
    .addEventListener("click", () => {

        if (!ventaSeleccionada) {

            alert("No hay un comprobante seleccionado.");
            return;

        }

        window.print();

    });

    // ============================================
// ANULAR VENTA
// ============================================

function anularVenta(id) {

    const venta = ventas.find(
        item => item.id === Number(id)
    );

    // Verificar que exista la venta.
    if (!venta) {
        alert("No se encontró la venta seleccionada.");
        return;
    }

    // Evitar anular una venta más de una vez.
    if (venta.estado !== "Registrada") {
        alert("Esta venta ya se encuentra anulada.");
        return;
    }

    // Diferenciar ventas nuevas de ventas precargadas.
    const mensajeStock = venta.stockDescontado
        ? "Se restaurarán las cantidades vendidas en sus ubicaciones originales."
        : "Esta venta pertenece a los datos iniciales de demostración. Como no descontó stock, el inventario no cambiará.";

    const confirmar = confirm(
        `¿Estás seguro de anular esta venta?\n\n` +

        `Venta: ${String(venta.id).padStart(4, "0")}\n` +

        `Comprobante: ${venta.tipoComprobante} ` +
        `${venta.serie}-${venta.numero}\n` +

        `Cliente: ${venta.cliente}\n` +

        `Empleado: ${venta.empleado}\n` +

        `Total: ${moneda(venta.total)}\n\n` +

        `${mensajeStock}\n\n` +

        `La anulación no representa un reembolso de dinero.`
    );

    if (!confirmar) return;


    // ========================================
    // VALIDAR UBICACIONES ANTES DE RESTAURAR
    // ========================================

    if (venta.stockDescontado) {

        const ubicacionesRestaurar = [];

        for (const detalle of venta.detalles) {

            const producto = productosVenta.find(
                item => item.id === detalle.productoId
            );

            const ubicacion = producto?.ubicaciones.find(
                item => item.id === detalle.ubicacionId
            );

            if (!producto || !ubicacion) {

                alert(
                    `No se pudo restaurar el stock.\n\n` +
                    `No se encontró el producto o la ubicación de:\n` +
                    `${detalle.descripcion}\n\n` +
                    `La venta permanece registrada.`
                );

                return;
            }

            ubicacionesRestaurar.push({
                ubicacion,
                cantidad: detalle.cantidad
            });

        }


        // ====================================
        // RESTAURAR STOCK
        // ====================================

        ubicacionesRestaurar.forEach(item => {

            item.ubicacion.stock += item.cantidad;

        });

        // Evitar una segunda restauración.
        venta.stockDescontado = false;

    }


    // ========================================
    // ACTUALIZAR ESTADO DE LA VENTA
    // ========================================

    venta.estado = "Anulada";


    // ========================================
    // ACTUALIZAR INTERFAZ
    // ========================================

    renderizarVentas();

    cargarProductos();

    // Actualizar ubicaciones si existe un producto seleccionado.
    cargarUbicaciones();


    alert(
        `La venta ${String(venta.id).padStart(4, "0")} ` +
        `ha sido anulada correctamente.\n\n` +

        (venta.stockDescontado === false
            ? "El inventario se ha actualizado según corresponda.\n\n"
            : "") +

        "La anulación no representa un reembolso de dinero."
    );

}


// ============================================
// CERRAR MODALES CON ESCAPE
// ============================================

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {

        if (!modalClienteVenta.hidden) {

            cerrarModalCliente();
            return;

        }

        if (!modalComprobante.hidden) {

            cerrarComprobante();
            return;

        }

        if (!modalVenta.hidden) {

            cerrarModalVenta();

        }

    }

});


// ============================================
// INICIALIZACIÓN
// ============================================

function inicializarModuloVentas() {

    cargarVentasIniciales();

    modalVenta.hidden = true;
    modalClienteVenta.hidden = true;
    modalComprobante.hidden = true;

    cargarClientes();
    cargarCondiciones();
    cargarMetodosPago();
    cargarProductos();
    cargarUbicaciones();

    renderizarDetalleTemporal();

    renderizarVentas();

    console.log("Ventas precargadas:", ventas.length);
    console.log("Empleado con sesión iniciada:", empleadoSesion.nombre);
    console.log("Módulo de ventas cargado correctamente.");

}

document.addEventListener("DOMContentLoaded", inicializarModuloVentas);
