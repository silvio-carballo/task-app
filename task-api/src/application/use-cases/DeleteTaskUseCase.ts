import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class DeleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(id: string, userId: string): Promise<boolean> {
    return await this.taskRepository.delete(id, userId);
  }
}