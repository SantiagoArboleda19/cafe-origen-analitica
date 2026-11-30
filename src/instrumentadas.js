const { generarVentas } = require('./generador');
const { valorVenta, normalizarPalabra } = require('./analitica');

function totalVendidoI(ventas, c) {
    return ventas.reduce((acc, venta) => {
    c.v++
    return acc += valorVenta(venta);
}, 0);
}

function ventaMayorI(ventas, c) {
    let mayor = 0;
    return ventas.reduce((acc, venta) => {
        c.v++
        c.c++
        if (valorVenta(venta) > mayor) { 
            mayor = valorVenta(venta); 
            acc = venta;
        }
    return acc
    }, {})
}

function totalPorCiudadI(ventas, c) {
    return ventas.reduce((acc, venta) => {
    c.v++
    c.c++
    if (!(normalizarPalabra(venta.ciudad) in acc)){
        acc[normalizarPalabra(venta.ciudad)] = 0;
    }
    acc[normalizarPalabra(venta.ciudad)] += valorVenta(venta)
    return acc
}, {})
}

const generadorContadores = () => ({v: 0, c: 0})

function primeraVenta(ventas, c) {
    const venta = ventas[0];
    c.v++
    return venta
} 

function orquestador(tamanios){

        return tamanios.map((n) => {
        const ventasOrquestador = generarVentas(n)
        let c0 = generadorContadores();
        let c1 = generadorContadores(); 
        let c2 = generadorContadores(); 
        let c3 = generadorContadores(); 
        
        primeraVenta(ventasOrquestador, c0);
        totalVendidoI(ventasOrquestador, c1);
        ventaMayorI(ventasOrquestador, c2);
        totalPorCiudadI(ventasOrquestador, c3);
        
        return {
            entrada: n,
            zero: c0,
            one: c1,
            two: c2,
            three: c3
        }
    })
}

console.log(orquestador([100]));
