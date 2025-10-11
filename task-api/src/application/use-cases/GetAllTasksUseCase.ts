import { TaskRepository, TaskFilters } from '../../domain/repositories/TaskRepository';
import { Task } from '../../domain/entities/Task';

export class GetAllTasksUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(userId: string, filters?: TaskFilters): Promise<Task[]> {
    const tasks = await this.taskRepository.findAll(userId, filters);
    return tasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}