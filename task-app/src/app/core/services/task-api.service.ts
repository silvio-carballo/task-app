import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskFilters } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/tasks`;

  getAll(userId: string, filters?: TaskFilters): Observable<Task[]> {
    let params = new HttpParams().set('userId', userId);
    
    if (filters?.category) params = params.set('category', filters.category);
    if (filters?.priority) params = params.set('priority', filters.priority);
    if (filters?.completed !== undefined) params = params.set('completed', filters.completed.toString());
    if (filters?.search) params = params.set('search', filters.search);
    
    return this.http.get<Task[]>(this.baseUrl, { params });
  }

  create(userId: string, task: CreateTaskRequest): Observable<Task> {
    const params = new HttpParams().set('userId', userId);
    return this.http.post<Task>(this.baseUrl, task, { params });
  }

  update(taskId: string, userId: string, task: UpdateTaskRequest): Observable<Task> {
    const params = new HttpParams().set('userId', userId);
    return this.http.put<Task>(`${this.baseUrl}/${taskId}`, task, { params });
  }

  delete(taskId: string, userId: string): Observable<void> {
    const params = new HttpParams().set('userId', userId);
    return this.http.delete<void>(`${this.baseUrl}/${taskId}`, { params });
  }
}
