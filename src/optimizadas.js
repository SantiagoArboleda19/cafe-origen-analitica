    const { numeroAlAzar } = require('./generador');
    const { normalizarPalabra } = require('./analitica');

    const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

    function mejorSemanaBruta(dias, k){
        if(dias.length < k) return null;

        let maximo = 0;
        let dia = {};
        for (let i = 0; i <= dias.length - k; i++) {
            let suma = 0;
            for (let j = i; j < i + k; j++) {
                suma += dias[j];
            }    
            if(suma > maximo) {
            maximo = suma;
            dia = { indice: i, valor: dias[i] }
            }
        }
        return { maximo, ...dia}
    }

    function mejorSemana(dias, k){
        if(dias.length < k) return null;

        let suma = 0;
        for (let i = 0; i < k; i++) {
            suma += dias[i];
        }
        let maximo = suma;
        let dia = { indice: 0, valor: dias[0] };
        for (let i = k; i < dias.length; i++) {
            suma = suma + dias[i] - dias[i - k];
            if (suma > maximo) {
                maximo = suma;
                dia = { indice: i - k + 1, valor: dias[i - k + 1]};
            }
        }
        return { maximo, ...dia}
    }

    function comboRegaloMap(catalogo, valor) {
        const map = new Map();
        let complemento = 0;
        for (const item of catalogo) {
            complemento = valor - item.precio;
            if (map.has(complemento))
                return { productoUno: item.producto, productoDos: map.get(complemento) };
            map.set(item.precio, item.producto);
        }
        return null;
    }

    function crearMaps() {
        return new Map();
    }

    function productoEstrellaPorCiudad(ventas) {
        const mapCiudades = crearMaps();

        for (const venta of ventas) {
            const ciudad = normalizarPalabra(venta.ciudad)
            if (!mapCiudades.has(ciudad)) mapCiudades.set(ciudad, crearMaps());
            const conteo = mapCiudades.get(ciudad);
            conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
        }

        let masApariciones = [];
        for (const [ciudad, valor] of mapCiudades) {
            const [producto, cantidad] = ([...valor].sort((a, b) => b[1] - a[1])[0]);
            masApariciones.push({
                ciudad,
                producto,
                cantidad
            });
        }
        return masApariciones;
    }

    function primerClienteUnico(ventas) {
        const map = crearMaps();
        for (const venta of ventas) {
            map.set(venta.cliente, (map.get(venta.cliente) || 0) + 1);
        }
        for (const [clave, valor] of map) {
            if (valor === 1) return clave;
        }
        return null;
    }

    function parMasCercano(precios, presupuesto) {
        const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
        if (ordenados.length < 2 || ordenados[0].precio + ordenados[1].precio > presupuesto) return null;

        let izq = 0, der = precios.length - 1;
        let precioFinal = 0;
        let productos = {productoUno: {producto: null, precio: 0 }, productoDos: { producto: null, precio: 0}}

        while(izq < der){
            const suma = ordenados[izq].precio + ordenados[der].precio;
            if((suma) > presupuesto) der--;
            else {
                if((suma) > precioFinal){
                    precioFinal = suma;
                    productos = {productoUno: {producto: ordenados[izq].producto, precio: ordenados[izq].precio }, productoDos: {producto: ordenados[der].producto, precio: ordenados[der].precio}}
                }
                izq++
            }
        }
        return productos
    }

    function generarNumeros(n){
        const numeros = [];
        for (let i = 0; i < n; i++) {
            numeros.push(numeroAlAzar(300, 999))
        }
        return numeros
    } 

module.exports = { ventasDiarias, productoEstrellaPorCiudad, comboRegaloMap,
                   primerClienteUnico, mejorSemana, mejorSemanaBruta, parMasCercano };
