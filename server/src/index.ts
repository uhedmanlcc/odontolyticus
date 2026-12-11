import express from "express";
import patientRoutes from "./routes/patient.routes.js";
import { errorHandler } from "./middlewares/error-handler.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

app.get("/health", (_request, response) => {
	response.json({ status: "ok" });
});

app.use("/api/patients", patientRoutes);

app.listen(port, "0.0.0.0", () => {
	console.log(`API server listening on http://localhost:${port}`);
});

app.use(errorHandler);
