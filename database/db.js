import mongoose from "mongoose";

export const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conectado a la Base de Datos");
  } catch (error) {
    console.error("Error al conectar la base de Datos");
    process.exit(1);
  }
}