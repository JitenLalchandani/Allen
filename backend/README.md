# Backend boundary

This Next.js project does not currently contain backend business logic or data access to move. Keep future server-side concerns in this directory, separated by responsibility:

- `services/` for business rules and use cases.
- `repositories/` for database and external-service access.
- `types/` for backend domain types.

Expose backend operations through thin Next.js Route Handlers under `app/api/`. Route Handlers should validate HTTP input and translate service results into HTTP responses; they should not contain business rules. Backend modules must never be imported by client components. Add a `server-only` guard to modules that use secrets, databases, or other server-only APIs.