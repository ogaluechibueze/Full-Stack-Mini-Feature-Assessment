Task Manager – Full Stack Feature Assessment

A full-stack task management system built with Laravel (API backend) and Next.js 16 + shadcn/ui (Frontend).
The system allows users to create, update, complete, and delete tasks with real-time feedback and clean UI components.

📌 Features
Frontend (Next.js 16 + shadcn/ui + TailwindCSS)

Modern UI using shadcn/ui

Toast notifications (success, destructive)

Task creation form with input validation

Display list of tasks (completed & pending)

Edit task details

Delete tasks with confirmation

Fully responsive layout

API integration with Laravel backend

Backend (Laravel 11)

REST API for handling tasks:

GET /tasks

POST /tasks

PUT /tasks/{id}

DELETE /tasks/{id}

Database migrations for tasks table

API routes protected using middleware

Error handling & validation

CORS enabled for frontend communication

📁 Project Structure
Backend (Laravel)
backend/
├─ app/
│  ├─ Http/
│  │   ├─ Controllers/TaskController.php
│  │   └─ Middleware/
│  ├─ Models/Task.php
├─ database/migrations/
├─ routes/api.php
├─ .env

Frontend (Next.js)
task-manager-frontend/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
├─ components/ui/ (shadcn components)
├─ lib/
├─ public/
├─ tailwind.config.js
├─ next.config.js
├─ .env.local

🚀 Getting Started
1️⃣ Backend Setup (Laravel)
Install Dependencies
cd backend
composer install

Copy Environment File
cp .env.example .env

Set Database Credentials in .env
DB_DATABASE=task_manager
DB_USERNAME=your_user
DB_PASSWORD=your_password

Generate App Key
php artisan key:generate

Run Migrations
php artisan migrate

Start Server
php artisan serve


API runs at:

http://127.0.0.1:8000

2️⃣ Frontend Setup (Next.js + shadcn/ui)
Install Dependencies
cd task-manager-frontend
npm install

Install shadcn/ui
npx shadcn-ui init

Add Components (example)
npx shadcn-ui add button input card badge separator toast

Set API URL in .env.local
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api

Run Dev Server
npm run dev


Runs at:

http://localhost:3000

🔌 API Endpoints
Method	Endpoint	Description
GET	/tasks	Fetch all tasks
POST	/tasks	Create new task
PUT	/tasks/{id}	Update existing task
DELETE	/tasks/{id}	Delete task
🗂 Environment Variables
Backend (.env)
APP_KEY=…
DB_DATABASE=…
DB_USERNAME=…
DB_PASSWORD=…

Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api

💡 Common Issues & Fixes

📘 API Documentation
Base URL
http://127.0.0.1:8000

🔹 GET /tasks

Fetch all tasks.

Response 200
[
  {
    "id": 1,
    "title": "Test task",
    "status": "pending",
    "created_at": "2025-01-01T12:00:00.000Z",
    "updated_at": "2025-01-01T12:00:00.000Z"
  }
]

🔹 POST /tasks

Create a new task.

Request Body
{
  "title": "Buy groceries"
}

Response 201
{
  "id": 4,
  "title": "Buy groceries",
  "status": "pending",
  "created_at": "...",
  "updated_at": "..."
}

🔹 GET /tasks/{id}

Retrieve a single task by ID.

Response 200
{
  "id": 4,
  "title": "Buy groceries",
  "status": "pending"
}

🔹 PUT /tasks/{id}

Update a task.

Request Body
{
  "status": "completed"
}

Response 200
{
  "id": 4,
  "title": "Buy groceries",
  "status": "completed"
}

🔹 DELETE /tasks/{id}

Delete a task permanently.

Response 204
(no body)

🏛️ System Architecture Diagram
                        ┌────────────────────────────┐
                        │        User Browser         │
                        │   React + Next.js 16 UI     │
                        └──────────────┬─────────────┘
                                       │
                                       │ HTTP (fetch)
                                       ▼
                     ┌───────────────────────────────────────┐
                     │       Next.js Frontend Layer           │
                     │ - UI Components (shadcn/ui)            │
                     │ - Client-side fetching                 │
                     │ - Toast notifications                  │
                     └───────────────────┬────────────────────┘
                                         │ REST API calls
                                         ▼
                    ┌─────────────────────────────────────────┐
                    │         Laravel Backend API             │
                    │ - TasksController (CRUD)                │
                    │ - Routes (/tasks)                       │
                    │ - CORS Enabled                          │
                    └───────────────────┬─────────────────────┘
                                        │
                                        │ Eloquent ORM
                                        ▼
                        ┌─────────────────────────────────┐
                        │              Database            │
                        │        MySQL / MariaDB          │
                        │     tasks (id, title, status)   │
                        └──────────────────────────────────┘

🗂️ ERD (Entity Relationship Diagram)

Simple ERD for the project (single table system).

┌─────────────────────────────┐
│            tasks             │
├─────────────────────────────┤
│ id (PK)                     │
│ title (string)              │
│ status (enum: pending/completed) │
│ created_at (timestamp)      │
│ updated_at (timestamp)      │
└─────────────────────────────┘


Since the assessment only requires tasks, this is the entire data model.

If you want, I can extend this ERD to include:

user accounts

categories

comments

tags