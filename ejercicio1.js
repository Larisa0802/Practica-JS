    
    let arrayMaterias = {
    fisica: [ "Berni", "Flabio", "Cofla", "Julio", "Manuel", "Jorge"],
    programacion: [ "Berni", "Flabio", "Esteban", "Julio", "Manuel", "Jorge"],
    logica: [ "Emilio", "Flabio", "Esteban", "Julio"],
    quimica: [ "Emilio", "Flabio", "Esteban", "Julio", "Manuel", "Andres", "Cofla",]}

    function mostrarInfo(materia){
        if(!arrayMaterias[materia]){
            return 'La materia "${materia}" no existe';
        }else{
            let datos = arrayMaterias[materia];
            let profesor = datos[0]; 
            let alumnos = datos.slice(1);

            return {
                materia: materia, profesor: profesor, alumnos: alumnos
            }
        }
    }

    console.log(mostrarInfo("logica"));

    /*
    PRUEBA: 
    console.log(mostrarInfo("fisica"));
    console.log(mostrarInfo("programacion"));
    console.log(mostrarInfo("quimica"));
    */
