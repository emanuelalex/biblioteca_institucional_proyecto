import { Schema, model } from 'mongoose';

const EsquemaEjemplares = new Schema({
    id_ejemplar: { type: String, unique: true },
    id_libro: { type: String, required: true }, // Referencia al libro
    estado: { type: String, default: 'Disponible' } // Ej: Disponible, Prestado, Mantenimiento
});

export const TablaEjemplares = new model("Ejemplares", EsquemaEjemplares);