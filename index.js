import express from "express";
import morgan from "morgan";
import cors from "cors";
import { conectarDB } from "./database/db.js";
import { Usuario } from "./models/User.schema.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
app.use(cookieParser());

conectarDB();

app.get("/", (req, res) => {
  res.send("Hola Mundo");
  // res.json({message: "Hola Mundo"});
});

app.get("/productos", (req, res) => {
  res.send("Lista Productos");
  // res.json({
  //   productos: [
  //     {id: 1, nombre: "Producto 1", precio: 10.99},
  //     {id: 2, nombre: "Producto 2", precio: 19.99},
  //     {id: 3, nombre: "Producto 3", precio: 5.99}
  //   ]
  // });
});

// await Usuario.updateMany({}, { $set: { role: 'user'}}); Utilizamos esta función para actualizar los usuarios que ya habían sido creados y agregarles el rol de 'user' 

//Usamos la ruta de usuario
app.use("/api/usuarios", userRoutes)
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoryRoutes)

app.listen(PORT, () => {
  console.log(`Servidor escuchando desde el puerto ${PORT}`);
});
