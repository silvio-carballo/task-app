import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../../core/services/auth.service';
import { TaskApiService } from '../../../core/services/task-api.service';
import { Task, TaskFilters } from '../../../core/models/task.model';
import { TaskFormDialogComponent } from '../task-form-dialog/task-form-dialog.component';
import { TaskItemComponent } from '../task-item/task-item.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    TaskItemComponent
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  private authService = inject(AuthService);
  private taskApiService = inject(TaskApiService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  tasks = signal<Task[]>([]);
  loading = signal(false);
  currentUser = this.authService.currentUser;

  filters: TaskFilters = {};
  searchText = '';
  categories = ['general', 'work', 'personal', 'shopping', 'health'];
  priorities = ['low', 'medium', 'high'];

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    const user = this.currentUser();
    if (!user) return;

    this.loading.set(true);
    this.taskApiService.getAll(user.id, this.filters).subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  applyFilters(): void {
    this.filters.search = this.searchText || undefined;
    this.loadTasks();
  }

  clearFilters(): void {
    this.filters = {};
    this.searchText = '';
    this.loadTasks();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '500px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createTask(result);
      }
    });
  }

  openEditDialog(task: Task): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '500px',
      data: { mode: 'edit', task }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateTask(task.id, result);
      }
    });
  }

  createTask(taskData: { title: string; description: string }): void {
    const user = this.currentUser();
    if (!user) return;

    this.taskApiService.create(user.id, taskData).subscribe({
      next: () => {
        this.loadTasks();
      }
    });
  }

  updateTask(taskId: string, updates: any): void {
    const user = this.currentUser();
    if (!user) return;

    this.taskApiService.update(taskId, user.id, updates).subscribe({
      next: () => {
        this.loadTasks();
      }
    });
  }

  toggleComplete(task: Task): void {
    const user = this.currentUser();
    if (!user) return;

    this.taskApiService.update(task.id, user.id, { completed: !task.completed }).subscribe({
      next: () => {
        this.loadTasks();
      }
    });
  }

  deleteTask(task: Task): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Task',
        message: 'Are you sure you want to delete this task?',
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        const user = this.currentUser();
        if (!user) return;

        this.taskApiService.delete(task.id, user.id).subscribe({
          next: () => {
            this.loadTasks();
          }
        });
      }
    });
  }

  logout(): void {
    this.authService.clearUser();
    this.router.navigate(['/login']);
  }
}
