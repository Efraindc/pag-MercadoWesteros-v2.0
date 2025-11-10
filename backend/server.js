import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = path.join(process.cwd(), "usuarios.txt");

// Función para leer usuarios
const readUsers = () => {
  if (!fs.existsSync(USERS_FILE)) return [];
  const data = fs.readFileSync(USERS_FILE, "utf-8");
  return JSON.parse(data || "[]");
};

// Función para guardar usuarios
const saveUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Registro de usuario
app.post("/register", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ message: "Todos los campos son obligatorios" });

  const users = readUsers();

  if (users.find(u => u.username === username))
    return res.status(400).json({ message: "Usuario ya registrado" });

  users.push({ username, email, password });
  saveUsers(users);

  res.json({ message: "Usuario registrado correctamente" });
});

// Login de usuario (verifica username + password)
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: "Username y password requeridos" });

  const users = readUsers();
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) return res.status(401).json({ message: "Usuario o contraseña incorrectos" });

  // Retornamos solo los datos que quieres mostrar en frontend
  res.json({ username: user.username, email: user.email });
});

app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));
