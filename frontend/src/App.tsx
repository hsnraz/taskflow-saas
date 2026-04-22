import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get('/api/tasks');
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post('/api/tasks', { title, description });
    setTitle('');
    setDescription('');
    fetchTasks();
  };

  const toggleComplete = async (id: number, completed: boolean) => {
    await axios.put(`/api/tasks/${id}`, { completed: !completed });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await axios.delete(`/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">TaskFlow SaaS</h1>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Task
        </button>
      </div>
      <ul>
        {tasks.map(task => (
          <li key={task.id} className="border p-4 mb-2 rounded shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-xl ${task.completed ? 'line-through text-gray-500' : ''}`}>
                  {task.title}
                </h3>
                <p className="text-gray-600">{task.description}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => toggleComplete(task.id, task.completed)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;