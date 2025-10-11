import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { UserApiService } from '../../../core/services/user-api.service';
import { AuthService } from '../../../core/services/auth.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private userApiService = inject(UserApiService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  loading = signal(false);
  errorMessage = signal<string | null>(null);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const email = this.loginForm.value.email!;

    this.userApiService.login(email).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.isNew) {
          const dialogRef = this.dialog.open(ConfirmDialogComponent, {
            data: {
              title: 'New User Created',
              message: `Welcome! A new account has been created for ${email}.`
            }
          });
          dialogRef.afterClosed().subscribe(() => {
            this.authService.setUser(response.user);
            this.router.navigate(['/tasks']);
          });
        } else {
          this.authService.setUser(response.user);
          this.router.navigate(['/tasks']);
        }
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set('An error occurred. Please try again.');
      }
    });
  }
}
