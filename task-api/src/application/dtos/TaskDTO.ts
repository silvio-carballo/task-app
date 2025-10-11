export interface CreateTaskDTO {
  title: string;
  description: string;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface TaskResponseDTO {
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