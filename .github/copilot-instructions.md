<!-- Copilot / AI agent instructions for the Plateforme de Stages repository -->
# Quick onboarding for AI coding agents

This file contains concise, actionable guidance to make an AI coding agent immediately productive in this repository.

- **Repo layout (important):**
  - Backend: Java Spring Boot at the repository root (`pom.xml`, `src/main/java`, `src/main/resources`).
  - Frontend: React + Vite in `frontend/` (entry: `frontend/src/main.jsx`, main config: `frontend/vite.config.js`).
  - Uploads / runtime artifacts: `uploads/` at repo root.

- **Build & dev commands**
  - Frontend dev: `cd frontend && npm install && npm run dev` (Vite server on port 3000).
  - Frontend build: `cd frontend && npm run build` → outputs `dist/`.
  - Backend dev: run from repo root with Maven: `mvn spring-boot:run` or build with `mvn package` then `java -jar target/*.jar`.
  - Ensure front/back run together: Vite proxies `/api` to `http://localhost:8080` (see `frontend/vite.config.js`).

- **Key integration points & API shape**
  - Frontend calls backend under `/api/*` (Vite proxy). Example: `/api/auth/login` and `/api/auth/register`.
  - `AuthContext` (`frontend/src/context/AuthContext.jsx`) performs `axios.post('/api/auth/login', { login, password })` and expects a response with `data.success`, `role`, `userId`, `login`, `accountId`.
  - Note: The README states a JWT token is stored and added to Axios headers, but there is no global Axios interceptor in the repo. Current `AuthContext` stores a `user` object in `localStorage` under the key `user` (no token is saved there). Verify token handling before adding or relying on it.

- **Code organization & conventions**
  - Frontend UI is organized by role under `frontend/src/components/{admin,entreprise,etudiant}`. Pages live in `frontend/src/pages/`.
  - Routing uses role-based protected routes: `/admin/*`, `/entreprise/*`, `/etudiant/*` (see README and `AuthContext` for redirect logic).
  - French language strings and variable names are common — expect comments and UI text in French.

- **Files to inspect when changing behavior**
  - `frontend/src/context/AuthContext.jsx` — central auth state (login/register/logout/localStorage). Important when changing auth flows.
  - `frontend/vite.config.js` — dev proxy and port.
  - `pom.xml` and `src/main/resources/application.properties` — backend dependencies and DB config (default MySQL at `jdbc:mysql://localhost:3306/platformestage`).
  - `uploads/` — storage location used by backend for uploaded CVs/files.

- **Patterns & gotchas discovered**
  - README and code disagree about token management. Before implementing token-based features, search for interceptors or `Authorization` header usage; if missing, add an Axios instance with interceptors instead of editing many components.
  - Frontend assumes certain response fields (`success`, `role`, `userId`, `accountId`); backend modifications must preserve these fields or update `AuthContext` accordingly.
  - No test framework found in the frontend or backend folders; changes should be validated by running the app locally.

- **Recommended quick tasks for AI agents**
  - Confirm where (if anywhere) JWTs are issued/returned by the backend (`/api/auth/login`) and whether the token is present in responses.
  - If adding token support: create `frontend/src/lib/api.js` that exports a configured Axios instance with request/response interceptors and replace ad-hoc `axios` imports where appropriate.
  - When editing API shapes, update `AuthContext.jsx` and leave an in-code comment referencing the corresponding backend controller.

If any part is unclear or you want me to expand a specific area (e.g., add an `Axios` wrapper, sync the README vs. code, or prepare a small PR to centralize token handling), tell me which piece to work on next.
