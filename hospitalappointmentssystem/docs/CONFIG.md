Configuration and properties workflow

This project contains multiple environment property files and a recommended workflow to keep secrets out of Git while making it easy to run locally and in CI.

Files added
- `src/main/resources/application.properties.template` - a safe template (no real passwords) you should copy to `application.properties` and fill with local values, or prefer environment variables.
- `src/main/resources/application-postgres.properties.example` - example profile file for PostgreSQL. Copy to `application-postgres.properties` locally (not committed) if you want an explicit profile file.
- `erd/hospital-erd.puml` - PlantUML ERD for the main entities (render with PlantUML or VS Code PlantUML extension).
- `db/sample-data.sql` - sample seed data (use Query Tool or psql to run).

Recommended local workflow

1) Do NOT commit real credentials
- Keep `application.properties` and `application-postgres.properties` out of Git if they contain secrets. Instead, commit templates (`*.template` or `*.example`).
- Add the real files to `.gitignore` if necessary (see note below).

2) Use environment variables for secrets (preferred)
- Example (PowerShell):
  $env:SPRING_DATASOURCE_USERNAME='postgres'
  $env:SPRING_DATASOURCE_PASSWORD='YourRealPassword'
  $env:SPRING_PROFILES_ACTIVE='postgres'
  java -jar target/hospitalappointmentssystem-0.0.1-SNAPSHOT.jar

3) Or use a local properties file (safe, but don't commit):
- Copy the example:
  cp src/main/resources/application-postgres.properties.example src/main/resources/application-postgres.properties
- Edit `application-postgres.properties` and set your password.
- Run with profile:
  $env:SPRING_PROFILES_ACTIVE='postgres'
  .\mvnw.cmd spring-boot:run

4) CI / GitHub Actions
- Do NOT store DB passwords in the repo. Use repository secrets and set environment variables in your workflow.

5) Render ERD
- Open `erd/hospital-erd.puml` in VS Code with the PlantUML extension or use an online PlantUML server to get a PNG/SVG.

6) Quick commands
- Build: `.
  mvnw.cmd -DskipTests package`
- Run (postgres profile via env var):
  PowerShell:
    $env:SPRING_PROFILES_ACTIVE='postgres'
    .\mvnw.cmd spring-boot:run
    Remove-Item Env:\SPRING_PROFILES_ACTIVE

- Run jar:
  $env:SPRING_PROFILES_ACTIVE='postgres'
  java -jar target\hospitalappointmentssystem-0.0.1-SNAPSHOT.jar

7) Optional: Ignore local profile files
- If you want to keep `application-postgres.properties` local and prevent accidental commit, add to `.gitignore`:
```
# local spring profiles
/src/main/resources/application-postgres.properties
/src/main/resources/application-h2.properties
/src/main/resources/application.properties
```

8) Keeping project healthy on GitHub
- Commit only templates and examples (no passwords).
- Add README instructions (see above) so contributors know how to run locally.
- For DB schema changes, prefer migrations (Flyway or Liquibase) instead of `ddl-auto=update` for production. Consider adding Flyway later.

If you'd like, I can:
- Add `.gitignore` entries to exclude local properties (I can do this now).
- Add the `/api/debug/counts` endpoint to query table counts for quick verification via Postman.
- Generate a PNG/SVG of the ERD and add it to the repo (requires rendering here or via PlantUML server).

Which of the above would you like me to do next? (add .gitignore entries / add debug endpoint / render ERD image)