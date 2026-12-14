
// Elemento principal de visualización.
const previewArea = document.querySelector("#image");

// Mensaje original de la galería.
const originalMessage =
    "Selecciona o enfoca una fotografía para visualizarla.";

// Función para mostrar una fotografía.
function upDate(previewPic) {

    console.log("Mostrando fotografía seleccionada.");

    const description = previewPic.getAttribute("alt");
    const source = previewPic.getAttribute("src");

    console.log("Descripción:", description);
    console.log("Dirección:", source);

    previewArea.textContent = description;
    previewArea.setAttribute("aria-label", description);
    previewArea.style.backgroundImage = `url("${previewPic.src}")`;
}

// Función para restaurar la vista inicial.
function unDo() {

    console.log("Restableciendo la galería.");

    previewArea.style.backgroundImage = "url('')";
    previewArea.textContent = originalMessage;
    previewArea.setAttribute("aria-label", originalMessage);
}

// Agregar tabindex automáticamente.
function addTabIndex() {

    console.log("Preparando las figuras para navegación con teclado.");

    const figures = document.querySelectorAll(".gallery figure");

    for (let index = 0; index < figures.length; index++) {

        figures[index].setAttribute("tabindex", "0");
    }
}

// Ejecutar cuando se cargue la página.
window.addEventListener("load", addTabIndex);

// Configurar eventos interactivos.
document.addEventListener("DOMContentLoaded", () => {

    const pictures = document.querySelectorAll(".preview");

    pictures.forEach((picture) => {

        const parentFigure = picture.closest("figure");

        picture.addEventListener("mouseover", () => {
            upDate(picture);
        });

        picture.addEventListener("mouseleave", () => {
            unDo();
        });

        parentFigure.addEventListener("focus", () => {
            upDate(picture);
        });

        parentFigure.addEventListener("blur", () => {
            unDo();
        });
    });
});
