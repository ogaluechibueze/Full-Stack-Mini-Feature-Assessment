# Test 2 — Debugging \& Optimization Challenge

#### Part A — Laravel (PHP) Buggy Code corrected version

**Original code:**

<!-- routes/web.php: -->

Route::get('/tasks', [TaskController::class, 'index']);

<!-- app/Http/Controllers/TaskController.php -->

class TaskController extends Controller {
 public function index() {
// Fetch tasks for current user
$tasks = Task::all()->where('user\_id', auth()->user()->id);
return response()->json($tasks);
 }
}

**Bugs / Issues**

1. Task::all()->where(...) is inefficient
    * Task::all() fetches all tasks from the database before filtering in PHP.
    * If there are thousands of tasks, it’s a huge performance problem.

2. auth()->user() may be null
    * If no user is logged in, this will throw an error.
    * Should check for authentication first (middleware or explicit check).

3. Using routes/web.php instead of routes/api.php for an API
    * For a JSON API endpoint, it’s better to use api.php routes and the 'api' middleware.

###### Corrected Laravel routes/api.php

use Illuminate\\Support\\Facades\\Route;

use App\\Http\\Controllers\\TaskController;

Route::middleware('auth:sanctum')->group(function () {

 Route::get('/tasks', [TaskController::class, 'index']);

});

###### Corrected Laravel app/Http/Controllers/TaskController.php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

use App\\Models\\Task;

class TaskController extends Controller
{
 public function index()
 {

// Fetch tasks for the authenticated user efficiently

 $user = auth()->user();
if (!$user) {
 return response()->json(['error' => 'Unauthorized'], 401);
}
$tasks = Task::where('user_id', $user->id)->get();
return response()->json($tasks);
}
}

**Why this fix is better:**

1. Task::where('user_id', $user->id)->get() queries only the relevant rows directly in SQL instead of fetching everything in PHP.

2. Adds a check for authenticated user to avoid null errors.

3. Moves the route to api.php with auth:sanctum middleware for proper API security.

4. these Scales well for large datasets.

#### Part B — React (Next.js) Buggy Code

**Original code:**

import { useState, useEffect } from "react";

export default function TaskList() {

const [tasks, setTasks] = useState([]);

useEffect(() => {fetch("/api/tasks")
            .then((res) => res.json())
            .then((data) => setTasks(data));
            }, [tasks]);

 return (
<div>
{tasks.map((task) => (
<div key={task.id}>
{task.title} - {task.status}
</div>
))}
</div>
);
}

**Bugs / Issues:**

1. useEffect dependency is wrong
    * [tasks] as a dependency causes infinite re-fetching, because setTasks updates tasks, which triggers the effect again.

2. No error handling
    * If the fetch fails, the app will silently fail.

3. key property missing (original JSX may not have it in some cases)
    * React warns if key is missing in lists.

4. Fetching /api/tasks assumes same origin
    * In Next.js, the backend may run on another port or use an environment variable for base URL.

**Corrected React Code:**



"use client";

import { useState, useEffect } from "react";

type Task = {
id: number;
title: string;
status: "pending" | "completed";
};

const API_BASE = process.env.NEXT\_PUBLIC\_API\_BASE || "http://127.0.0.1:8000";

export default function TaskList() {

const [tasks, setTasks] = useState<Task\[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
        const fetchTasks = async () => {
        setLoading(true);
        try {
        const res = await fetch(`${API\_BASE}/tasks`);
        if (!res.ok) throw new Error("Failed to fetch tasks");
        const data: Task[] = await res.json();
        setTasks(data);
        } catch (err: any) {
        console.error(err);
        setError(err.message || "Unknown error");
        } finally {
        setLoading(false);
                    }
                    };

fetchTasks();
    }, []); // Empty dependency array: runs only once on mount
    if (loading) return <div>Loading...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;
return (
     <div>
      {tasks.length === 0 ? (
    <div>No tasks found</div>
     ) : (
      tasks.map((task) => (
    <div key={task.id}>
      {task.title} - {task.status}
    </div>
       ))
      )}
    </div>
      );
      }

**Why this fix is better:**



* useEffect([], []) ensures the fetch runs only once.
* Adds loading and error handling for a better user experience.
* Uses key={task.id} for React list rendering.
* Uses environment variable for backend API URL — more flexible.
* Uses TypeScript types for better safety (optional, but good practice).
