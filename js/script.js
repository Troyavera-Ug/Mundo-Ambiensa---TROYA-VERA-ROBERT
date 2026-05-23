function cambiarTema(){
    document.body.classList.toggle("dark");
}

const casas = [
    { src: "img/Casa-1-1p.jpg", etiqueta: "Villa Victoria | Casa de 1 Planta" },
    { src: "img/Casa-2-1p.jpg", etiqueta: "Villa Serena | Casa de 1 Planta" },
    { src: "img/Casa-3-2p.jpg", etiqueta: "Residencial Alteza | Casa de 2 Plantas" },
    { src: "img/Casa-4-2p.jpg", etiqueta: "Residencial Nogal | Casa de 2 Plantas" }
];

let indice = 0;

function actualizarSlider() {
    const img = document.getElementById("imagenSlider");
    const etiqueta = document.getElementById("sliderEtiqueta");
    const dots = document.querySelectorAll(".dot");

    if (!img) return;

    img.style.opacity = "0";
    setTimeout(() => {
        img.src = casas[indice].src;
        if (etiqueta) etiqueta.textContent = casas[indice].etiqueta;
        img.style.opacity = "1";
    }, 200);

    dots.forEach((d, i) => d.classList.toggle("activo", i === indice));
}

function siguienteImagen(){
    indice = (indice + 1) % casas.length;
    actualizarSlider();
}

function anteriorImagen(){
    indice = (indice - 1 + casas.length) % casas.length;
    actualizarSlider();
}

// Crear dots
const dotsContainer = document.getElementById("sliderDots");
if (dotsContainer) {
    casas.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        if (i === 0) dot.classList.add("activo");
        dot.onclick = () => { indice = i; actualizarSlider(); };
        dotsContainer.appendChild(dot);
    });
}

// Formulario contacto
const formulario = document.getElementById("formularioContacto");

if(formulario){
    formulario.addEventListener("submit", function(e){
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const mensaje = document.getElementById("mensaje").value;

        if(nombre === "" || correo === "" || mensaje === ""){
            document.getElementById("mensajeValidacion").innerHTML = "Todos los campos son obligatorios";
            document.getElementById("mensajeValidacion").style.color = "red";
        } else {
            document.getElementById("mensajeValidacion").innerHTML = "Formulario enviado correctamente";
            document.getElementById("mensajeValidacion").style.color = "green";
            formulario.reset();
        }
    });
}