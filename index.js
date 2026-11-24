import express from "express";
import morgan from "morgan";
import cors from "cors";
import { conectarDB } from "./database/db.js";
import { Usuario } from "./models/User.schema.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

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

app.post("/api/usuarios", async (req, res) => {

  const {nombre, email, password} = req.body


  console.log(nombre)
  console.log(email)
  console.log(password)
  

  const nuevoUsuario = await Usuario.create({
    nombre,
    email,
    password
  });

  res.json({ message: "Usuario creado con éxito", nuevoUsuario });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando desde el puerto ${PORT}`);
});
