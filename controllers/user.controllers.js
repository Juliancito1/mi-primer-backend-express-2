import { Usuario } from "../models/User.schema.js";
import { randomInt } from "node:crypto";
import { transporter } from "../utils/mailer.js";
import { emailDesign } from "../utils/emailDesign.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

    const fechaExpiracion = new Date(Date.now() + 15 * 60 * 1000);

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
      html: emailDesign(codigoVerificacion),
    });

    res.status(201).json({
      message:
        "Usuario creado con éxito, por favor verifica tu correo electrónico",
      nuevoUsuario,
    });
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

export const verifyUser = async (req, res) => {
  const { email, verificationCode } = req.body;

  if (!email || !verificationCode) {
    return res
      .status(400)
      .json({ message: "Email y código de verificación son obligatorios" });
  }

  try {
    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    if (usuario.isVerified) {
      return res.status(400).json({
        mensaje: "La cuenta ya está verificada",
      });
    }

    if (usuario.verificationCode !== verificationCode) {
      return res.status(400).json({
        mensaje: "El código de verificación es incorrecto",
      });
    }

    if (
      !usuario.verificationExpiration ||
      usuario.verificationExpiration.getTime() <= Date.now()
    ) {
      return res.status(400).json({
        mensaje: "El código de verificación ha vencido",
      });
    }

    usuario.isVerified = true;
    usuario.verificationCode = null;
    usuario.verificationExpiration = null;

    await usuario.save();

    res.json({ message: "Usuario verificado con éxito" });
  } catch (error) {
    res.status(500).json({ message: "Error al verificar el usuario" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Usuario.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        mensaje: "Credenciales inválidas",
      });
    }

    if(!user.isVerified){
      return res.status(403).json({
        mensaje: "Usuario no verificado. Por favor, verifica tu cuenta antes de iniciar sesión.",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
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

export const getProfile = async (req,res) => {
  try {
    const id = req.user.id;
    const user = await Usuario.findById(id).select("-password");

    if(!user){
      return res.status(404).json({message: "Usuario no encontrado"});
    }

    res.status(200).json({message: "Usuario autenticado", usuario: user});
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el perfil del usuario" });
  }
}