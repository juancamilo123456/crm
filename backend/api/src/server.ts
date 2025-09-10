import express from "express";
import cors from "cors";
import { pool } from "./db";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/users", async (_req, res) => {
  const [rows] = await pool.query("SELECT * FROM users ORDER BY id DESC");
  res.json(rows);
});

app.post("/api/users", async (req, res) => {
  const { nombre, email } = req.body || {};
  if (!nombre || !email) return res.status(400).json({ error: "nombre y email requeridos" });
  try {
    const [result] = await pool.execute(
      "INSERT INTO users (nombre, email) VALUES (?, ?)",
      [nombre, email]
    );
    res.status(201).json({ id: (result as any).insertId, nombre, email });
  } catch (e: any) {
    if (e.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "email ya existe" });
    res.status(500).json({ error: "error inesperado" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
