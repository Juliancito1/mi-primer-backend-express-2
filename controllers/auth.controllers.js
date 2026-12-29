import { Usuario } from "../models/User.schema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Usuario.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        mensaje: "Credenciales inválidas",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        mensaje:
          "Usuario no verificado. Por favor, verifica tu cuenta antes de iniciar sesión.",
      });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3600000, // 1 hora
    });

    return res.status(200).json({
      mensaje: "Login exitoso",
      usuario: {
        nombre: user.nombre,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error en login: ", error);
    return res.status(500).json({
      mensaje: "Error interno al procesar el login",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
    res.status(200).json({ message: "Sesión cerrada con éxito" });
  } catch (error) {
    res.status(500).json({ message: "Error al cerrar sesión" });
  }
};
