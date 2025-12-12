let zonadatos;
/* EJERCICIO 3: */
var datos = new Array();

function comenzar(){
    zonadatos = document.getElementById("zonadatos");
    let archivos = document.getElementById("archivos");
    archivos.addEventListener("change", PerformanceMeasure, false);
}

function procesar(e){
    let archivos = e.target.files;
    let mi_archivo = archivos[0];
    let lector = new FileReader();
    lector.readAsText(mi_archivo);
    lector.addEventListener("load", mostrar_en_web, false);
}

function mostrar_en_web(e){
    let resultado = e.target.result;
    zonadatos.innerHTML = resultado;
}

/* EJERCICIO 3: */
function mostrar_en_webArray(e){
   let resultado = e.target.result; 
   datos = resultado.split('\n');
   console.log(datos);
   zonadatos.innerHTML = datos.join("<br>");
}

window.addEventListener("load", comenzar, false);