const { normalizarPalabra } = require('./analitica');
const { ventas } = require('./datos');

const PRODUCTOS = ventas
    .map(venta => {
    return { "producto": venta.producto, "precio": venta.precio}})
    .reduce((acc, venta) => {
    if(acc.some(p => p.producto === venta.producto)){
        return acc
    }
    acc.push(venta)
    return acc}, []);


const CIUDAD = ventas
    .map((venta) => normalizarPalabra(venta.ciudad))
    .reduce((acc, ciudad) => {
        if(acc.some(p => p === ciudad)) return acc
        acc.push(ciudad)
        return acc
    }, []);

const CLIENTES = ventas
    .map((venta) => venta.cliente)
    .reduce((acc, cliente) => {
        if(acc.some(p => p === cliente)) return acc
        acc.push(cliente)
        return acc
    }, []);

const numeroAlAzar = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const fechaAzar = () => 
    `20${String(numeroAlAzar(25, 27))}-${String(numeroAlAzar(1, 12)).padStart(2, '0')}-${String(numeroAlAzar(1, 30)).padStart(2, '0')}`;

const generarVentas = (n) => {
    let generado = [];
    for (let i = 0; i < n; i++) {
        const prod = PRODUCTOS[numeroAlAzar(0, PRODUCTOS.length - 1)];
        generado.push(
            {
                id: i+1,
                fecha: fechaAzar(),
                cliente: `C${String(numeroAlAzar(1, Math.floor(n/3)))}`,
                producto: prod.producto,
                ciudad: CIUDAD[numeroAlAzar(0, CIUDAD.length - 1)],
                cantidad: numeroAlAzar(1, 5),
                precio: prod.precio
            }
        )
    }
    return generado;
}

module.exports = { generarVentas, numeroAlAzar }