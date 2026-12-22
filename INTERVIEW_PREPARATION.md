# Interview Preparation Guide — Mini Task Manager (MERN Stack)

A beginner-friendly guide to explaining the project.

## 1. One-minute explanation

“I built Mini Task Manager, a full-stack web application using the MERN stack. It helps users manage daily tasks by creating, viewing, editing, deleting, filtering, and changing task statuses between Pending and Completed.

I used React with Vite for the frontend, Axios for API requests, Node.js and Express for the REST API, and MongoDB with Mongoose for persistent storage. I also added input validation, error handling, and dashboard counts for total, pending, and completed tasks.”

## 2. Problem and solution

**Problem:** Tasks written in scattered notes are difficult to track and update.

**Solution:** A simple dashboard where tasks can be created, edited, completed, filtered, and saved in MongoDB.

## 3. Why MERN?

- JavaScript is used on both the frontend and backend.
- Data is exchanged as JSON.
- React supports reusable UI components.
- Express makes it straightforward to build REST endpoints.
- MongoDB stores flexible task documents.

## 4. Role of each technology

- **React:** Renders the task form, task list, task cards, and dashboard.
- **Node.js:** Runs JavaScript on the server.
- **Express:** Defines HTTP routes and middleware.
- **MongoDB:** Stores task documents.
- **Mongoose:** Defines the Task schema and provides database methods.
- **Axios:** Sends HTTP requests from React to Express.
- **Vite:** Runs and builds the React frontend.

## 5. CRUD in this project

- **Create:** `POST /api/tasks` creates a task.
- **Read:** `GET /api/tasks` returns saved tasks; `GET /api/tasks/:id` returns one task.
- **Update:** `PUT /api/tasks/:id` changes task details or status.
- **Delete:** `DELETE /api/tasks/:id` removes a task.

## 6. Frontend-to-backend flow

1. The user submits a form in `TaskForm.jsx`.
2. `App.jsx` calls a function in `taskService.js`.
3. Axios sends an HTTP request to Express.
4. Express routes the request to `taskRoutes.js`.
5. The route validates input and calls the Mongoose model.
6. Mongoose reads or writes the task in MongoDB.
7. Express sends a JSON response.
8. React refreshes the task list and dashboard counts.

## 7. What is a REST API?

A REST API exposes resources through URLs and standard HTTP methods. Here, `/api/tasks` is the task resource:
- `GET` reads.
- `POST` creates.
- `PUT` updates.
- `DELETE` removes.

## 8. useState and useEffect

- **useState** stores values that change, such as tasks, filters, loading, errors, and the task being edited.
- **useEffect** performs side effects. In `App.jsx`, it loads tasks when the component first mounts. In `TaskForm.jsx`, it updates form fields when the selected task changes.

## 9. What is Axios?

Axios is a promise-based HTTP client. It sends requests to the backend and makes response data available through `response.data`. Errors can be handled using `try/catch`.

## 10. Mongoose schema and model

The Task schema describes:
- `title`: required, trimmed string.
- `description`: optional string.
- `status`: either Pending or Completed, default Pending.
- `createdAt`: date.

The Mongoose model provides methods such as `find`, `findById`, `create`, `save`, and `findByIdAndDelete`.

## 11. Environment variables

The backend loads configuration from `backend/.env` using dotenv. `MONGO_URI` stores the MongoDB connection string and `PORT` configures the server port. The real `.env` file must not be committed. `.env.example` documents the required variable names without containing credentials.

## 12. Validation and error handling

The frontend checks that the title is not blank before submitting. The backend repeats this validation because client-side validation can be bypassed. The Mongoose schema also enforces required fields and allowed status values. Centralized Express middleware formats errors, including invalid MongoDB IDs and missing routes.

## 13. Common interview questions

1. **SQL vs MongoDB?** SQL stores records in relational tables; MongoDB stores JSON-like BSON documents in collections.
2. **Why CORS?** It allows the browser frontend on one origin to call the backend on another origin when the server permits it.
3. **What does express.json() do?** It parses incoming JSON request bodies into `req.body`.
4. **PUT vs PATCH?** PUT generally replaces a resource; PATCH applies a partial change. This project uses PUT for its update endpoint.
5. **What happens with an invalid MongoDB ID?** Mongoose can raise a CastError, which the error middleware turns into a 400 response.
6. **Why Vite?** It provides a fast development server and frontend build process.
7. **Why React keys?** Keys help React identify list items between renders.
8. **What is async/await?** Syntax for working with Promises in a readable way.
9. **Why separate taskService.js?** It keeps API request code outside the UI components.
10. **Which status codes are used?** 200 for success, 201 for creation, 400 for invalid input, 404 for missing resources, and 500 for unexpected errors.

## 14. Project-specific technical questions

1. **How are summary numbers calculated?** They are derived from the tasks array using its length and filters for each status.
2. **How are empty titles prevented?** The form checks `title.trim()` and the backend validates it again.
3. **How does editing work?** The selected task is stored in `editingTask`; the form uses it to prefill the inputs.
4. **Why refresh tasks after a change?** It ensures the UI reflects the server's saved data.
5. **How could pagination be added?** Accept `page` and `limit` query parameters and use MongoDB `.skip()` and `.limit()`.

## 15. Architecture summary

The app has three parts:
1. **Presentation:** React renders the user interface.
2. **API/business logic:** Express receives requests, validates them, and returns responses.
3. **Data:** MongoDB stores task documents; Mongoose connects the API to the database.

Be prepared to open the relevant source files and explain the code in your own words. Do not claim work or testing you did not personally perform.
