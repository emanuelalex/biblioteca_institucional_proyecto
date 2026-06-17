import {TablaAutores} from '../models/Autores.js';

export const getAutores = async (req, res) => {
    console.log("Hola desde el controlador de autores")
    try {
        await TablaAutores.create({
        Id_Autores: 1,
        Nombre: "Juan",
        Apellido: "Perez",
        Edad: 30,
        Nacionalidad: "Argentina",
    },

    {
        Id_Autores: 2,
        Nombre: "Maria",
        Apellido: "Gomez",
        Edad: 25,
        Nacionalidad: "Mexico",
    },

    {
        Id_Autores: 3,
        Nombre: "Carlos",      
        Apellido: "Lopez",
        Edad: 40,
        Nacionalidad: "España", 
    });
        console.log("Autores creados exitosamente");
    } catch (error) {
        console.error("Error al crear autores:", error);
    }
};