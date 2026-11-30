
document.addEventListener("DOMContentLoaded", function () {

    const contenedor = document.getElementById("layout-app");

    if (!contenedor) return;

    contenedor.innerHTML = `
        <aside class="menu-lateral" id="menu-lateral">

            <div class="menu-marca">
                <img
                    src="IMG/Logo AVERAGE MYPE AHHH.png"
                    alt="Logo AutoPartes"
                >

                <div class="menu-marca-texto">
                    <strong>AutoPartes</strong>
                    <span>Sistema de inventario</span>
                </div>
            </div>

            <nav class="menu-navegacion">

                <span class="menu-seccion">PRINCIPAL</span>

                <a href="inicio.html" data-page="inicio.html">
                    <span class="menu-icono">⌂</span>
                    <span class="menu-texto">Inicio</span>
                </a>

                <span class="menu-seccion">GESTIÓN</span>

                <a href="productos.html" data-page="productos.html">
                    <span class="menu-icono">▦</span>
                    <span class="menu-texto">Productos</span>
                </a>

                <a href="ventas.html" data-page="ventas.html">
                    <span class="menu-icono">▤</span>
                    <span class="menu-texto">Ventas</span>
                </a>

                <a href="compras.html" data-page="compras.html">
                    <span class="menu-icono">⇄</span>
                    <span class="menu-texto">Compras</span>
                </a>

                <a href="clientes.html" data-page="clientes.html">
                    <span class="menu-icono">♙</span>
                    <span class="menu-texto">Clientes</span>
                </a>

                <a href="proveedores.html" data-page="proveedores.html">
                    <span class="menu-icono">♧</span>
                    <span class="menu-texto">Proveedores</span>
                </a>

                <span class="menu-seccion">CONTROL</span>

                <a href="movimientos.html" data-page="movimientos.html">
                    <span class="menu-icono">⇅</span>
                    <span class="menu-texto">Movimientos</span>
                </a>

                <a href="empleados.html" data-page="empleados.html">
                    <span class="menu-icono">♙</span>
                    <span class="menu-texto">Empleados</span>
                </a>

            </nav>

            <div class="menu-pie">
                <span class="menu-pie-indicador"></span>
                <span class="menu-texto">Sistema operativo</span>
            </div>

        </aside>

        <div class="zona-principal">

            <header class="barra-superior">

                <button
                    type="button"
                    class="btn-menu"
                    id="btn-menu"
                    aria-label="Contraer menú"
                    aria-expanded="true"
                >☰</button>

                <div class="barra-titulo">
                    <span class="barra-subtitulo">PANEL DE CONTROL</span>
                    <h1 id="titulo-pagina">Inicio</h1>
                </div>

                <div class="barra-derecha">
                    <div class="usuario-info">
                        <span class="usuario-avatar">A</span>
                        <div>
                            <strong>Administrador</strong>
                            <span>Empleado</span>
                        </div>
                    </div>
                </div>

            </header>

            <main class="contenido-pagina" id="contenido-pagina">
            </main>

        </div>
    `;

    // Detectar la página actual.
    const pagina = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase() || "inicio.html";

    const titulos = {
        "inicio.html": "Inicio",
        "productos.html": "Productos",
        "ventas.html": "Ventas",
        "compras.html": "Compras",
        "clientes.html": "Clientes",
        "proveedores.html": "Proveedores",
        "movimientos.html": "Movimientos",
        "empleados.html": "Empleados"
    };

    document.getElementById("titulo-pagina").textContent =
        titulos[pagina] || "Panel de control";

    const enlaceActivo = document.querySelector(
        `.menu-navegacion a[data-page="${pagina}"]`
    );

    if (enlaceActivo) {
        enlaceActivo.classList.add("activo");
    }

    // Contraer o expandir el menú lateral.
    const botonMenu = document.getElementById("btn-menu");

    botonMenu.addEventListener("click", function () {
        const contraido = document.body.classList.toggle(
            "menu-contraido"
        );

        botonMenu.setAttribute("aria-expanded", String(!contraido));

        botonMenu.setAttribute(
            "aria-label",
            contraido ? "Expandir menú" : "Contraer menú"
        );
    });

});
