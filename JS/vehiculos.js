//============================================
// VEHÍCULOS DEMOSTRATIVOS
// Sin conexión con una base de datos.
// ============================================

let vehiculos = [
    { id: 1, marca: "Toyota", modelo: "Hilux", anio: 2022, version: "2.8 4x4 SRV", motor: "1GD-FTV 2.8 L", observaciones: "Pickup de uso particular y comercial.", estado: "Activo" },
    { id: 2, marca: "Toyota", modelo: "Corolla", anio: 2020, version: "1.8 XEi", motor: "2ZR-FE 1.8 L", observaciones: "", estado: "Activo" },
    { id: 3, marca: "Hyundai", modelo: "Accent", anio: 2019, version: "1.4 GLS", motor: "G4LC 1.4 L", observaciones: "", estado: "Activo" },
    { id: 4, marca: "Nissan", modelo: "Frontier", anio: 2021, version: "2.5 4x4", motor: "YD25 2.5 L", observaciones: "Versión diésel.", estado: "Activo" },
    { id: 5, marca: "Toyota", modelo: "Yaris", anio: 2018, version: "1.3 GLi", motor: "1NR-FE 1.3 L", observaciones: "", estado: "Activo" },
    { id: 6, marca: "Kia", modelo: "Rio", anio: 2020, version: "1.4 EX", motor: "G4LC 1.4 L", observaciones: "", estado: "Activo" },
    { id: 7, marca: "Hyundai", modelo: "Tucson", anio: 2017, version: "2.0 GLS", motor: "G4NA 2.0 L", observaciones: "", estado: "Activo" },
    { id: 8, marca: "Chevrolet", modelo: "N300", anio: 2019, version: "Max 1.2", motor: "LQ4 1.2 L", observaciones: "Vehículo comercial ligero.", estado: "Inactivo" }
];

let siguienteId = 9;

const tabla = document.getElementById("tabla-vehiculos");
const buscar = document.getElementById("buscar-vehiculo");
const filtroMarca = document.getElementById("filtro-marca");
const filtroAnio = document.getElementById("filtro-anio");
const filtroEstado = document.getElementById("filtro-estado");
const modal = document.getElementById("modal-vehiculo");
const formulario = document.getElementById("form-vehiculo");

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

function actualizarResumen() {
    document.getElementById("total-registros").textContent = vehiculos.length;
    document.getElementById("total-activos").textContent = vehiculos.filter(v => v.estado === "Activo").length;
    document.getElementById("total-inactivos").textContent = vehiculos.filter(v => v.estado === "Inactivo").length;
}

function actualizarOpcionesFiltros() {
    const marcaSeleccionada = filtroMarca.value;
    const anioSeleccionado = filtroAnio.value;
    const marcas = [...new Set(vehiculos.map(v => v.marca))].sort((a, b) => a.localeCompare(b, "es"));
    const anios = [...new Set(vehiculos.map(v => v.anio))].sort((a, b) => b - a);

    filtroMarca.innerHTML = '<option value="">Todas las marcas</option>' +
        marcas.map(marca => `<option value="${escaparHTML(marca)}">${escaparHTML(marca)}</option>`).join("");

    filtroAnio.innerHTML = '<option value="">Todos los años</option>' +
        anios.map(anio => `<option value="${anio}">${anio}</option>`).join("");

    if (marcas.includes(marcaSeleccionada)) filtroMarca.value = marcaSeleccionada;
    if (anios.includes(Number(anioSeleccionado))) filtroAnio.value = anioSeleccionado;
}

function renderizarVehiculos() {
    const texto = buscar.value.trim().toLocaleLowerCase("es");
    const marca = filtroMarca.value;
    const anio = filtroAnio.value;
    const estado = filtroEstado.value;

    const filtrados = vehiculos.filter(v => {
        const contenido = [v.marca, v.modelo, v.anio, v.version, v.motor, v.observaciones]
            .join(" ").toLocaleLowerCase("es");

        return contenido.includes(texto) &&
            (!marca || v.marca === marca) &&
            (!anio || String(v.anio) === anio) &&
            (!estado || v.estado === estado);
    });

    document.getElementById("texto-resultados").textContent =
        `Mostrando ${filtrados.length} de ${vehiculos.length} vehículos`;

    tabla.innerHTML = filtrados.length ? filtrados.map(v => `
        <tr>
            <td>${String(v.id).padStart(3, "0")}</td>
            <td><span class="nombre-registro">${escaparHTML(v.marca)}</span></td>
            <td>${escaparHTML(v.modelo)}</td>
            <td>${v.anio}</td>
            <td>${escaparHTML(v.version || "—")}</td>
            <td>${escaparHTML(v.motor || "—")}</td>
            <td><span class="badge-estado ${v.estado === "Activo" ? "activo" : "inactivo"}">${v.estado}</span></td>
            <td>
                <div class="acciones-catalogo">
                    <button type="button" class="btn-accion" data-accion="editar" data-id="${v.id}" title="Editar" aria-label="Editar vehículo">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="btn-accion estado" data-accion="estado" data-id="${v.id}" title="${v.estado === "Activo" ? "Desactivar" : "Reactivar"}" aria-label="${v.estado === "Activo" ? "Desactivar" : "Reactivar"} vehículo">
                        <i class="fa-solid ${v.estado === "Activo" ? "fa-ban" : "fa-rotate-left"}"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join("") : `
        <tr><td colspan="8" class="tabla-vacia"><i class="fa-solid fa-car"></i> No se encontraron vehículos.</td></tr>
    `;

    actualizarResumen();
}

function abrirModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("vehiculo-marca").focus();
}

function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    formulario.reset();
    document.getElementById("vehiculo-id").value = "";
}

document.getElementById("btn-nuevo-vehiculo").addEventListener("click", () => {
    formulario.reset();
    document.getElementById("vehiculo-id").value = "";
    document.getElementById("vehiculo-estado").value = "Activo";
    document.getElementById("titulo-modal").textContent = "Nuevo vehículo";
    abrirModal();
});

function editarVehiculo(id) {
    const vehiculo = vehiculos.find(v => v.id === id);
    if (!vehiculo) return;

    document.getElementById("vehiculo-id").value = vehiculo.id;
    document.getElementById("vehiculo-marca").value = vehiculo.marca;
    document.getElementById("vehiculo-modelo").value = vehiculo.modelo;
    document.getElementById("vehiculo-anio").value = vehiculo.anio;
    document.getElementById("vehiculo-version").value = vehiculo.version || "";
    document.getElementById("vehiculo-motor").value = vehiculo.motor || "";
    document.getElementById("vehiculo-observaciones").value = vehiculo.observaciones || "";
    document.getElementById("vehiculo-estado").value = vehiculo.estado;
    document.getElementById("titulo-modal").textContent = "Editar vehículo";
    abrirModal();
}

tabla.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;

    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "editar") {
        editarVehiculo(id);
    }

    if (boton.dataset.accion === "estado") {
        const vehiculo = vehiculos.find(v => v.id === id);
        if (!vehiculo) return;

        const nuevoEstado = vehiculo.estado === "Activo" ? "Inactivo" : "Activo";
        const accion = nuevoEstado === "Activo" ? "reactivar" : "desactivar";

        if (confirm(`¿Deseas ${accion} el vehículo ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.anio})?`)) {
            vehiculo.estado = nuevoEstado;
            renderizarVehiculos();
        }
    }
});

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const id = Number(document.getElementById("vehiculo-id").value);
    const marca = document.getElementById("vehiculo-marca").value.trim();
    const modelo = document.getElementById("vehiculo-modelo").value.trim();
    const anio = Number(document.getElementById("vehiculo-anio").value);
    const version = document.getElementById("vehiculo-version").value.trim();
    const motor = document.getElementById("vehiculo-motor").value.trim();
    const observaciones = document.getElementById("vehiculo-observaciones").value.trim();
    const estado = document.getElementById("vehiculo-estado").value;

    if (!marca || !modelo || !anio) {
        alert("Completa la marca, el modelo y el año del vehículo.");
        return;
    }

    if (anio < 1950 || anio > 2100) {
        alert("Ingresa un año válido entre 1950 y 2100.");
        return;
    }

    const duplicado = vehiculos.some(v =>
        v.marca.toLocaleLowerCase("es") === marca.toLocaleLowerCase("es") &&
        v.modelo.toLocaleLowerCase("es") === modelo.toLocaleLowerCase("es") &&
        v.anio === anio &&
        (v.version || "").toLocaleLowerCase("es") === version.toLocaleLowerCase("es") &&
        v.id !== id
    );

    if (duplicado) {
        alert("Ya existe un registro con esa marca, modelo, año y versión.");
        return;
    }

    const datos = { marca, modelo, anio, version, motor, observaciones, estado };

    if (id) {
        const vehiculo = vehiculos.find(v => v.id === id);
        if (!vehiculo) return;
        Object.assign(vehiculo, datos);
    } else {
        vehiculos.push({ id: siguienteId++, ...datos });
    }

    actualizarOpcionesFiltros();
    renderizarVehiculos();
    cerrarModal();
});

[buscar, filtroMarca, filtroAnio, filtroEstado].forEach(control => {
    control.addEventListener("input", renderizarVehiculos);
    control.addEventListener("change", renderizarVehiculos);
});

document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
    buscar.value = "";
    filtroMarca.value = "";
    filtroAnio.value = "";
    filtroEstado.value = "";
    renderizarVehiculos();
});

document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);
document.getElementById("btn-cancelar-modal").addEventListener("click", cerrarModal);
modal.addEventListener("click", evento => {
    if (evento.target === modal) cerrarModal();
});
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !modal.hidden) cerrarModal();
});

actualizarOpcionesFiltros();
renderizarVehiculos();