import { Category } from "../models/Category.schema.js";

export const createCategory = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      return res
        .status(400)
        .json({ message: "El nombre de la categoría es obligatorio" });
    }

    const newCategory = await Category.create({ nombre, descripcion });
    res
      .status(201)
      .json({ message: "Categoria creada con éxito", category: newCategory });
      
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        mensaje: "Ya existe una categoría con ese nombre",
      });
    }

    res
      .status(500)
      .json({ message: "Error al crear la categoría", error: error.message });
  }
};
