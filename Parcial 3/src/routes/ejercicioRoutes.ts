import { Router } from "express";
import { EjercicioController } from "../controllers/ejercicioController";

const router = Router();

router.get("/", EjercicioController.obtenerEjercicios);

export default router;