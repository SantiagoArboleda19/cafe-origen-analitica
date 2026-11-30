const { ventas } = require('./datos');
const { normalizarPalabra, valorVenta } = require('./analitica')
const { generarVentas } = require('./generador');

function totalCiudadCadena(ventas, ciudad)  {
    const ciudadNor = normalizarPalabra(ciudad)
    return ventas
    .map(venta => { return {...venta, ciudad: normalizarPalabra(venta.ciudad) } })
    .filter(venta => venta.ciudad === ciudadNor)
    .map(venta => valorVenta(venta))
    .reduce((acc, venta) => acc += venta, 0)
}

function totalCiudadUnaPasada(ventas, ciudad){
    let total = 0;
    const ciudadNor = normalizarPalabra(ciudad);
    for (const venta of ventas) {
        const ventaNor = normalizarPalabra(venta.ciudad);
        const ciudadesIguales = ciudadNor === ventaNor
        if(ciudadesIguales){
            total += valorVenta(venta);
        }
    }
    return total
}
const ventasGeneradas = generarVentas(10000)

for (let i = 1; i <= 3; i++) {
    console.time("Tiempo" + i);
    totalCiudadCadena(ventasGeneradas, "medellin"); 
    console.timeEnd("Tiempo" + i);
}



console.log(totalCiudadUnaPasada(ventasGeneradas, "medellin"));
