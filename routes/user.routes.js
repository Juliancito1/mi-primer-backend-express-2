import { Router } from "express";
import {
  deleteUserById,
  getAllUsers,
  getUserById,
  login,
  registerUser,
  updateUserById,
  verifyUser,
} from "../controllers/user.controllers.js";

const router = Router();

// Ruta para obtener todos los usuarios
router.get("/", getAllUsers);

// Ruta para obtener un usuario por su ID
router.get("/:id", getUserById);

// Ruta para crear un Usuario
router.post("/crearUsuario", registerUser);
// Ruta para el login de un Usuario
router.post("/login", login);

// Ruta para actualizar un usuario por su ID
router.put("/:id", updateUserById);
// Ruta para eliminar un usuario por su ID
router.delete("/:id", deleteUserById);
// Ruta para verificar el usuario
router.post("/verificar", verifyUser);

export default router;
