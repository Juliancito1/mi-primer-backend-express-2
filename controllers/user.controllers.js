import { Usuario } from "../models/User.schema.js";
import { randomInt } from "node:crypto";
import { transporter } from "../utils/mailer.js";

export const registerUser = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res
        .status(400)
        .json({ message: "Todos los campos son obligatorios" });
    }

    const usuarioExiste = await Usuario.findOne({ email });

    if (usuarioExiste) {
      res
        .status(409)
        .json({ message: "Email ya registrado, por favor ingrese otro" });
    }

    const codigoVerificacion = randomInt(100000, 999999).toString();

    const fechaExpiracion = new Date() + 15 * 60 * 1000; // 15 minutos en milisegundos

    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      password,
      verificationCode: codigoVerificacion,
      verificationExpiration: fechaExpiracion,
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: nuevoUsuario.email,
      subject: "Verificación de cuenta",
      text: `Tu código de verificación es: ${codigoVerificacion}. Este código expirará en 15 minutos.`,
    });

    res.status(201).json({ message: "Usuario creado con éxito", nuevoUsuario });
  } catch (error) {
    console.error("Error en registro:", error);

    // Detectar si el email ya existe
    if (error.code === 11000) {
      return res.status(409).json({
        mensaje: "El email ya está registrado",
      });
    }

    // Detectar errores de validación de Mongoose
    if (error.name === "ValidationError") {
      return res.status(400).json({
        mensaje: "Los datos enviados no son válidos",
      });
    }

    res.status(500).json({
      mensaje: "Error interno al procesar el registro",
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const usuarios = await Usuario.find().select("-password");
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los usuarios" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id).select("-password");

    if (!usuario)
      return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({
      message: "Usuario encontrado",
      usuario,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el usuario" });
  }
};

export const deleteUserById = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario)
      return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({ message: "Usuario eliminado con éxito", usuario });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el usuario" });
  }
};

export const updateUserById = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const usuario = await Usuario.findByIdAndUpdate(req.params.id, {
      nombre,
      email,
      password,
    });

    if (!usuario)
      return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({ message: "Usuario actualizado con éxito", usuario });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el usuario" });
  }
};
