# Motor de análisis de ventas (v0.2)

Programa en JavaScript (Node.js) que analiza un listado de ventas (fija o aleatoria con n ventas)de **Café Origen** y responde preguntas del negocio: cuánto se vendió, dónde, qué productos funcionan mejor, quiénes son los clientes recurrentes y cuál fue la mejor semana. Está pensado para que la gerencia pueda ejecutarlo y leer el reporte sin abrir el código.

## ¿Qué es una venta?

Cada venta es un objeto con esta estructura:

```javascript
{
    id: 12,
    fecha: "2026-09-06",
    cliente: "C08",
    producto: "Origen Nariño 250 g",
    ciudad: "Bogotá",
    cantidad: 3,
    precio: 26000
}
```

El valor de una venta es `cantidad * precio`.

## Requisitos

- Node.js (cualquier versión reciente).
- No necesita instalar paquetes: no tiene dependencias.

## Cómo ejecutarlo

Desde la carpeta del proyecto:

```bash
node src/reporte.js (cantidad de ventas si deseas generar n cantidad de ventas aleatoriamente)
```

## ¿Qué preguntas responde?

### Resumen general

| Pregunta | Función |
| --- | --- |
| ¿Cuánto se vendió en total? | `totalVendido` |
| ¿Cuántas unidades se vendieron? | `unidadesVendidas` |
| ¿Cuál fue la venta más grande? | `ventaMayorM` |
| ¿Cuál es el ticket promedio por venta? | `ticketPromedio` |

### Ciudades

| Pregunta | Función |
| --- | --- |
| ¿Cuánto se vendió en una ciudad? | `ventasPorCiudad(ventas, ciudad)` |
| ¿Cuánto se vendió en cada ciudad? | `totalCiudadUnaPasada` |
| ¿Cuál es el producto estrella de cada ciudad? | `productoEstrellaPorCiudad` |

### Productos

| Pregunta | Función |
| --- | --- |
| ¿Cuántas unidades se vendieron de cada producto? | `unidadesPorProducto` |
| ¿Cuáles son los 3 productos que más dinero generan? | `topProductosPorvalor(ventas, 3)` |
| ¿Qué dos productos suman exactamente un valor dado (combo de regalo)? | `comboRegaloMap` |
| ¿Cuáles son los dos productos que más se acercan a un presupuesto sin pasarse? | `parMasCercano` |

### Clientes

| Pregunta | Función |
| --- | --- |
| ¿Qué clientes compraron más de una vez? | `clientesRecurrentesSet` |
| ¿Cuántas compras hizo cada cliente recurrente? | `comprasPorClientes` |
| ¿Cuál es el primer cliente que compró una sola vez? | `primerClienteUnico` |

### Por fecha

| Pregunta | Función |
| --- | --- |
| ¿Qué ventas hubo en una fecha? | `ventasDelDia(ventas, "2026-09-06")` |
| ¿Cuál fue la mejor semana (7 días seguidos con más ventas)? | `mejorSemana` |

## Estructura del proyecto

```text
src/
├── analitica.js       
├── catalogo.js        
├── datos.js           
├── explorar.js        
├── generador.js       
├── instrumentadas.js  
├── medir.js           
├── optimizadas.js     
├── recurrentes.js     
├── reporte.js         
├── totalCiudad.js     
└── verificar.js       
bitacora.md            
RENDIMIENTO.md         
README.md
```

## Documentación relacionada

- [`bitacora.md`](bitacora.md): cómo se construyó el motor, minireto por minireto.
- [`RENDIMIENTO.md`](RENDIMIENTO.md): qué tan rápido es cada función, qué riesgos tiene con muchos datos y cómo optimizarlo.

## Versión

- **v1.0:** clientes recurrentes con `Set` y `Map`, producto estrella por ciudad, combo de regalo, mejor semana y documentación de rendimiento.
- **v0.1:** primera entrega.
