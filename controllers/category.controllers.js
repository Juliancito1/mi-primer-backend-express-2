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

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener las categorías" });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { nombre, descripcion },
      { new: true, runValidators: true },
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    res
      .status(200)
      .json({ message: "Categoría actualizada", category: updatedCategory });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "Ya existe una categoría con ese nombre" });
    }
    res
      .status(500)
      .json({
        message: "Error al actualizar la categoría",
        error: error.message,
      });
  }
};

export const deleteCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    res.status(200).json({ message: "Categoría eliminada con éxito", category: deletedCategory});

  } catch (error) {
    res.status(500).json({ message: "Error al eliminar la categoría", error: error.message });
  }
}