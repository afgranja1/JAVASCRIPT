
function upDate(previewPic) {
    console.log("Evento mouseover detectado");

    const imageContainer = document.querySelector("#image");

    const description = previewPic.getAttribute("alt");
    const imageSource = previewPic.getAttribute("src");

    console.log("Descripción:", description);
    console.log("URL:", imageSource);

    imageContainer.textContent = description;
    imageContainer.style.backgroundImage = `url("${imageSource}")`;
}

function unDo() {
    console.log("Evento mouseout detectado");

    const imageContainer = document.querySelector("#image");

    imageContainer.style.backgroundImage = "none";
    imageContainer.textContent =
        "Hover over an image below to display here.";
}
