import pg from "pg";
import "@/config/database.js";
import { describe, expect, it } from "vitest";

describe("database type parsers", () => {
	it("keeps SQL DATE values as date-only strings", () => {
		const parseDate = pg.types.getTypeParser(1082);

		expect(parseDate("2000-01-15")).toBe("2000-01-15");
	});
});
