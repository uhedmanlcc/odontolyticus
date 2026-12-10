# Server

The local API is an Express application started with `npm run dev:server` from the repository root. It currently exposes only `GET /health`.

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
