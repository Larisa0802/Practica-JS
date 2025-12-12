  elementos = ["elem1", "elem2", "elem3", "elem4", "elem5", "elem6", "elem7", "elem8", "elem9", "elem10"]

    /* 1. */
    function mostrarArray(){
        let resultado = "";
        for(let i = 0; i < elementos.length; i++){
            resultado += elementos[i] + "\n";
        }

        return resultado;
    }

    console.log(mostrarArray());


    /* 2. */
    console.log(elementos.push("elem11"));
    console.log(elementos);

    /* 3. */
    console.log(elementos.push("elem12", "elem13"));
    console.log(elementos);

    /* 4. */
    console.log(elementos.unshift("elem0"));
    console.log(elementos);

    /* 5. */
    console.log(elementos.slice(0,1));

    /* 6. */
    console.log(elementos.splice(11, 3));
    console.log(elementos);

    /* 7. */
    array_cortado = elementos.slice(4, 8);
    console.log(array_cortado);

    /* 8. */
    function arrayMayus(){
        elementos_MYCLS = []

        for(let i = 0; i < elementos.length; i++){
            elementos_MYCLS[i] = elementos[i].toUpperCase();
        }
        return elementos_MYCLS;
    }

    console.log(arrayMayus());