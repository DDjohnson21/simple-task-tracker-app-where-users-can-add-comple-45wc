"use client";
import { useState, useEffect } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TaskApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now().toString(), title: newTask, completed: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="bg-gray-950 min-h-screen p-6">
      <div className="max-w-lg mx-auto">
        <div className="flex mb-4">
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            placeholder="Add a new task" 
            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          />
          <button onClick={addTask} className="bg-teal-500 hover:bg-teal-400 text-gray-950 font-medium px-5 py-3 rounded-xl transition ml-2">
            Add
          </button>
        </div>
        <div className="space-y-4">
          {tasks.map(task => (
            <div key={task.id} className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 hover:border-teal-500/30 transition group">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    checked={task.completed} 
                    onChange={() => toggleTask(task.id)} 
                    className="mr-2"
                  />
                  <span className={`text-white ${task.completed ? "line-through" : ""}`}>{task.title}</span>
                </div>
                <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}