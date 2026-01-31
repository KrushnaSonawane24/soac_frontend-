import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RainTextBackgroundComponent } from '../components/rain-text-background.component';

function passwordMatchValidator(control: AbstractControl): { [key: string]: any } | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null;
  }

  return password.value === confirmPassword.value ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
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
          <h1 class="text-3xl font-bold mb-2 text-primary">Create Account</h1>
          <p class="text-secondary">Join our model conversion platform</p>
        </div>

        <!-- Registration Form -->
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <!-- Full Name -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">Full Name</label>
            <input
              type="text"
              formControlName="name"
              placeholder="John Doe"
              class="input"
              [class.border-red-500]="name.invalid && (name.dirty || name.touched)"
            />
            <ng-container *ngIf="name.invalid && (name.dirty || name.touched)">
              <p class="text-red-600 text-xs mt-1">Full name is required</p>
            </ng-container>
          </div>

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
            <p class="text-secondary text-xs mt-1">At least 8 characters</p>
            <ng-container *ngIf="password.invalid && (password.dirty || password.touched)">
              <p class="text-red-600 text-xs mt-1">Password must be at least 8 characters</p>
            </ng-container>
          </div>

          <!-- Confirm Password Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">Confirm Password</label>
            <input
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="confirmPassword"
              placeholder="••••••••"
              class="input"
              [class.border-red-500]="confirmPassword.invalid && (confirmPassword.dirty || confirmPassword.touched)"
            />
            <ng-container *ngIf="registerForm.hasError('passwordMismatch') && (confirmPassword.dirty || confirmPassword.touched)">
              <p class="text-red-600 text-xs mt-1">Passwords do not match</p>
            </ng-container>
          </div>

          <!-- Terms & Conditions -->
          <label class="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" class="w-4 h-4 rounded border-slate-300 bg-white mt-1" required />
            <span class="text-sm text-secondary">
              I agree to the
              <a href="#" class="text-accent hover:text-accent-dark transition-colors">Terms of Service</a>
              and
              <a href="#" class="text-accent hover:text-accent-dark transition-colors">Privacy Policy</a>
            </span>
          </label>

          <!-- Error Message -->
          <div *ngIf="errorMessage()" class="p-4 bg-red-100 border border-red-200 rounded-lg">
            <p class="text-red-700 text-sm">{{ errorMessage() }}</p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            [disabled]="isLoading() || !registerForm.valid"
            class="btn btn-primary btn-lg w-full mt-6"
          >
            <span *ngIf="!isLoading()">Create Account</span>
            <span *ngIf="isLoading()" class="flex items-center gap-2 justify-center">
              <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.581 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Creating account...
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-8">
          <div class="divider"></div>
        </div>

        <!-- Sign In Link -->
        <p class="text-center text-secondary">
          Already have an account?
          <a routerLink="/login" class="text-accent hover:text-accent-dark transition-colors font-semibold">
            Sign in
          </a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group(
      {
        name: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: passwordMatchValidator }
    );
  }

  get name() {
    return this.registerForm.get('name')!;
  }

  get email() {
    return this.registerForm.get('email')!;
  }

  get password() {
    return this.registerForm.get('password')!;
  }

  get confirmPassword() {
    return this.registerForm.get('confirmPassword')!;
  }

  onSubmit() {
    if (!this.registerForm.valid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const { confirmPassword, ...credentials } = this.registerForm.value;

    this.authService.register(credentials).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.detail || 'Registration failed. Please try again.');
      },
    });
  }
}
