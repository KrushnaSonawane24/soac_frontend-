import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RainTextBackgroundComponent } from '../components/rain-text-background.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, RainTextBackgroundComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gradient-to-br from-bg-lighter via-white to-bg-light">
      <!-- Raining text animation background -->
      <app-rain-text-background></app-rain-text-background>

      <!-- Animated background elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/2 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 w-full max-w-md animate-fade-in">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center gap-2 mb-6">
            <div class="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-lg">⚙</span>
            </div>
            <span class="text-2xl font-bold text-gradient">ModelHub</span>
          </div>
          <h1 class="text-3xl font-bold mb-2 text-primary">Welcome Back</h1>
          <p class="text-secondary">Sign in to your account to continue</p>
        </div>

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <!-- Email Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">Email Address</label>
            <input
              type="email"
              formControlName="email"
              placeholder="you@example.com"
              class="input"
              [class.border-red-500]="email.invalid && (email.dirty || email.touched)"
            />
            <ng-container *ngIf="email.invalid && (email.dirty || email.touched)">
              <p class="text-red-600 text-xs mt-1">Please enter a valid email address</p>
            </ng-container>
          </div>

          <!-- Password Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">Password</label>
            <input
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="password"
              placeholder="••••••••"
              class="input"
              [class.border-red-500]="password.invalid && (password.dirty || password.touched)"
            />
            <ng-container *ngIf="password.invalid && (password.dirty || password.touched)">
              <p class="text-red-600 text-xs mt-1">Password is required</p>
            </ng-container>
          </div>

          <!-- Remember & Forgot -->
          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="w-4 h-4 rounded border-slate-300 bg-white" />
              <span class="text-secondary">Remember me</span>
            </label>
            <a href="#" class="text-accent hover:text-accent-dark transition-colors">Forgot password?</a>
          </div>

          <!-- Error Message -->
          <div *ngIf="errorMessage()" class="p-4 bg-red-100 border border-red-200 rounded-lg">
            <p class="text-red-700 text-sm">{{ errorMessage() }}</p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            [disabled]="isLoading() || !loginForm.valid"
            class="btn btn-primary btn-lg w-full mt-6"
          >
            <span *ngIf="!isLoading()">Sign In</span>
            <span *ngIf="isLoading()" class="flex items-center gap-2">
              <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.581 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Signing in...
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-8">
          <div class="divider"></div>
        </div>

        <!-- Sign Up Link -->
        <p class="text-center text-secondary">
          Don't have an account?
          <a routerLink="/register" class="text-accent hover:text-accent-dark transition-colors font-semibold">
            Sign up
          </a>
        </p>
      </div>
    </div>
  `,
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() {
    return this.loginForm.get('email')!;
  }

  get password() {
    return this.loginForm.get('password')!;
  }

  onSubmit() {
    if (!this.loginForm.valid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.detail || 'Login failed. Please try again.');
      },
    });
  }
}
