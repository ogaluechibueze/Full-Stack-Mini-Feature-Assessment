<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TaskController extends Controller
{
    // GET /tasks
    public function index()
    {
        return response()->json(Task::orderBy('created_at','desc')->get(), 200);
    }

    // POST /tasks
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'status' => ['sometimes', Rule::in(['pending', 'completed'])]
        ]);

        $task = Task::create(array_merge(['status' => 'pending'], $data));

        return response()->json($task, 201);
    }

    // GET /tasks/{task}
    public function show(Task $task)
    {
        return response()->json($task, 200);
    }

    // PUT /tasks/{task}
    public function update(Request $request, Task $task)
    {
        $data = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'status' => ['sometimes', Rule::in(['pending', 'completed'])]
        ]);

        $task->fill($data);
        $task->save();

        return response()->json($task, 200);
    }

    // DELETE /tasks/{task}
    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(null, 204);
    }
}
