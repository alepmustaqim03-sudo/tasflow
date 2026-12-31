export interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: TaskPriority;
}

export type TaskPriority = "low" | "medium" | "high";

export type TaskForm = Pick<Task, "title" | "description" | "priority">;

export type TaskUpdate = Partial<Omit<Task, "id">>;

export type TaskEditForm = Omit<Task, "id">;

export type TaskStatusFilter = "all" | "pending" | "completed";

export type TaskPriorityFilter = "all" | TaskPriority;

export type TaskSortOption = 
  | "default"
  | "priority"
  | "title"
  | "newest";


