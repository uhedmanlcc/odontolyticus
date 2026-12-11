import express from "express";
import { errorHandler } from "./middlewares/error-handler.js";
import patientRoutes from "./routes/patient.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (_request, response) => {
	response.json({ status: "ok" });
});

app.use("/api/patients", patientRoutes);
app.use(errorHandler);

export default app;
