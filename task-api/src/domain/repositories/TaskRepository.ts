import { Task, CreateTaskData, UpdateTaskData } from '../entities/Task';

export interface TaskRepository {
  findAll(userId: string, filters?: TaskFilters): Promise<Task[]>;
  findById(id: string, userId: string): Promise<Task | null>;
  create(data: CreateTaskData): Promise<Task>;
  update(id: string, userId: string, data: UpdateTaskData): Promise<Task | null>;
  delete(id: string, userId: string): Promise<boolean>;
}

export interface TaskFilters {
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  completed?: boolean;
  search?: string;
}