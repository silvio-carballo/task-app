import { Request, Response } from 'express';
import { GetAllTasksUseCase } from '../../../application/use-cases/GetAllTasksUseCase';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase';
import { UpdateTaskUseCase } from '../../../application/use-cases/UpdateTaskUseCase';
import { DeleteTaskUseCase } from '../../../application/use-cases/DeleteTaskUseCase';
import { TaskResponseDTO } from '../../../application/dtos/TaskDTO';
import { Task } from '../../../domain/entities/Task';

export class TaskController {
  constructor(
    private getAllTasksUseCase: GetAllTasksUseCase,
    private createTaskUseCase: CreateTaskUseCase,
    private updateTaskUseCase: UpdateTaskUseCase,
    private deleteTaskUseCase: DeleteTaskUseCase
  ) {}

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.query.userId as string;
      const category = req.query.category as string;
      const priority = req.query.priority as 'low' | 'medium' | 'high';
      const completed = req.query.completed === 'true' ? true : req.query.completed === 'false' ? false : undefined;
      const search = req.query.search as string;

      if (!userId) {
        res.status(400).json({ error: 'userId is required' });
        return;
      }

      const filters = { category, priority, completed, search };
      const tasks = await this.getAllTasksUseCase.execute(userId, filters);
      const response = tasks.map(this.mapToDTO);
      res.status(200).json(response);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
  async create(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.query.userId as string;
      const { title, description, category, priority } = req.body;

      if (!userId) {
        res.status(400).json({ error: 'userId is required' });
        return;
      }

      if (!title || !description) {
        res.status(400).json({ error: 'title and description are required' });
        return;
      }

      const task = await this.createTaskUseCase.execute({
        userId,
        title,
        description,
        category,
        priority
      });

      res.status(201).json(this.mapToDTO(task));
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.query.userId as string;
      const { title, description, completed, category, priority } = req.body;

      if (!userId) {
        res.status(400).json({ error: 'userId is required' });
        return;
      }

      console.log('Update request:', { id, userId, body: req.body });

      const updateData: any = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (completed !== undefined) updateData.completed = completed;
      if (category !== undefined) updateData.category = category;
      if (priority !== undefined) updateData.priority = priority;

      const task = await this.updateTaskUseCase.execute(id, userId, updateData);

      if (!task) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      console.log('Task updated successfully:', task);
      res.status(200).json(this.mapToDTO(task));
    } catch (error) {
      console.error('Update error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.query.userId as string;

      if (!userId) {
        res.status(400).json({ error: 'userId is required' });
        return;
      }
      const deleted = await this.deleteTaskUseCase.execute(id, userId);

      if (!deleted) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  private mapToDTO(task: Task): TaskResponseDTO {
    return {
      id: task.id,
      userId: task.userId,
      title: task.title,
      description: task.description,
      completed: task.completed,
      category: task.category,
      priority: task.priority,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString()
    };
  }
}