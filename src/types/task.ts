
export interface Task {
  _id: string;
  title: string;
  userId: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

// Redux Task State
export interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

// API Response
export interface TaskResponse {
  success: boolean;
  message: string;
  task: Task;
}

// Get All Tasks Response
export interface GetTasksResponse {
  success: boolean;
  message: string;
  task: Task[];
}

// Create Task Input
export interface CreateTaskInput {
  title: string;
}

// Update Task Input
export interface UpdateTaskInput {
  id: string;
  title: string;
}

// Delete Task Input
export type DeleteTaskInput = string;
