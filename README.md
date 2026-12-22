# Mini Task Manager

A small, beginner-friendly **MERN stack** application for managing daily tasks. Users can create, view, edit, delete, complete, and filter tasks. Tasks are stored in MongoDB through a REST API.

## Features
- Create tasks with a required title and optional description.
- View tasks saved in MongoDB.
- Edit task details.
- Delete tasks with a confirmation prompt.
- Toggle task status between `Pending` and `Completed`.
- Filter by `All`, `Pending`, or `Completed`.
- Dashboard counts for total, pending, and completed tasks.
- Responsive React interface.
- Backend input validation and centralized error handling.

## Technology stack
- **Frontend:** React, Vite, Axios, plain CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Configuration:** dotenv

## Architecture
```text
Browser
  |
  | React components + Axios
  v
Express REST API (Node.js)
  |
  | Mongoose
  v
MongoDB
```

The frontend calls the Express API through `frontend/src/services/taskService.js`. Express routes in `backend/routes/taskRoutes.js` validate requests and use the Mongoose model in `backend/models/Task.js` to read and write task documents.

## Project structure
```text
Mini_Task_Manager/
├── backend/
│   ├── config/db.js
│   ├── middleware/errorMiddleware.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/TaskForm.jsx
│   │   ├── components/TaskItem.jsx
│   │   ├── components/TaskList.jsx
│   │   ├── services/taskService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── INTERVIEW_PREPARATION.md
└── README.md
```

## REST API
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | API health check |
| `GET` | `/api/tasks` | List tasks, newest first |
| `GET` | `/api/tasks/:id` | Get one task |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update task fields or status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Typical status codes are `200` (success), `201` (created), `400` (invalid input or ID), `404` (resource not found), and `500` (unexpected server error).

## Requirements
- Node.js and npm
- A MongoDB instance: local MongoDB or MongoDB Atlas

## Installation and execution

Open a terminal in the repository root.

### 1. Configure the backend
```bash
cd backend
npm install
```

Copy the sample environment file to `.env` (Windows PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`) and set your MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mini_task_manager
```
For MongoDB Atlas, use the connection URI provided by Atlas instead. Keep the real URI private; do not commit `.env`.

Start the backend:
```bash
npm run dev
```
The API should be available at `http://localhost:5000`.

### 2. Start the frontend
Open a second terminal from the repository root:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

The frontend uses `http://localhost:5000/api/tasks` by default. To use a different API base URL, set `VITE_API_URL` in a frontend `.env` file to the complete tasks endpoint, for example `http://localhost:5000/api/tasks`.

## Testing and verification

The project archive supplied for review contains a frontend production build and a README reporting prior backend API checks. The source package itself does not include a reproducible test suite or machine-generated test report, and I have not re-run the application in a browser as part of preparing this repository submission.

Before assessment, run this manual checklist with MongoDB and both servers running:

| Workflow | What to verify | Result |
|---|---|---|
| Create | Add a task with a title and description | Not re-tested in this submission |
| Required title | Submit an empty or whitespace-only title | Not re-tested in this submission |
| Read | Confirm saved tasks load from MongoDB | Not re-tested in this submission |
| Edit | Change an existing task title/description | Not re-tested in this submission |
| Delete | Confirm deletion prompt and removal | Not re-tested in this submission |
| Status | Toggle Pending ↔ Completed | Not re-tested in this submission |
| Filter | Check All, Pending, and Completed filters | Not re-tested in this submission |
| Summary | Check total/pending/completed counts after changes | Not re-tested in this submission |
| Invalid ID | Request `/api/tasks/not-a-valid-id` | Not re-tested in this submission |
| Persistence | Refresh the browser and confirm tasks remain | Not re-tested in this submission |

The supplied README previously reported backend endpoint checks and a successful Vite build. Those are historical claims from the supplied project documentation, not tests independently re-executed during this packaging step.

During this repository preparation, `node --check` passed for all five backend JavaScript files, and both frontend and backend `package.json` files parsed as valid JSON. A fresh frontend production build was **not** verified: the preinstalled dependencies copied from the ZIP lacked Rollup's Linux optional binary (`@rollup/rollup-linux-x64-gnu`). Run `npm install` in `frontend/` on your machine, then run `npm run build` to verify with locally resolved dependencies.

## Screenshots / demonstration

Add genuine screenshots captured from the running application to `screenshots/` and embed them here. Suggested captures:
- `screenshots/dashboard.png` — dashboard with summary cards and tasks
- `screenshots/add-edit-task.png` — task form in add or edit mode
- `screenshots/filters.png` — filtered task list

No screenshots or live hosted demo were present in the supplied archive at the time this README was prepared. Do not use mockups as evidence of a running application.

## Code0 development activities (mandatory assessment requirement)

The assessment asks for 3–5 concrete activities performed with the Code0 VS Code extension. The project archive says Code0 activity is pending and does not include screenshots, transcripts, or other evidence of actual use. Therefore, these activities are **not claimed as completed**.

| Activity | Code0 assistance | Independent verification | Outcome |
|---|---|---|---|
| Project structure | Pending: perform this activity with Code0 in VS Code and record its actual suggestions | Review that frontend and backend responsibilities are separated | Pending |
| Express CRUD APIs | Pending: ask Code0 to review or assist with the task routes | Exercise each HTTP method and validate status codes/responses | Pending |
| MongoDB / Mongoose | Pending: use Code0 to review the DB connection and Task schema | Create, read, update, and delete a real MongoDB document | Pending |
| React and Axios | Pending: use Code0 to review component and API integration | Run the UI and verify form submission, list refresh, and filters | Pending |
| Debugging / testing | Pending: use Code0 to help investigate a real issue encountered during testing | Re-run the failing workflow and confirm the fix | Pending |

For each activity, preserve a brief record of the actual prompt, what Code0 suggested, what you checked yourself, and the observed result. Only then replace `Pending` with a truthful description.

## Known limitations
- The app is single-user and has no authentication or user-specific task separation.
- There is no pagination or search.
- Delete confirmation uses the browser's native `window.confirm()` dialog.
- The UI depends on the backend and MongoDB being available.

## Security and repository hygiene
- `backend/.env` and other environment files are excluded from version control.
- `backend/.env.example` contains only placeholder configuration.
- `node_modules/` and generated `frontend/dist/` are excluded; install dependencies and build locally.
- Never publish database credentials, tokens, or private connection strings.
