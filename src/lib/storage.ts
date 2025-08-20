import { Task } from "@/types/task";

const STORAGE_KEY = "taskManagerTasks";

export const taskStorage = {
  getTasks: (): Task[] => {
    if (typeof window === "undefined") return [];
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
  },

  saveTasks: (tasks: Task[]): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },

  addTask: (task: Task): void => {
    const tasks = taskStorage.getTasks();
    tasks.push(task);
    taskStorage.saveTasks(tasks);
  },

  updateTask: (id: string, updatedTask: Partial<Task>): void => {
    const tasks = taskStorage.getTasks();
    const index = tasks.findIndex((task) => task.id === id);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updatedTask };
      taskStorage.saveTasks(tasks);
    }
  },

  deleteTask: (id: string): void => {
    const tasks = taskStorage.getTasks();
    const filtered = tasks.filter((task) => task.id !== id);
    taskStorage.saveTasks(filtered);
  },
};
