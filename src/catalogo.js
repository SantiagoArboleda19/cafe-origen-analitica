const { normalizarPalabra } = require('./analitica');
const { generarVentas } = require('./generador');

const productos = [
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Filtros de papel x100", precio: 18000 },
    { producto: "Taza de cerámica", precio: 35000 },
    { producto: "Origen Huila 1 kg", precio: 79000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 },
];

function comboRegalo(catalogo, valor) {
    const recomendaciones = [];
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio == valor) {
                return {
                    productoUno: catalogo[i].producto,
                    productoDos: catalogo[j].producto,
                };
            }
        }
    }
    return null;
}

/*
Implementa productoEstrellaPorCiudad(ventas) con conteo de frecuencias: un Map por ciudad que cuente las apariciones de cada producto, y devuelve el más frecuente de cada ciudad.
*/


module.exports = { productos };