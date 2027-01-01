# Full Stack Skill Bridge

SkillBridge connects students, faculty, academic institutions and industry accounts for skill development, mentorship and recruitment. The app uses React, Vite, Express and MongoDB.

## Run locally

1. Install Node.js 22 or a compatible supported version and npm.
2. Run `npm run setup` to install the frontend and backend dependencies independently.
3. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` to your MongoDB connection string. Keep credentials outside Git.
4. Run `npm run dev` and open `http://localhost:3000`.

To use another local port on Windows PowerShell, set `$env:PORT = '3001'` before running `npm run dev`. For testing on a trusted local Wi-Fi network, set `HOST` to your computer's Wi-Fi IPv4 address and `APP_ORIGIN` to the exact HTTP origin (including the port) before starting the app.

## Project structure

- `frontend/` contains the React UI, Vite configuration, and public assets.
- `backend/` contains the Express API, MongoDB model, authentication and server-only catalog. Its ignored `.env` is the only private environment file.
- Each app has its own package manifest, npm lockfile and node_modules directory. The root package is a dependency-free command runner. During development the backend loads the frontend Vite middleware from the frontend package; production serves the built frontend without loading Vite.

Run full-stack commands from the project root. Individual builds and typechecks can also run inside their corresponding app directory. `npm run build` outputs the client to `frontend/dist/` and the server bundle to `backend/dist/`. `npm start` serves the built client and API together in production mode; authentication cookies require HTTPS in production. `npm run dev` is the convenient local HTTP development mode.

## Available workflows

- Students create a career profile, record skills and evidence, take practice assessments, follow learning modules, submit portfolio projects and apply for opportunities.
- Industry accounts publish listings and update application statuses.
- Faculty accounts accept mentorship requests, review skills and process NOC requests.
- Academic accounts view voluntarily shared student profiles and aggregate skill information.
- Existing administrator accounts can access an aggregate activity overview and provision verified industry accounts.

The server enforces account ownership and role authorization. User passwords are hashed, and browser sessions use secure server-side session records. Public registration is restricted to students and faculty. Industry organizations must contact the SkillBridge team for verification and administrator provisioning. New accounts start with empty activity. Demo records are created using the same authenticated application workflows.

## Checks

- `npm run lint` checks TypeScript.
- `npm run build` creates the frontend and server bundles.

Career guidance and practice assessments are currently local. Use your own database and accounts when running the source separately.



