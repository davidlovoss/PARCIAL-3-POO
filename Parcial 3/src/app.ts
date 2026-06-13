import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import ejercicioRoutes from "./routes/ejercicioRoutes";
import puntajeRoutes from "./routes/puntajeRoutes";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/ejercicios", ejercicioRoutes);
app.use("/api/puntajes", puntajeRoutes);

app.get("/api", (req, res) => {
  res.json({
    mensaje: "API educativa de restas funcionando correctamente"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});