// ============================================
// COMPATIBILIDADES DEMOSTRATIVAS
// No existe conexión con una base de datos.
// Los IDs corresponden a los productos y vehículos
// de ejemplo compartidos para el prototipo.
// ============================================

const productos = [
 {id:1,sku:"FIL-001",descripcion:"Filtro de aceite",marca:"Bosch"},
 {id:2,sku:"PAS-002",descripcion:"Pastillas de freno delanteras",marca:"Brembo"},
 {id:3,sku:"BUJ-003",descripcion:"Bujía de encendido",marca:"NGK"},
 {id:4,sku:"FIL-004",descripcion:"Filtro de aire del motor",marca:"Mann-Filter"},
 {id:5,sku:"BAT-005",descripcion:"Batería automotriz 12V",marca:"Bosch"},
 {id:6,sku:"LUB-006",descripcion:"Aceite de motor 1 litro",marca:"Mobil"},
 {id:7,sku:"PAS-007",descripcion:"Pastillas de freno traseras",marca:"Brembo"},
 {id:8,sku:"FIL-008",descripcion:"Filtro de combustible",marca:"Mann-Filter"},
 {id:9,sku:"LUB-009",descripcion:"Aceite de motor 5W-30 4 litros",marca:"Mobil"},
 {id:10,sku:"BAT-010",descripcion:"Batería automotriz 12V 55Ah",marca:"Bosch"},
 {id:11,sku:"BUJ-011",descripcion:"Juego de bujías de encendido",marca:"NGK"},
 {id:12,sku:"LUM-012",descripcion:"Foco halógeno H4",marca:"Philips"},
 {id:13,sku:"LIM-013",descripcion:"Plumillas limpiaparabrisas",marca:"Bosch"},
 {id:14,sku:"PAS-014",descripcion:"Disco de freno delantero",marca:"Brembo"},
 {id:15,sku:"FIL-015",descripcion:"Filtro de aire acondicionado",marca:"Mann-Filter"},
 {id:16,sku:"REF-016",descripcion:"Refrigerante para radiador 1 litro",marca:"Mobil"},
 {id:17,sku:"ALT-017",descripcion:"Alternador automotriz",marca:"Bosch"},
 {id:18,sku:"AMO-018",descripcion:"Amortiguador delantero",marca:"Monroe"},
 {id:19,sku:"ROD-019",descripcion:"Rodamiento de rueda",marca:"SKF"},
 {id:20,sku:"COR-020",descripcion:"Correa de distribución",marca:"Gates"}
];

const vehiculos = [
 {id:1,marca:"Toyota",modelo:"Hilux",anio:2022,version:"2.8 4x4 SRV",motor:"1GD-FTV 2.8 L"},
 {id:2,marca:"Toyota",modelo:"Corolla",anio:2020,version:"1.8 XEi",motor:"2ZR-FE 1.8 L"},
 {id:3,marca:"Hyundai",modelo:"Accent",anio:2019,version:"1.4 GLS",motor:"G4LC 1.4 L"},
 {id:4,marca:"Nissan",modelo:"Frontier",anio:2021,version:"2.5 4x4",motor:"YD25 2.5 L"},
 {id:5,marca:"Toyota",modelo:"Yaris",anio:2018,version:"1.3 GLi",motor:"1NR-FE 1.3 L"},
 {id:6,marca:"Kia",modelo:"Rio",anio:2020,version:"1.4 EX",motor:"G4LC 1.4 L"},
 {id:7,marca:"Hyundai",modelo:"Tucson",anio:2017,version:"2.0 GLS",motor:"G4NA 2.0 L"},
 {id:8,marca:"Chevrolet",modelo:"N300",anio:2019,version:"Max 1.2",motor:"LQ4 1.2 L"}
];

// Datos de demostración: validar siempre la aplicación exacta
// con catálogo técnico/OEM antes de usar en una operación real.
let compatibilidades = [
 {productoId:1,vehiculoId:1,observaciones:"Ejemplo demostrativo. Confirmar referencia OEM."},
 {productoId:1,vehiculoId:3,observaciones:"Ejemplo demostrativo. Verificar motor y referencia del filtro."},
 {productoId:2,vehiculoId:2,observaciones:"Aplicación ilustrativa; confirmar medidas del sistema de frenos."},
 {productoId:3,vehiculoId:3,observaciones:"Confirmar referencia de bujía según motor."},
 {productoId:4,vehiculoId:2,observaciones:"Verificar dimensiones y referencia OEM."},
 {productoId:5,vehiculoId:1,observaciones:"Verificar voltaje, capacidad y dimensiones."},
 {productoId:6,vehiculoId:2,observaciones:"Verificar viscosidad recomendada por el fabricante."},
 {productoId:7,vehiculoId:5,observaciones:"Aplicación ilustrativa; verificar sistema de frenos."},
 {productoId:8,vehiculoId:4,observaciones:"Confirmar tipo de combustible y referencia OEM."},
 {productoId:9,vehiculoId:1,observaciones:"Confirmar viscosidad y especificación requerida."},
 {productoId:10,vehiculoId:3,observaciones:"Verificar capacidad, dimensiones y terminales."},
 {productoId:11,vehiculoId:2,observaciones:"Confirmar cantidad y referencia según motor."},
 {productoId:12,vehiculoId:5,observaciones:"Verificar tipo de foco y sistema eléctrico."},
 {productoId:13,vehiculoId:2,observaciones:"Verificar longitud y tipo de acople."},
 {productoId:14,vehiculoId:2,observaciones:"Confirmar diámetro y especificaciones del disco."},
 {productoId:15,vehiculoId:3,observaciones:"Comprobar dimensiones y referencia del filtro."},
 {productoId:16,vehiculoId:1,observaciones:"Usar el refrigerante recomendado por el fabricante."},
 {productoId:17,vehiculoId:3,observaciones:"Verificar amperaje y conexiones."},
 {productoId:18,vehiculoId:5,observaciones:"Confirmar lado de instalación y aplicación."},
 {productoId:19,vehiculoId:2,observaciones:"Verificar medidas y referencia del rodamiento."},
 {productoId:20,vehiculoId:1,observaciones:"Confirmar referencia de correa según motor."}
];

const tabla = document.getElementById("tabla-compatibilidades");
const buscar = document.getElementById("buscar-compatibilidad");
const filtroProducto = document.getElementById("filtro-producto");
const filtroMarcaVehiculo = document.getElementById("filtro-marca-vehiculo");
const modal = document.getElementById("modal-compatibilidad");
const formulario = document.getElementById("form-compatibilidad");

function escaparHTML(valor) {
 return String(valor ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 })[c]);
}
function obtenerProducto(id) { return productos.find(p => p.id === Number(id)); }
function obtenerVehiculo(id) { return vehiculos.find(v => v.id === Number(id)); }
function nombreVehiculo(v) {
 return `${v.marca} ${v.modelo} ${v.anio}${v.version ? " · " + v.version : ""}`;
}
function llenarSelectores() {
 const productoActual = filtroProducto.value;
 const marcaActual = filtroMarcaVehiculo.value;
 filtroProducto.innerHTML = '<option value="">Todos los productos</option>' +
  productos.map(p => `<option value="${p.id}">${escaparHTML(p.sku)} — ${escaparHTML(p.descripcion)}</option>`).join("");
 filtroMarcaVehiculo.innerHTML = '<option value="">Todas las marcas</option>' +
  [...new Set(vehiculos.map(v => v.marca))].sort((a,b) => a.localeCompare(b,"es"))
   .map(m => `<option value="${escaparHTML(m)}">${escaparHTML(m)}</option>`).join("");
 if (productos.some(p => String(p.id) === productoActual)) filtroProducto.value = productoActual;
 if (vehiculos.some(v => v.marca === marcaActual)) filtroMarcaVehiculo.value = marcaActual;

 const productoModal = document.getElementById("compatibilidad-producto");
 const vehiculoModal = document.getElementById("compatibilidad-vehiculo");
 const productoElegido = productoModal.value;
 const vehiculoElegido = vehiculoModal.value;
 productoModal.innerHTML = '<option value="">Selecciona un producto</option>' +
  productos.map(p => `<option value="${p.id}">${escaparHTML(p.sku)} — ${escaparHTML(p.descripcion)} (${escaparHTML(p.marca)})</option>`).join("");
 vehiculoModal.innerHTML = '<option value="">Selecciona un vehículo</option>' +
  vehiculos.map(v => `<option value="${v.id}">${escaparHTML(nombreVehiculo(v))} · ${escaparHTML(v.motor)}</option>`).join("");
 if (productos.some(p => String(p.id) === productoElegido)) productoModal.value = productoElegido;
 if (vehiculos.some(v => String(v.id) === vehiculoElegido)) vehiculoModal.value = vehiculoElegido;
}
function actualizarResumen() {
 document.getElementById("total-registros").textContent = compatibilidades.length;
 document.getElementById("total-productos").textContent = new Set(compatibilidades.map(c => c.productoId)).size;
 document.getElementById("total-vehiculos").textContent = new Set(compatibilidades.map(c => c.vehiculoId)).size;
}
function renderizarCompatibilidades() {
 const texto = buscar.value.trim().toLocaleLowerCase("es");
 const productoFiltro = filtroProducto.value;
 const marcaFiltro = filtroMarcaVehiculo.value;
 const filtradas = compatibilidades.map((c, indice) => ({...c, indice}))
  .filter(c => {
   const p = obtenerProducto(c.productoId);
   const v = obtenerVehiculo(c.vehiculoId);
   if (!p || !v) return false;
   const contenido = [p.sku,p.descripcion,p.marca,v.marca,v.modelo,v.anio,v.version,v.motor,c.observaciones].join(" ").toLocaleLowerCase("es");
   return contenido.includes(texto) &&
    (!productoFiltro || c.productoId === Number(productoFiltro)) &&
    (!marcaFiltro || v.marca === marcaFiltro);
  });
 document.getElementById("texto-resultados").textContent = `Mostrando ${filtradas.length} de ${compatibilidades.length} compatibilidades`;
 tabla.innerHTML = filtradas.length ? filtradas.map(c => {
  const p = obtenerProducto(c.productoId);
  const v = obtenerVehiculo(c.vehiculoId);
  return `<tr>
   <td><span class="nombre-registro">${escaparHTML(p.sku)}</span><span class="dato-secundario">${escaparHTML(p.marca)}</span></td>
   <td>${escaparHTML(p.descripcion)}</td>
   <td><span class="nombre-registro">${escaparHTML(v.marca)} ${escaparHTML(v.modelo)}</span><span class="dato-secundario">${v.anio} · ${escaparHTML(v.version || "Sin versión")} · ${escaparHTML(v.motor || "Sin motor")}</span></td>
   <td>${escaparHTML(c.observaciones || "Sin observaciones")}</td>
   <td><div class="acciones-catalogo">
    <button type="button" class="btn-accion" data-accion="editar" data-indice="${c.indice}" title="Editar" aria-label="Editar compatibilidad"><i class="fa-solid fa-pen"></i></button>
    <button type="button" class="btn-accion eliminar" data-accion="eliminar" data-indice="${c.indice}" title="Desactivar" aria-label="Desactivar compatibilidad"><i class="fa-solid fa-ban"></i></button>
   </div></td>
  </tr>`;
 }).join("") : '<tr><td colspan="5" class="tabla-vacia"><i class="fa-solid fa-link"></i> No se encontraron compatibilidades.</td></tr>';
 actualizarResumen();
}
function abrirModal() {
 modal.hidden = false;
 document.body.style.overflow = "hidden";
 document.getElementById("compatibilidad-producto").focus();
}
function cerrarModal() {
 modal.hidden = true;
 document.body.style.overflow = "";
 formulario.reset();
 document.getElementById("compatibilidad-indice").value = "";
}
document.getElementById("btn-nueva-compatibilidad").addEventListener("click", () => {
 formulario.reset();
 document.getElementById("compatibilidad-indice").value = "";
 document.getElementById("titulo-modal").textContent = "Nueva compatibilidad";
 abrirModal();
});
function editarCompatibilidad(indice) {
 const c = compatibilidades[indice];
 if (!c) return;
 document.getElementById("compatibilidad-indice").value = indice;
 document.getElementById("compatibilidad-producto").value = c.productoId;
 document.getElementById("compatibilidad-vehiculo").value = c.vehiculoId;
 document.getElementById("compatibilidad-observaciones").value = c.observaciones || "";
 document.getElementById("titulo-modal").textContent = "Editar compatibilidad";
 abrirModal();
}
tabla.addEventListener("click", evento => {
 const boton = evento.target.closest("button[data-accion]");
 if (!boton) return;
 const indice = Number(boton.dataset.indice);
 if (boton.dataset.accion === "editar") editarCompatibilidad(indice);
 if (boton.dataset.accion === "eliminar") {
  const c = compatibilidades[indice];
  if (!c) return;
  const p = obtenerProducto(c.productoId);
  const v = obtenerVehiculo(c.vehiculoId);
  if (confirm(`¿Eliminar la compatibilidad entre ${p.sku} y ${nombreVehiculo(v)}?`)) {
   compatibilidades.splice(indice, 1);
   renderizarCompatibilidades();
  }
 }
});
formulario.addEventListener("submit", evento => {
 evento.preventDefault();
 const indiceTexto = document.getElementById("compatibilidad-indice").value;
 const productoId = Number(document.getElementById("compatibilidad-producto").value);
 const vehiculoId = Number(document.getElementById("compatibilidad-vehiculo").value);
 const observaciones = document.getElementById("compatibilidad-observaciones").value.trim();
 if (!productoId || !vehiculoId) return alert("Selecciona un producto y un vehículo.");
 const duplicada = compatibilidades.some((c, i) =>
  c.productoId === productoId && c.vehiculoId === vehiculoId && String(i) !== indiceTexto
 );
 if (duplicada) return alert("Este producto ya está relacionado con ese vehículo.");
 const registro = {productoId, vehiculoId, observaciones};
 if (indiceTexto !== "") compatibilidades[Number(indiceTexto)] = registro;
 else compatibilidades.push(registro);
 llenarSelectores();
 renderizarCompatibilidades();
 cerrarModal();
});
[buscar,filtroProducto,filtroMarcaVehiculo].forEach(control => {
 control.addEventListener("input", renderizarCompatibilidades);
 control.addEventListener("change", renderizarCompatibilidades);
});
document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
 buscar.value = "";
 filtroProducto.value = "";
 filtroMarcaVehiculo.value = "";
 renderizarCompatibilidades();
});
document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);
document.getElementById("btn-cancelar-modal").addEventListener("click", cerrarModal);
modal.addEventListener("click", e => { if (e.target === modal) cerrarModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) cerrarModal(); });

llenarSelectores();
renderizarCompatibilidades();