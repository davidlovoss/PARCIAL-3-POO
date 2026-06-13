import { Router } from "express";
import { PuntajeController } from "../controllers/puntajeController";

const router = Router();

router.post("/", PuntajeController.registrarPuntaje);
router.get("/", PuntajeController.obtenerPuntajes);
router.get("/ranking", PuntajeController.obtenerRanking);

export default router;