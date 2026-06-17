import {model,Schema} from "mongoose";

const schemabiblioteca = new schema({
    id_prestamo: number,
    id_ejemplar: number,
    nombre: string,
    fecha_salida: Date,
    fecha_devolucion_prevista: Date
}); 
export const biblioteca_tabla = model("funciona bien el modelo",schemabiblioteca)
//hola migue saludos