export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface TaskFilters {
  category?: string;
  priority?: string;
  completed?: boolean;
  search?: string;
}
