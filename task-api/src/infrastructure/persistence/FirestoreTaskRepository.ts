import { TaskRepository, TaskFilters } from '../../domain/repositories/TaskRepository';
import { Task, CreateTaskData, UpdateTaskData } from '../../domain/entities/Task';
import FirebaseService from '../config/firebase';

export class FirestoreTaskRepository implements TaskRepository {
  private collection = 'tasks';
  private db = FirebaseService.getInstance().getFirestore();

  async findAll(userId: string, filters?: TaskFilters): Promise<Task[]> {
    let query: FirebaseFirestore.Query = this.db
      .collection(this.collection)
      .where('userId', '==', userId);

    if (filters?.category) {
      query = query.where('category', '==', filters.category);
    }
    if (filters?.priority) {
      query = query.where('priority', '==', filters.priority);
    }
    if (filters?.completed !== undefined) {
      query = query.where('completed', '==', filters.completed);
    }

    const snapshot = await query.get();
    let tasks = snapshot.docs.map(doc => this.mapToTask(doc));

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      tasks = tasks.filter(task => 
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower)
      );
    }

    return tasks;
  }

  async findById(id: string, userId: string): Promise<Task | null> {
    const doc = await this.db.collection(this.collection).doc(id).get();

    if (!doc.exists || doc.data()?.userId !== userId) {
      return null;
    }

    return this.mapToTask(doc);
  }

  async create(data: CreateTaskData): Promise<Task> {
    const docRef = this.db.collection(this.collection).doc();
    const now = new Date();
    const task: Task = {
      id: docRef.id,
      userId: data.userId,
      title: data.title,
      description: data.description,
      completed: false,
      category: data.category || 'general',
      priority: data.priority || 'medium',
      createdAt: now,
      updatedAt: now
    };

    await docRef.set({
      userId: task.userId,
      title: task.title,
      description: task.description,
      completed: task.completed,
      category: task.category,
      priority: task.priority,
      createdAt: now,
      updatedAt: now
    });

    return task;
  }

  async update(id: string, userId: string, data: UpdateTaskData): Promise<Task | null> {
    const docRef = this.db.collection(this.collection).doc(id);
    const doc = await docRef.get();

    if (!doc.exists || doc.data()?.userId !== userId) {
      return null;
    }

    const updateData: any = {
      updatedAt: new Date()
    };

    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.completed !== undefined) updateData.completed = data.completed;
    if (data.category !== undefined) updateData.category = data.category;
    if (data.priority !== undefined) updateData.priority = data.priority;

    await docRef.update(updateData);

    const updatedDoc = await docRef.get();
    return this.mapToTask(updatedDoc);
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const docRef = this.db.collection(this.collection).doc(id);
    const doc = await docRef.get();

    if (!doc.exists || doc.data()?.userId !== userId) {
      return false;
    }

    await docRef.delete();
    return true;
  }

  private mapToTask(doc: FirebaseFirestore.DocumentSnapshot): Task {
    const data = doc.data()!;
    return {
      id: doc.id,
      userId: data.userId,
      title: data.title,
      description: data.description,
      completed: data.completed,
      category: data.category || 'general',
      priority: data.priority || 'medium',
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    };
  }
}