'use client'

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from "sonner";
import ConfirmDialog from '@/components/ConfirmDialog';

type Task = {
  id: number;
  title: string;
  status: 'pending' | 'completed';
  created_at?: string;
  updated_at?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000';

/**
 * ==================================================
 * TaskItem Component – A single row in the task list
 * ==================================================
 */
function TaskItem({ task, onToggle, onDelete }: {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (task: Task) => void;
}) {
  return (
    <li
      className="
        flex justify-between items-center py-4 px-2
        transition-all duration-200
        hover:bg-gray-50 rounded-lg
      "
    >
      <div className="flex flex-col">
        <span className={`text-lg font-medium ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {task.title}
        </span>

        {/* Status badge */}
        <Badge
          className="mt-1 w-fit"
          variant={task.status === 'completed' ? 'secondary' : 'default'}
        >
          {task.status}
        </Badge>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => onToggle(task)}>
          {task.status === 'pending' ? 'Mark Complete' : 'Mark Pending'}
        </Button>

        <Button size="sm" variant="destructive" onClick={() => onDelete(task)}>
          Delete
        </Button>
      </div>
    </li>
  );
}

/**
 * ===================================
 * Main Task Manager Page
 * ===================================
 */
export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  /**
   * Fetch all tasks from backend
   */
  const fetchTasks = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/tasks`);
      if (!res.ok) throw new Error('Failed to fetch tasks');

      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // Load tasks on first render
  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Create a new task
   */
  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.info("Task title cannot be empty");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() }),
      });

      if (!res.ok) throw new Error('Failed to create task');

      const newTask: Task = await res.json();
      setTasks(prev => [newTask, ...prev]);
      setTitle('');

      toast.success("Task added successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add task");
    }
  };

  /**
   * Toggle pending/completed
   */
  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';

    // Optimistic update
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: newStatus } : t));

    try {
     const res = await fetch(`${API_BASE}/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error('Update failed');

      const updated: Task = await res.json();

      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));

      toast.success("Task updated!");
    } catch (err) {
      console.error(err);

      // revert
      setTasks(prev => prev.map(t => t.id === task.id ? task : t));

      toast.error("Failed to update task");
    }
  };

  /**
   * Delete task
   */
const deleteTask = async (task: Task) => {
  setTaskToDelete(task); // open modal
};

const confirmDelete = async () => {
  if (!taskToDelete) return;
  try {
    const res = await fetch(`${API_BASE}/api/tasks/${taskToDelete.id}`, { method: "DELETE" });

    if (res.status !== 204) throw new Error("Delete failed");

    setTasks(prev => prev.filter(t => t.id !== taskToDelete.id));
    toast.success("Task deleted!");
  } catch {
    toast.error("Failed to delete task");
  }

  setTaskToDelete(null); // close dialog
};

  return (
    <div className="max-w-3xl mx-auto mt-16 px-4">

      {/* Top Navigation Bar */}
<nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
  <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
    
    {/* Logo / Title */}
    <h1 className="text-2xl font-bold text-gray-800">
      Task Manager
    </h1>

    {/* Right Options (optional) */}
    <div className="flex gap-4">
      <button className="text-gray-600 hover:text-black transition">
        Home
      </button>
      <button className="text-gray-600 hover:text-black transition">
        Tasks
      </button>
    </div>
  </div>
</nav>

      {/* Main card */}
      <Card className="shadow-xl border mt-26 border-gray-200">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-gray-800">
            Task Manager
          </CardTitle>
        </CardHeader>

        <CardContent>

          {/* Add Task Form */}
          <form className="flex gap-3 mb-10" onSubmit={addTask}>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a new task..."
              className="text-lg py-6"
            />
            <Button type="submit" className="px-6 text-lg">Add</Button>
          </form>

          <Separator className="my-4" />

          {/* Loading */}
          {loading && (
            <div className="text-center py-6 text-gray-500 text-lg">
              Loading tasks...
            </div>
          )}

          {/* Empty State */}
          {!loading && tasks.length === 0 && (
            <div className="text-center py-6 text-gray-500 text-lg">
              You have no tasks yet.
            </div>
          )}

          {/* Task List */}
          <ul className="divide-y divide-gray-200">
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleStatus}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        </CardContent>
      </Card>
   {/* confirmation dialbox */}
      <ConfirmDialog
        open={!!taskToDelete}
        message="Are you sure you want to delete this task?"
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
