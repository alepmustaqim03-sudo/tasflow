import type { Task, TaskForm, TaskUpdate } from "@/types/task";

import { createContext, useState, useContext, type ReactNode } from "react";

interface TaskContextType {
  tasks: Task[];
  addTask: (form: TaskForm) => void;
  deleteTask: (id: number) => void;
  updateTask: (id: number, updates: TaskUpdate) => void;
  toggleTask: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}
const initialTasks: Task[] = [
  {
    id: 1,
    title: "Learn Expo",
    description: "Understand Expo fundamentals",
    isCompleted: true,
    priority: "high",
  },
  {
    id: 2,
    title: "Learn TypeScript",
    description: "Practice data models",
    isCompleted: false,
    priority: "medium",
  },
  {
    id: 3,
    title: "Build TaskFlow",
    description: "Develop a cross-platform application",
    isCompleted: false,
    priority: "low",
  },
];

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const addTask = (form: TaskForm): void => {
    if (!form.title.trim()) return;

    setTasks((prevTask) => {
      const newTask: Task = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        id: Math.max(0, ...prevTask.map((task) => task.id)) + 1,
        isCompleted: false,
      };
      return [...prevTask, newTask];
    });
  };

  const deleteTask = (id: number): void => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const updateTask = (id: number, updates: TaskUpdate): void => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task,
      ),
    );
  };

  const toggleTask = (id: number): void => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        updateTask,
        toggleTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks(): TaskContextType{
    const context = useContext(TaskContext);

    if(context === undefined){
        throw new Error(
            "useTasks must be used within a TaskProvider"
        );
    }
    return context;
}