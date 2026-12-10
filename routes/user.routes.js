import { Router } from "express";
import { deleteUserById, getAllUsers, getUserById, registerUser } from "../controllers/user.controllers.js";

const router = Router();

// Ruta para obtener todos los usuarios
router.get("/", getAllUsers);


// Ruta para obtener un usuario por su ID
router.get("/:id", getUserById);

// Ruta para crear un Usuario
router.post("/crearUsuario", registerUser)

// Ruta para actualizar un usuario por su ID

// Ruta para eliminar un usuario por su ID
router.delete("/:id", deleteUserById)



export default router;