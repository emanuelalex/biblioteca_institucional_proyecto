import { Schema, model } from "mongoose";

const EsquemaEditorial = new Schema({
    id_editorial: number,
    nombre_editorial: string,
    ciudad: string
})

export const TablaEditorial = new model("Tabla de editorial", EsquemaCategoria);