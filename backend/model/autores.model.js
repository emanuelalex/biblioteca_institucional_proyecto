import {Schema, model} from 'mongoose';

const EsquemaAutores = new Schema({
    Id_Autor: Number,
    Nombre: String,
    Apellido: String,
    Nacionalidad: String
});
    

export const TablaAutores = new model("Tabla de alumnos reprobados", EsquemaAutores);