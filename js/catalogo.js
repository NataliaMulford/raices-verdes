//=====================================
// BUSCADOR DE PRODUCTOS
//=====================================

const buscador = document.querySelector(".buscador input");
const categorias = document.querySelector(".buscador select");
const productos = document.querySelectorAll(".producto");

function filtrarProductos() {

    const texto = buscador.value.toLowerCase().trim();
    const categoria = categorias.value.toLowerCase();

    productos.forEach(producto => {

        const nombre = producto.querySelector("h3").textContent.toLowerCase();
        const descripcion = producto.querySelector("p").textContent.toLowerCase();

        let coincideTexto =
            nombre.includes(texto) ||
            descripcion.includes(texto);

        let coincideCategoria = true;

        if (categoria !== "todas las categorías") {

            coincideCategoria =
                descripcion.includes(categoria) ||
                nombre.includes(categoria);

        }

        if (coincideTexto && coincideCategoria) {

            producto.style.display = "block";

        } else {

            producto.style.display = "none";

        }

    });

}

buscador.addEventListener("keyup", filtrarProductos);

categorias.addEventListener("change", filtrarProductos);