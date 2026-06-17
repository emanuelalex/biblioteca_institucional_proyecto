import { Schema, model } from 'mongoose';

const EsquemaUsuarios = new Schema({
    nombre: String,
    email: { type: String, unique: true },
    telefono: String,
    fecha_registro: { type: Date, default: Date.now }
});

export const TablaUsuarios = new model("Usuarios", EsquemaUsuarios);