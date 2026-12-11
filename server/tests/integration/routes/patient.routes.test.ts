import { describe, expect, it, vi } from "vitest";
import request from "supertest";
import app from "@/app.js";
import * as patientModel from "@/models/patient.model.js";

vi.mock("@/models/patient.model.js");

describe("GET /api/patients", () => {
	describe("ok", () => {
		it("returns an empty list of patients", async () => {
			vi.mocked(patientModel.getPatients).mockResolvedValue([]);

			const response = await request(app).get("/api/patients");

			expect(response.status).toBe(200);
			expect(response.body).toEqual([]);
		});
	});
});
