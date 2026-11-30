const { ventas } = require('./datos')

const { 
    totalVendido,
    totalVendidoM,
    ventasPorCiudad,
    ventasPorCiudadM,
    unidadesVendidas,
    ticketPromedio,
    unidadesVendidasM,
    ventaMayorM,
    totalPorCiudad,
    unidadesPorProducto,
    ventasDelDia,
    topProductosPorvalor
} = require('./analitica')

function verificarFunciones(funcionUno, funcionDos){
    if(funcionUno === funcionDos) console.log("Ok")
    else console.log("Diferente");
    
}

verificarFunciones(totalVendido(ventas), totalVendidoM);
verificarFunciones(unidadesVendidas(ventas), unidadesVendidasM);
verificarFunciones(ventasPorCiudad(ventas, "medellin"), ventasPorCiudadM(ventas, "Medellin"));