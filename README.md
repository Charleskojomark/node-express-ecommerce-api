# Ecommerce API — Express.js + PostgreSQL (Supabase) + Prisma + JWT

> JavaScript (ES Modules) starter + Docker + Redis caching + bcrypt + winston logging — student-friendly step-by-step guide.

---

## Overview

This README walks students through building a production-minded ecommerce REST API using **Node.js (JavaScript, ESM)**, **Express**, **PostgreSQL** (using a free Supabase DB URI), **Prisma**, **JWT** auth, **bcrypt** for password hashing, **winston** for logs, and **Redis** for caching. It includes Docker and `docker-compose` examples, a clear step-by-step lab-style plan, and instructions for deploying to **Railway**.

---

## What each package / requirement is for

This section explains each dependency and requirement in plain detail so students understand **why** they are installing and using it.

### Core runtime

* **Node.js**: JavaScript runtime used to run the backend server. Students write server-side JS that runs in Node, not the browser.
* **npm** (or yarn/pnpm): Package manager that installs and manages dependencies.

### Server framework

* **Express**: Lightweight web framework to build HTTP APIs (routes, middleware, request/response handling).

### Database & ORM

* **PostgreSQL**: Relational database where data is stored. In this course we use a free **Supabase** PostgreSQL instance so students don’t have to run Postgres locally.
* **Prisma**: ORM (Object Relational Mapper). It generates a client that allows querying the database with JS instead of writing raw SQL. Also handles database migrations (schema changes).

### Authentication & security

* **jsonwebtoken**: Library to create and verify **JWTs** (JSON Web Tokens). Used for stateless user authentication.
* **bcrypt**: Library to securely hash passwords before storing them in the database. It slows down brute-force attacks by design. Uses configurable salt rounds.

### Caching & performance

* **Redis**: In-memory key-value store. We use it to cache frequently accessed data (like product lists) to speed up API responses and reduce load on Postgres.

### Logging & debugging

* **winston**: Structured logging library. Better than `console.log` — allows logging with levels (info, debug, error), timestamps, and can later send logs to files or monitoring tools.

### Middleware & utilities

* **cors**: Middleware to enable Cross-Origin Resource Sharing, allowing frontend apps on different domains/ports to call the API.
* **helmet**: Middleware to set secure HTTP headers (basic security best practice).
* **dotenv**: Loads environment variables from a `.env` file into `process.env` for configuration.

### Development tools

* **nodemon**: Automatically restarts the server when code changes — improves developer productivity.
* **eslint** + **prettier**: Tools for consistent code style, formatting, and catching errors.
* **jest** + **supertest**: Testing framework (`jest`) and HTTP assertion library (`supertest`) used for unit and integration tests.

### Containerization & services

* **Docker**: Tool for packaging the app into containers (portable, consistent environments).
* **docker-compose**: Tool for running multiple containers together (e.g., app + Redis).

### Hosting / external requirements

* **Supabase PostgreSQL**: Hosted Postgres database with a free tier. Students use the Supabase DB URI in their `.env` file.
* **Railway**: Cloud hosting platform that supports **Dockerized apps**. We will deploy the app here after Dockerizing it. Railway automatically builds from a Dockerfile and allows connecting to Redis/Postgres add-ons.

---

## Step-by-step build plan for students

The rest of the README (see canvas sections) still walks through labs: Express setup, Prisma schema, authentication, products, caching, logging, error handling, tests, and Docker.

At the end, a final lab will show:

1. How to prepare the app for deployment.
2. Push the project to GitHub.
3. Connect GitHub repo to Railway.
4. Configure environment variables (Supabase DB URL, Redis URL, JWT secret, etc.) in Railway.
5. Deploy and test the live API.

---

## Next steps

Open the [Detailed step-by-step build plan (labs)](#detailed-step-by-step-build-plan-labs) to follow the project instructions, ending with Railway deployment.

---

## Step-by-step instructions (no code) — what to do and why

Below are sequential, non-code instructions you can hand to students. Each step tells **what to do** and **why** it's important. Use these as lab checklists or as a script for classroom demos.

### Phase 0 — Preparation & accounts

1. Action: Create a Supabase account and a new project. Record the Postgres connection string.

   * Why: Students need a hosted PostgreSQL instance so they can run migrations and persist data without installing Postgres locally. The connection string is the single piece that links the app to the database.

2. Action: (Optional) Create a Railway account and link your GitHub (or be ready to create one later).

   * Why: Railway will host the Dockerized app later. Creating accounts early avoids delays during the deployment lab and lets students explore platform features.

3. Action: Ensure Docker and docker-compose are installed on your machine (or in your classroom lab images).

   * Why: Docker allows everyone to run the same environment (Redis, local Postgres if desired) regardless of host OS. `docker-compose` orchestrates multiple services for local development.

4. Action: Install Node.js (v18 or above) and npm on your development machine.

   * Why: Node is the runtime for the API; consistent Node versions avoid platform-specific bugs during development and CI.

### Phase 1 — Project bootstrap & configuration

5. Action: Clone the starter repository or initialize a new Git repo for the project. Create a `.env` file from the `.env.example` and paste the Supabase connection string and other secrets.

   * Why: A repo lets students version their work and push to GitHub for Railway integration. `.env` stores environment-specific configuration separate from code, avoiding secret leakage.

6. Action: Install dependencies with the package manager (npm / yarn / pnpm).

   * Why: Dependencies provide the libraries (Express, Prisma, bcrypt, etc.) that implement the app. Installing once at the start ensures everyone uses the same dependency tree during labs.

7. Action: Explain the purpose of each environment variable (DB connection, JWT secret, Redis URL, BCRYPT rounds, PORT). Have students verify these are set.

   * Why: Understanding configuration prevents common errors (e.g., missing JWT_SECRET or incorrect DB URL) and builds security awareness.

### Phase 2 — Prisma & database

8. Action: Initialize Prisma client files and point `schema.prisma` at the Supabase `DATABASE_URL`.

   * Why: Prisma needs the connection string to generate a client that talks to the right database.

9. Action: Run the Prisma migration command to create the initial database tables (migrations). If using a managed DB, ensure SSL parameters are correct.

   * Why: Migrations create the physical tables the application expects. On hosted DBs like Supabase, SSL options may be required; failing to include them causes connection errors.

10. Action: Seed the database with initial data (categories, products, an admin user). Verify the rows exist in the database UI (Supabase table viewer).

    * Why: Seed data allows students to test endpoints without creating everything manually and gives a known starting point for tests and demos.

### Phase 3 — Basic app & routes (skeleton)

11. Action: Create the Express app skeleton and a `/health` endpoint. Start the server locally and confirm the health endpoint returns OK.

    * Why: A health endpoint is the simplest way to verify the app is reachable. This confirms environment variables and Node setup are correct before adding complexity.

12. Action: Add centralized request logging (winston) and a simple request-logging middleware that logs method, path, and response time.

    * Why: Logging helps students debug by making request flows visible. Early logging prevents lost time hunting hidden errors.

13. Action: Add a centralized error-handler middleware that converts thrown errors into consistent HTTP responses.

    * Why: Predictable error responses simplify client code and testing. It also teaches good API hygiene.

### Phase 4 — Authentication

14. Action: Implement user registration flow: accept name/email/password, validate inputs, hash the password with bcrypt, and store the user in the database.

    * Why: Teaching hashing early prevents storing plaintext passwords and introduces important security concepts (salt rounds, hashing costs).

15. Action: Implement login flow: accept email/password, validate credentials, and return a signed JWT using the JWT secret.

    * Why: JWTs enable stateless authentication for APIs and prepare students for token-based client/server interactions.

16. Action: Create middleware that validates JWTs on protected routes and attaches the decoded user info to the request object.

    * Why: Centralized auth middleware prevents repeated checks in controllers and standardizes access control.

17. Action: Discuss refresh tokens and token revocation (design only) and decide whether to include refresh tokens for longer sessions.

    * Why: Refresh tokens are an advanced feature; discussing them helps students understand tradeoffs (security, storage, revocation complexity).

### Phase 5 — Resources: Products, Cart & Orders

18. Action: Build product endpoints: list (with pagination/filter), detail, and admin-only create/update/delete.

    * Why: Product endpoints demonstrate REST design patterns and teach pagination/filtering to handle large datasets.

19. Action: Build cart endpoints that allow adding, updating, and removing items linked to a user.

    * Why: Carts teach modeling one-to-many relationships and transactional flows (moving from cart to order).

20. Action: Implement order creation that converts a cart into an order, captures line items, calculates totals, and sets an initial status.

    * Why: Orders teach transactional integrity and how to map business processes into database operations.

### Phase 6 — Caching & performance

21. Action: Add Redis as a caching layer and implement caching for read-heavy endpoints (e.g., product listing). Design cache keys and TTLs.

    * Why: Caching reduces load on the database and improves latency for end users; explicit key design prevents stale or conflicting cache entries.

22. Action: Implement cache invalidation: when an admin updates products, clear the relevant cache keys.

    * Why: Cache invalidation keeps data fresh and is a critical design skill — stale caches lead to inconsistent UX.

23. Action: Discuss what *not* to cache (sensitive user data, dynamic per-request content) and tradeoffs of cache TTLs.

    * Why: Ensures students think critically about cache correctness and security, not just performance.

### Phase 7 — Input validation & security hardening

24. Action: Add input validation at the route boundary using a validation library (design & config only — no code in this doc). Return informative 400 responses for invalid inputs.

    * Why: Validation prevents malformed data from reaching your database and reduces runtime errors.

25. Action: Add rate-limiting to auth endpoints using a store that supports distributed limits (explain Redis usage).

    * Why: Rate-limiting mitigates brute-force attacks and abusive usage patterns.

26. Action: Ensure all environment secrets (JWT secret, DB URL) are not committed to source control and are set via the host's secret manager in production.

    * Why: Protects sensitive data from leaks and follows security best practices.

### Phase 8 — Testing & quality

27. Action: Create unit tests for critical utility functions and integration tests for auth and product endpoints (register, login, product list).

    * Why: Tests provide reproducible verification that features work and prevent regressions as students add more code.

28. Action: Configure the test process to run migrations and seed a disposable test database, then run tests against it.

    * Why: Ensures test runs have predictable data and do not affect production or development databases.

29. Action: Add linting (ESLint) and formatting (Prettier) and include a pre-commit or CI hook to enforce code style.

    * Why: Consistent style makes code easier to read and reduces trivial style-based review comments.

### Phase 9 — Containerization (Docker) & local orchestrations

30. Action: Create and test a Dockerfile that builds the app image and runs the server in production mode.

    * Why: A Docker image encapsulates the runtime, dependencies, and configuration, producing reproducible builds on any host.

31. Action: Create a `docker-compose.yml` for local development that orchestrates app + Redis (+ optional local Postgres). Start services and verify connectivity.

    * Why: `docker-compose` mirrors the production multi-service setup locally, making it easy to reproduce issues seen in the cloud.

32. Action: Explain build-time vs run-time environment variables and how to supply secrets to containers during `docker run` or in Railway.

    * Why: Distinguishing these prevents common mistakes, for example baking secrets into images accidentally.

### Phase 10 — Prepare for Railway deployment

33. Action: Push the project to a GitHub repository with a clear README and `.dockerignore` to reduce image size.

    * Why: Railway connects to GitHub to build Docker images automatically. A clean repo speeds build and deploy.

34. Action: In Railway, create a new project and connect the GitHub repo (or import the Docker image). Configure the build and start commands if needed.

    * Why: Railway needs the repo and build instructions to create a deployment pipeline.

35. Action: Add required environment variables to Railway (DATABASE_URL, JWT_SECRET, REDIS_URL, PORT, BCRYPT_SALT_ROUNDS). If Railway offers a Redis addon, provision it and copy the provided URL.

    * Why: The app depends on these runtime secrets; without them the app will fail to start or operate insecurely.

36. Action: Choose the service to use the Dockerfile for build or let Railway auto-detect. Ensure the port Railway expects matches your app's port configuration.

    * Why: If Railway binds a different port than the app listens on, the health checks will fail. Aligning ports avoids deployment errors.

37. Action: Trigger a deploy and watch the build logs carefully. If the build fails, read the logs, fix the issue locally, commit, and push again.

    * Why: Build logs are the most direct way to find missing dependencies, build-time environment issues, or incorrect Dockerfile steps.

### Phase 11 — Production migrations & post-deploy tasks

38. Action: Apply Prisma migrations in production using the recommended production command (e.g., `prisma migrate deploy`) or a Railway-provided migrations mechanism.

    * Why: Production-safe migrations are idempotent and designed to avoid accidental destructive operations during deployment.

39. Action: Verify health endpoint and test key API flows (register/login/create product) against the live URL.

    * Why: Smoke testing quickly identifies runtime or environment-specific issues not reproducible locally.

40. Action: Configure log forwarding or monitoring (Railway logs, or forward to an external service). Confirm you can view both stdout logs and structured logs from winston.

    * Why: Production issues are diagnosed via logs; accessible logs shorten mean time to resolution.

41. Action: Set up alerts/monitoring thresholds for high error rates, CPU or memory spikes, and slow response times.

    * Why: Proactive monitoring prevents small issues from becoming major outages.

### Phase 12 — Maintenance & operational best practices

42. Action: Rotate secrets (JWT_SECRET, DB credentials) periodically and immediately after suspected compromise.

    * Why: Regular rotation limits the window an attacker can exploit if a secret leaks.

43. Action: Back up the database or understand Supabase's backup/restore guarantees and how to restore in an emergency.

    * Why: Data backups are essential for recovery from destructive bugs or attacks.

44. Action: Implement a plan for schema migrations that may require downtime (long migrations) and communicate deployment windows to stakeholders.

    * Why: Long-running migrations require coordination to avoid data inconsistencies and customer impact.

45. Action: Review security posture (open ports, CORS policies, rate-limiting) periodically and after adding new features.

    * Why: The attack surface changes over time; periodic reviews catch drift from secure defaults.

---

### Instructor notes: how to use these steps in class

* Use Phase 0–3 for the first class (setup, Prisma, skeleton). Verify every student has a working `/health` check.
* Assign Phase 4–6 as homework or a second class (auth, resources, caching). Include short exercises like "add caching to product list".
* Reserve Phases 9–11 (Docker + Railway) for a deployment-focused session or the final lab.
* For assessment, require: working auth, product CRUD, caching with invalidation, tests for login/product list, and a deployed instance on Railway with env vars set.

---

