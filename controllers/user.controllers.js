import { Usuario } from "../models/User.schema.js";


export const registerUser = async (req, res) => {
  const {nombre, email, password} = req.body


  if(!nombre || !email || !password){
    return res.status(400).json({message: "Todos los campos son obligatorios"});
  } 

  const usuarioExiste = await Usuario.findOne({email});
  
  if(usuarioExiste){
    res.status(409).json({message: "Email ya registrado, por favor ingrese otro"});
  }
  

  const nuevoUsuario = await Usuario.create({
    nombre,
    email,
    password
  });

  res.status(201).json({message: "Usuario creado con éxito", nuevoUsuario})
}

export const getAllUsers = async (req, res) => {
  const usuarios = await Usuario.find().select("-password");
  res.json(usuarios);
}

export const getUserById = async (req, res) => {
  const usuario = await Usuario.findById(req.params.id).select("-password");
  
    if(!usuario) return res.status(404).json({message: "Usuario no encontrado"});
  
    res.json({
      message: "Usuario encontrado",
      usuario
    })
}