import "dotenv/config";
import pg from "pg";

pg.types.setTypeParser(1082, (value) => value);

export const pool = new pg.Pool({
	host: process.env.PGHOST,
	port: Number(process.env.PGPORT ?? 5432),
	database: process.env.PGDATABASE,
	user: process.env.PGUSER,
	password: process.env.PGPASSWORD,
});
