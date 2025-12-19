# Flask React Template - Task Manager

A full-stack task management application with comment functionality built with Flask (backend) and React (frontend).

## Features

### Task 1: Backend Comment CRUD APIs
- ✅ Create comments for tasks
- ✅ Read comments by task
- ✅ Update existing comments
- ✅ Delete comments
- ✅ Comprehensive automated tests

### Task 2: Frontend Task Management
- ✅ Add new tasks
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ View all tasks with status

## Project Structure

```
flask-react-template/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── task.py
│   │   │   └── comment.py
│   │   └── routes/
│   │       ├── tasks.py
│   │       └── comments.py
│   ├── tests/
│   │   └── test_comments.py
│   └── run.py
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskList.js
    │   │   └── TaskForm.js
    │   └── services/
    │       └── api.js
    └── package.json
```

## Setup Instructions

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python run.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Running Tests
```bash
cd backend
pytest tests/
```

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Comments
- `GET /api/tasks/{task_id}/comments` - Get comments for task
- `POST /api/tasks/{task_id}/comments` - Create comment
- `PUT /api/tasks/{task_id}/comments/{comment_id}` - Update comment
- `DELETE /api/tasks/{task_id}/comments/{comment_id}` - Delete comment

## Key Design Decisions

1. **RESTful API Design**: Comments are nested under tasks (`/tasks/{id}/comments`)
2. **Proper Error Handling**: 404 responses for non-existent resources
3. **Database Relationships**: Foreign key constraints with cascade delete
4. **Minimal Dependencies**: Only essential packages for functionality
5. **Component Separation**: Clear separation between API layer and UI components