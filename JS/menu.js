
document.addEventListener("DOMContentLoaded", function () {

    const botonMenu = document.getElementById("btn-menu");
    const menuLateral = document.getElementById("menu-lateral");
    const gruposMenu = document.querySelectorAll(".menu-grupo");

    // CONTRAER Y EXPANDIR EL MENÚ LATERAL
    if (botonMenu) {
        botonMenu.addEventListener("click", function () {

            document.body.classList.toggle("menu-contraido");

            const expandido =
                !document.body.classList.contains("menu-contraido");

            botonMenu.setAttribute("aria-expanded", expandido);
        });
    }

    // POSICIONAR LOS SUBMENÚS A LA DERECHA DE CADA BOTÓN
    function posicionarSubmenu(grupo) {
        const enlace = grupo.querySelector(".menu-enlace-submenu");
        const submenu = grupo.querySelector(".menu-subopciones");

        if (!enlace || !submenu) return;

        const posicion = enlace.getBoundingClientRect();

        submenu.style.top = posicion.top + "px";
        submenu.style.left = posicion.right + "px";
    }

    // ACTUALIZAR LA POSICIÓN AL PASAR EL CURSOR
    gruposMenu.forEach(function (grupo) {

        const submenu = grupo.querySelector(".menu-subopciones");

        if (!submenu) return;

        grupo.addEventListener("mouseenter", function () {
            posicionarSubmenu(grupo);
        });

        grupo.addEventListener("focusin", function () {
            posicionarSubmenu(grupo);
        });
    });

    // REPOSICIONAR LOS SUBMENÚS AL CAMBIAR EL TAMAÑO DE LA VENTANA
    window.addEventListener("resize", function () {
        gruposMenu.forEach(function (grupo) {
            posicionarSubmenu(grupo);
        });
    });

    // ACTUALIZAR POSICIONES AL DESPLAZARSE POR EL MENÚ
    if (menuLateral) {
        menuLateral.addEventListener("scroll", function () {
            gruposMenu.forEach(function (grupo) {
                const submenu = grupo.querySelector(".menu-subopciones");

                if (submenu && submenu.matches(":hover")) {
                    posicionarSubmenu(grupo);
                }
            });
        }, true);
    }

    // MARCAR LA PÁGINA ACTUAL Y SU MENÚ PRINCIPAL
    const paginaActual = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    document.querySelectorAll(".menu-enlace, .submenu-enlace").forEach(function (enlace) {
        enlace.classList.remove("activo", "contenedor-activo");
    });

    document.querySelectorAll(".menu-enlace, .submenu-enlace").forEach(function (enlace) {
        const destino = enlace.getAttribute("href");

        if (!destino || destino.toLowerCase() !== paginaActual) {
            return;
        }

        // Marcar la página actual
        enlace.classList.add("activo");

        // Si pertenece a un submenú, marcar también su principal
        const grupo = enlace.closest(".menu-grupo");

        if (grupo && enlace.classList.contains("submenu-enlace")) {
            const principal = grupo.querySelector(".menu-enlace-submenu");

            if (principal) {
                principal.classList.add("contenedor-activo");
            }
        }
    });

});
