export interface Task {
  id: string;
  title: string;
  description?: string;
  start: string;
  end: string;
  allDay?: boolean;
  priority: "low" | "medium" | "high";
  category: string;
  completed: boolean;
  color?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  start: string;
  end: string;
  allDay: boolean;
  priority: "low" | "medium" | "high";
  category: string;
  completed: boolean;
}
