const { ventas } = require('./datos');
const { generarVentas } = require('./generador');

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}
const ventasGeneradas = generarVentas(30);
console.log(clientesRecurrentes(ventasGeneradas));

function tiempos(tamanios, funcion){
    for (const tamanio of tamanios) {
        console.time();
        funcion(generarVentas(tamanio));
        console.timeEnd();
    }   
}

//console.log(tiempos([1000, 2000, 4000, 8000, 16000], clientesRecurrentes));