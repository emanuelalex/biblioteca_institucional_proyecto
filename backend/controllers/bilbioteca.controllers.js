import { biblioteca_tabla } from "../model/biblioteca.model.js";

const { tabla_libros } = biblioteca_tabla;

tabla_libros.create([
    {
        id_libro : "25",
        titulo:"los juegos del hambre",
        isbn :"250812351245",
        id_editorial: "2515",
        id_categoria :"1256"
    },
    {
        id_libro : "289",
        titulo:"La ladrona de libros",
        isbn :"250812351986",
        id_editorial: "2575",
        id_categoria :"1956"
    },
    {
        id_libro : "125",
        titulo:"cronicas de narnia",
        isbn :"250812911245",
        id_editorial: "2815",
        id_categoria :"356"
    },
    {
        id_libro : "2864",
        titulo:"historia de mexico",
        isbn :"250812351452",
        id_editorial: "4693",
        id_categoria :"7895"
    },
    {
        id_libro : "852",
        titulo:"bajo la misma estrella",
        isbn :"250812359525",
        id_editorial: "1654",
        id_categoria :"95482"
    }
]); 

export const libros = () => console.log("si esta funcionando el controlador de libros xd");