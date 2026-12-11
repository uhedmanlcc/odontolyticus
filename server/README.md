# Server

The local API is an Express application started with `npm run dev:server` from the repository root. It exposes `GET /health` and `GET /api/patients`.

## Local PostgreSQL

The PostgreSQL service is defined in `server/compose.yaml`. Create `server/.env` with the following variables; use the same database, user, and password values for the `POSTGRES_*` and `PG*` settings. Keep the password local and do not commit `.env`.

```dotenv
POSTGRES_DB=odontolyticus
POSTGRES_USER=odontolyticus
POSTGRES_PASSWORD=replace-with-a-local-password

PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=odontolyticus
PGUSER=odontolyticus
PGPASSWORD=replace-with-the-same-local-password
```

From the repository root, start PostgreSQL:

```sh
docker compose -f server/compose.yaml up -d
docker compose -f server/compose.yaml ps
```

The first initialization creates the `patients` table and inserts a synthetic Juan Pérez fixture. The SQL scripts run only when PostgreSQL initializes an empty data volume; ordinary `docker compose down` preserves the database. To inspect the patients:

```sh
docker compose -f server/compose.yaml exec db sh -c \
  'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "SELECT id, first_name, last_name FROM patients;"'
```

Patient deletion is logical: `DELETE /api/patients/:id` sets `deleted_at`, and normal patient lists omit deleted rows. The `002_add_patient_deleted_at.sql` script runs automatically for a new database volume. For an existing volume, apply it once from the repository root:

```sh
docker compose -f server/compose.yaml exec -T db \
  sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' \
  < server/db/init/002_add_patient_deleted_at.sql
```

## Running the API

With the database running and `server/.env` configured, start the API from the repository root:

```sh
npm run dev:server
```

It listens on `http://localhost:3000`. The client requests `GET /api/patients` through the Vite development proxy. To start both the API and server-mode client together, use `npm run dev` from the repository root. The database must still be started separately with Docker Compose.

## Project tasks

- [ ] Define the application user/odontologist model and link it to the authentication identity without duplicating credentials.
- [ ] Define the patient model and its required identifiers and contact details.
- [ ] Define the clinical history model, linking entries to a patient and the responsible odontologist.
- [ ] Define the calendar/appointment model, linking appointments to a patient and odontologist and recording their schedule and status.
- [ ] Implement domain API endpoints and local persistence for the application's main workflows.
- [ ] Keep API request and response shapes compatible with the client's shared data-access contract.
- [ ] Add automated tests for API routes, validation, and persistence.
- [ ] Prepare production deployment: choose hosting and database providers, configure environment variables and secrets, persistence/migrations, health checks, and CI/CD.
- [ ] Verify the production deployment before using real clinical data.
