const { ventas } = require("./datos");

const valorVenta = (venta) => {
    if(!venta) return 0;
    return venta.cantidad * venta.precio;
};

const totalVendido = (ventas) => {
    if(!ventas.length) return 0
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
};

const unidadesVendidas = (ventas) => {
    if(!ventas.length) return 0
    let total = 0;
    for (const venta of ventas) {
        total += venta.cantidad;
    }
    return total;
};

const ventaMayor = (ventas) => {
    if(!ventas.length) return 0
    let mayor = 0;
    for (const venta of ventas) {
        const valorActual = valorVenta(venta);
        if (valorActual > mayor) {
            mayor = valorActual;
        }
    }
    return mayor;
};

const ticketPromedio = (ventas) => {
    if(!ventas.length) return 0
    let total = 0;
    let ventasValidas = 0
    for (const venta of ventas) {
        if(venta.cantidad > 0){
            total += valorVenta(venta)
            ventasValidas++
        }
    }

    if (ventasValidas === 0) {
        return 0;
    }
    return Math.floor(total / ventasValidas);
};

const normalizarPalabra = (palabra) => {
    const limpia = palabra
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (limpia === "") {
        return "";
    }
    return limpia[0].toUpperCase() + limpia.slice(1).toLowerCase();
};

const ventasPorCiudad = (ventas, ciudad) => {
    if(!ventas.length) return 0
    let cantidadVentas = 0;
    const ciudadNor = normalizarPalabra(ciudad);
    for (const venta of ventas) {
        const ventaNor = normalizarPalabra(venta.ciudad);
        if (ventaNor == ciudadNor) {
            cantidadVentas += valorVenta(venta);
        }
    }
    return cantidadVentas;
};

const totalVendidoM = ventas.reduce(
    (acc, venta) => (acc += valorVenta(venta)),
    0,
);

const unidadesVendidasM = ventas.reduce(
    (acc, venta) => (acc += venta.cantidad),
    0,
);

const ventasPorCiudadM = (ventas, ciudad) => {
    if(!ventas.length) return 0;
    return ventas
        .filter(
            (venta) => normalizarPalabra(venta.ciudad) === normalizarPalabra(ciudad),
        )
        .reduce((acc, venta) => acc + valorVenta(venta), 0);
};

const totalPorCiudad = ventas.reduce((acc, venta) => {
    const ciudadNormalizada = normalizarPalabra(venta.ciudad);
    if (!(ciudadNormalizada in acc)) {
        acc[ciudadNormalizada] = 0;
    }
    acc[ciudadNormalizada] += valorVenta(venta);
    return acc;
}, {});

const unidadesPorProducto = ventas.reduce((acc, venta) => {
    const prodNormalizado = normalizarPalabra(venta.producto)
    if (!(prodNormalizado in acc)) {
        acc[prodNormalizado] = 0;
    }
    acc[prodNormalizado] += venta.cantidad;
    return acc;
}, {});

const topProductosPorvalor = (ventas, k = 3) => {
    return Object.entries(
        ventas.reduce((acc, venta) => {
            if (!(normalizarPalabra(venta.producto) in acc)) {
                acc[normalizarPalabra(venta.producto)] = 0;
            }
            acc[normalizarPalabra(venta.producto)] += valorVenta(venta);
            return acc;
        }, {}),
        )
        .sort((a, b) => b[1] - a[1])
        .slice(0, k);
};

function ventaMayorM(ventas) {
    let mayor = 0;
    return ventas.reduce((acc, venta) => {
        if (valorVenta(venta) > mayor) {
            mayor = valorVenta(venta);
            acc = venta;
        }
        return acc;
    }, {});
}

const ventasDelDia = (ventas, fecha) => {
    return ventas.reduce((acc, venta) => {
        if (fecha === venta.fecha) {
            acc.push(venta);
        }
        return acc;
    }, []);
};

module.exports = {
    valorVenta,
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventaMayor,
    ventaMayorM,
    ticketPromedio,
    ventasPorCiudad,
    totalPorCiudad,
    ventasPorCiudadM,
    unidadesPorProducto,
    topProductosPorvalor,
    ventasDelDia,
    normalizarPalabra,
};