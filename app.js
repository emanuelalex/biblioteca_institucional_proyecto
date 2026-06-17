import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express"
import cors from "cors";
import { libros } from "./backend/controllers/bilbioteca.controllers.js";
dotenv.config(); 
mongoose.connect(process.env.urlbd) 
.then( () =>{
    console.log("Todo jalo chingon con la base de datos")
})
.catch((Error) =>{
    console.log("No funciono la base", error)
})
const app =express();
app.use(cors());
app.listen(4000, () => console.log("funciona el servidor en el puerto correcto"));

libros();