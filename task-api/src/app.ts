import express, { Application } from 'express';
import cors from 'cors';
import { FirestoreTaskRepository } from './infrastructure/persistence/FirestoreTaskRepository';
import { FirestoreUserRepository } from './infrastructure/persistence/FirestoreUserRepository';
import { GetAllTasksUseCase } from './application/use-cases/GetAllTasksUseCase';
import { CreateTaskUseCase } from './application/use-cases/CreateTaskUseCase';
import { UpdateTaskUseCase } from './application/use-cases/UpdateTaskUseCase';
import { DeleteTaskUseCase } from './application/use-cases/DeleteTaskUseCase';
import { LoginUserUseCase } from './application/use-cases/LoginUserUseCase';
import { TaskController } from './infrastructure/http/controllers/TaskController';
import { UserController } from './infrastructure/http/controllers/UserController';
import { createTaskRouter } from './infrastructure/http/routes/taskRoutes';
import { createUserRouter } from './infrastructure/http/routes/userRoutes';
import { errorHandler } from './infrastructure/http/middlewares/errorHandler';

export const createApp = (): Application => {
  const app = express();

  app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const taskRepository = new FirestoreTaskRepository();
  const userRepository = new FirestoreUserRepository();

  const getAllTasksUseCase = new GetAllTasksUseCase(taskRepository);
  const createTaskUseCase = new CreateTaskUseCase(taskRepository);
  const updateTaskUseCase = new UpdateTaskUseCase(taskRepository);
  const deleteTaskUseCase = new DeleteTaskUseCase(taskRepository);
  const loginUserUseCase = new LoginUserUseCase(userRepository);

  const taskController = new TaskController(
    getAllTasksUseCase,
    createTaskUseCase,
    updateTaskUseCase,
    deleteTaskUseCase
  );

  const userController = new UserController(loginUserUseCase);

  // Rutas sin prefijo /api (ya está en la URL de Cloud Functions)
  app.use('/tasks', createTaskRouter(taskController));
  app.use('/users', createUserRouter(userController));

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use(errorHandler);

  return app;
};