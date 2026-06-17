import {model,Schema} from "mongoose";

const schemabiblioteca = new schema({
    id_libro : Number,
    titulo:String,
    isbn :String,
    id_editorial: Number,
    id_categoria :Number

}); 
export const biblioteca_tabla = model("si se creo el schema",schemabiblioteca);