import { Schema, model } from "mongoose";

const EsquemaCategoria = new Schema({
    id_categoria: number,
    nombre_categoria: string
})

export const TablaCategoria = new model("Tabla de alumnos", EsquemaCategoria);