import express from "express";
import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
	host: process.env.PGHOST,
	port: Number(process.env.PGPORT ?? 5432),
	database: process.env.PGDATABASE,
	user: process.env.PGUSER,
	password: process.env.PGPASSWORD,
});

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.get("/health", (_request, response) => {
	response.json({ status: "ok" });
});

app.listen(port, "0.0.0.0", () => {
	console.log(`API server listening on http://localhost:${port}`);
});

app.get("/api/patients", async (_request, response, next) => {
	try {
		const result = await pool.query(
			"SELECT id, first_name, last_name, email, phone, birth_date, created_at FROM patients ORDER BY created_at",
		);
		response.json(result.rows);
	} catch (error) {
		next(error);
	}
});
