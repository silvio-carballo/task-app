import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { Task, CreateTaskData } from '../../domain/entities/Task';

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(data: CreateTaskData): Promise<Task> {
    return await this.taskRepository.create(data);
  }
}