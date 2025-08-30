console.log("Hola Mundo!")

let bPosicion = document.querySelector("#posicion");
let contenedorLibros = document.querySelector(".container-libro");
let divLibro1 = document.querySelector(".div-libro-1");
let divLibro2 = document.querySelector(".div-libro-2");
let divLibro3 = document.querySelector(".div-libro-3");

let bTitulo = document.querySelector("#btitulo");
let titulo = document.querySelector("#titulo");

bPosicion.addEventListener("click", function(){

    contenedorLibros.style.flexDirection = "column";
    divLibro1.style.width = "100%";
    divLibro2.style.width = "100%";
    divLibro3.style.width = "100%";
})

bTitulo.addEventListener("click", function(){

    titulo.innerHTML = "HTML & CSS: Curso práctico avanzado";
})

let bColor = document.querySelector("#bColor");
let tLibro1 = document.querySelector(".titulo-libro-1");
let tLibro2 = document.querySelector(".titulo-libro-2");
let tLibro3 = document.querySelector(".titulo-libro-3");
let texto1 = document.querySelector(".texto-1");
let texto2 = document.querySelector(".texto-2");
let texto3 = document.querySelector(".texto-3");

bColor.addEventListener("click", function(){

    tLibro1.style.color = "blue";
    tLibro2.style.color = "red";
    tLibro3.style.color = "yellow";
    texto1.style.color = "blue";
    texto2.style.color = "red";
    texto3.style.color = "yellow";
})

let bImg = document.querySelector("#bImg");
let imagen = document.querySelector(".imagen")

bImg.addEventListener("click", function(){

    imagen.style.display = "block";
})

