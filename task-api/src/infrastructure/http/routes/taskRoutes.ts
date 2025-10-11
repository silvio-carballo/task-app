import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';

export const createTaskRouter = (taskController: TaskController): Router => {
  const router = Router();

  router.get('/', (req, res) => taskController.getAll(req, res));
  router.post('/', (req, res) => taskController.create(req, res));
  router.put('/:id', (req, res) => taskController.update(req, res));
  router.delete('/:id', (req, res) => taskController.delete(req, res));

  return router;
};