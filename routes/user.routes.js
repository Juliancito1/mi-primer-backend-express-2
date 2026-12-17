import { Router } from "express";
import {
  deleteUserById,
  getAllUsers,
  getProfile,
  getUserById,
  login,
  registerUser,
  updateUserById,
  verifyUser,
} from "../controllers/user.controllers.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();

// Ruta para obtener todos los usuarios
router.get("/", getAllUsers);
router.get("/perfil", authenticate, getProfile);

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
// Ruta para ver el perfil del usuario autenticado

export default router;
