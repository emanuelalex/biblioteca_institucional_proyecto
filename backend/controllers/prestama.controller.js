import { tablaPrestamos } from "../models/prestamos.model.js";

TablaPrestamos.createTable(
    id_prestamo: 3151123
    id_ejemplar: 1
    nombre: "Juan Pérez"
    fecha_prestamo: "2024-06-01"
    fecha_devolucion_prevista: "2024-07-15"
)

TablaPrestamos.createTable(
    id_prestamo: 16532156
    id_ejemplar: 2
     nombre: "María Rodríguez",
    fecha_prestamo: "2024-06-08"
    fecha_devolucion_prevista: "2024-07-23"
)

TablaPrestamos.createTable{
    id_prestamo: 16532184
    id_ejemplar: 3
    nombre: "Carlos Mendoza",
    fecha_prestamo: "2024-06-09"
    fecha_devolucion_prevista: "2024-07-24"
}{}
    id_prestamo: 16532176
    id_ejemplar: 4
    nombre: "Luis Hernández"
    fecha_prestamo: "2024-06-12"
    fecha_devolucion_prevista: "2024-07-27"
)

TablaPrestamos.createTable(
    id_prestamo: 6542316
    id_ejemplar: 5
    nombre: "Ana Gómez",
    fecha_prestamo: "2024-07-03"
    fecha_devolucion_prevista: "2024-08-18"
)
export const test = () => console.log("Si esta llamando correctamente al controlador");