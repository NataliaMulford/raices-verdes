const botonMenu = document.getElementById("menu-toggle");
const menu = document.querySelector(".menu");

botonMenu.addEventListener("click", () => {
    menu.classList.toggle("activo");
});

document.querySelectorAll(".menu a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        menu.classList.remove("activo");

    });

});

const botonArriba = document.getElementById("btn-arriba");

if (botonArriba) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            botonArriba.style.opacity = "1";
            botonArriba.style.pointerEvents = "auto";

        } else {

            botonArriba.style.opacity = "0";
            botonArriba.style.pointerEvents = "none";

        }

    });

}