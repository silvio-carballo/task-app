import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { Task, UpdateTaskData } from '../../domain/entities/Task';

export class UpdateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(id: string, userId: string, data: UpdateTaskData): Promise<Task | null> {
    return await this.taskRepository.update(id, userId, data);
  }
}