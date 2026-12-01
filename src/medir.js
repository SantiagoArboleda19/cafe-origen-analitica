const { generarVentas } = require('./generador');
const { normalizarPalabra, valorVenta } = require('./analitica');
const { clientesRecurrentes } = require('./recurrentes');

const ventasGeneradas = generarVentas(50)

function clientesRecurrentesSet(ventas) {
    const clientesVistos = new Set();
    const clientesRecurrentes = new Set();
    for (const venta of ventas) {
        if(clientesVistos.has(venta.cliente)) clientesRecurrentes.add(venta.cliente);
        else clientesVistos.add(venta.cliente);
    }
    return [...clientesRecurrentes].sort((a, b) => a.slice(1) - b.slice(1));
}

function comprasPorClientes(ventas) {
    const comprasCliente = new Map();
    for (const venta of ventas) {
        comprasCliente.set(venta.cliente, (comprasCliente.get(venta.cliente) || 0) + 1);
    }
    const recurrentes = [];
    for (const [cliente, cantidad] of comprasCliente) {
        if (cantidad > 1) recurrentes.push(cliente);
    }
    return recurrentes.sort((a, b) => a.slice(1) - b.slice(1));
}

//console.log(clientesRecurrentes(ventasGeneradas).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))));
//console.log(clientesRecurrentesSet(ventasGeneradas));
//console.log(comprasPorClientes(ventasGeneradas));

function tiemposSet(tamanios){
    for (const tamanio of tamanios) {
        console.time();
        clientesRecurrentesSet(generarVentas(tamanio));
        console.timeEnd();
    }
}
function tiemposMap(tamanios){
    for (const tamanio of tamanios) {
        console.time();
        comprasPorClientes(generarVentas(tamanio));
        console.timeEnd();
    }
}
function tiemposOriginal(tamanios){
    for (const tamanio of tamanios) {
        console.time();
        clientesRecurrentes(generarVentas(tamanio));
        console.timeEnd();
    }
}

module.exports = { clientesRecurrentes, comprasPorClientes }