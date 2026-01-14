
// Imagem personagem 
const upload = document.getElementById("uploadImagem");
const preview = document.getElementById("previewImagem");
const label = document.querySelector(".imagem-label");

upload.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function () {
            preview.src = reader.result;
            preview.style.display = "block";
            label.style.display = "none";
        };

        reader.readAsDataURL(file);
    }
});
