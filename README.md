# Student Task Manager

A full-stack web application that helps students manage
their assignments and daily tasks.

## Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Input validation and error handling
- Responsive user interface
- Automated API tests

## Tech Stack

- Frontend: React, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Testing: Jest, Supertest
- Version Control: Git and GitHub

## Installation

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npx nodemon server.js
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api/tasks
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Automated Testing

Keep the backend server running.

Open another terminal:

```bash
cd backend
npm test
```

The test suite covers CRUD operations, input validation
and task-not-found error handling.

## Code0 Usage

Documentation pending actual Code0 usage.

## Author

Jayant Prakash

B.Tech Computer Science and Engineering