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
