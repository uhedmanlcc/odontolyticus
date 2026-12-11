import { Router } from "express";
import {
	createPatient,
	deletePatient,
	getPatients,
	getPatient,
	patchPatient,
	replacePatient,
} from "../controllers/patient.controller.js";
import { validatePatientId } from "../middlewares/validate-patient-id.js";

const router = Router();

router.get("/", getPatients);
router.get("/:id", validatePatientId, getPatient);
router.post("/", createPatient);
router.put("/:id", validatePatientId, replacePatient);
router.patch("/:id", validatePatientId, patchPatient);
router.delete("/:id", validatePatientId, deletePatient);

export default router;
