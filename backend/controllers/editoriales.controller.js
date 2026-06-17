import { TablaEditorial } from "../Models/editoriales.model.js";

TablaEditorial.create({
    id_editorial: 1,
    nombre_editorial: "sexto piso",
    ciudad: "Peru"
},{
    id_editorial: 2,
    nombre_editorial: "valdemar",
    ciudad: "Argentina"
},{
    id_editorial: 3,
    nombre_editorial: "Grupo Planeta",
    ciudad: "Brazil"
},{
    id_editorial: 4,
    nombre_editorial: "Anagrama",
    ciudad: "Mexico"
},{
    id_editorial: 5,
    nombre_editorial: "IBSMHDFG",
    ciudad: "Israel"
}
)

export const test = (() => console.log("Si se esta llamando al controlador de editoriales "))