import { TablaCategoria } from "../Models/categoria.model.js";

TablaCategoria.create({
    id_categoria: 1,
    nombre_categoria: "aventura"
},{
    id_categoria: 2,
    nombre_categoria: "fantasia"
},{
    id_categoria: 3,
    nombre_categoria: "bibliografica"
},{
    id_categoria: 4,
    nombre_categoria: "ciencia"
},{
    id_categoria: 5,
    nombre_categoria: "terror"
}
)

export const test = (() => console.log("Si se esta llamando al controlador de categorias "))