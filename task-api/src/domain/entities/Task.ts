export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskData {
  userId: string;
  title: string;
  description: string;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}