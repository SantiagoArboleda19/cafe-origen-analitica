const { ventas: ventasOriginales } = require('./datos')
const { ventasDiarias,
        productoEstrellaPorCiudad,
        comboRegaloMap,
        primerClienteUnico,
        mejorSemana
 } = require('./optimizadas')
const { productos } = require('./catalogo')
const { comprasPorClientes } = require('./medir')
const { generarVentas } = require('./generador')

const { 
    totalVendidoM,
    ticketPromedio,
    unidadesVendidasM,
    ventaMayorM,
    totalPorCiudad,
    unidadesPorProducto,
    ventasDelDia,
    topProductosPorvalor
} = require('./analitica')

const ventasGeneradas = generarVentas(100);

const argumento = process.argv[2];

let ventas;

if (argumento === undefined) {
    ventas = ventasOriginales;
    console.log("--- REPORTE CON DATOS ORIGINALES ---");
} else {
    const cantidad = Number(argumento);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.log("Error: ingresa una cantidad entera mayor que cero.");
        process.exit(1);
    }

    ventas = generarVentas(cantidad);
    console.log(`--- REPORTE CON ${cantidad} VENTAS GENERADAS ---`);
}

console.time("Tiempo version 0.1");
console.log("--- VERSION 0.1 ---");

console.log("--- Venta mayor ---");
console.log(ventaMayorM(ventas));

console.log("--- Total vendido ---");
console.log(totalVendidoM.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }));

console.log("--- Unidades vendidas ---");
console.log(unidadesVendidasM);

console.log("--- Ticket promedio ---");
console.log(ticketPromedio(ventas).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }));

console.log("--- Total por ciudad ---");
console.log(totalPorCiudad);

console.log("--- Unidades por producto ---");
console.log(unidadesPorProducto);

console.log("--- Top 3 productos por valor ---");
console.log(topProductosPorvalor(ventas, 3));

console.log("--- Ventas del dia---");
console.log(ventasDelDia(ventas, "2026-09-06"));
console.timeEnd("Tiempo version 0.1");

console.time("Tiempo version 1.0");
console.log("--- VERSION 1.0 ---");

// 1. Clientes recurrentes
console.log("--- Clientes recurrentes ---");
console.log(comprasPorClientes(ventas));

// 2. Producto estrella por ciudad
console.log("--- Producto estrella por ciudad ---");
console.log(productoEstrellaPorCiudad(ventas));

// 3. Combo de regalo sugerido
console.log("--- Combo de regalo sugerido ---");
console.log(comboRegaloMap(productos, 87000));

// 4. Cliente para cupón
console.log("--- Cliente para cupón ---");
console.log(primerClienteUnico(ventas));

// 5. Mejor semana
console.log("--- Mejor semana ---");
console.log(mejorSemana(ventasDiarias, 7));
console.timeEnd("Tiempo version 1.0");
