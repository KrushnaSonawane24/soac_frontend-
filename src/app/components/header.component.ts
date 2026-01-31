import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="sticky top-0 z-50 border-b border-slate-300/50 backdrop-blur-md bg-white/95">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2 cursor-pointer" [routerLink]="isAuthenticated() ? '/dashboard' : '/'">
          <div class="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">⚙</span>
          </div>
          <span class="text-xl font-bold text-gradient">ModelHub</span>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center gap-8">
          <ng-container *ngIf="!isAuthenticated()">
            <a routerLink="/" class="text-secondary hover:text-primary transition-colors text-sm font-medium">Home</a>
            <a routerLink="/login" class="text-secondary hover:text-primary transition-colors text-sm font-medium">Sign In</a>
            <a routerLink="/register" class="btn btn-primary btn-sm">Get Started</a>
          </ng-container>
          <ng-container *ngIf="isAuthenticated()">
            <a routerLink="/dashboard" class="text-secondary hover:text-primary transition-colors text-sm font-medium">Dashboard</a>
            <a routerLink="/new" class="btn btn-primary btn-sm">New Conversion</a>
            <button (click)="logout()" class="btn btn-secondary btn-sm">Sign Out</button>
          </ng-container>
        </div>

        <!-- Mobile Menu Button -->
        <button class="md:hidden btn btn-ghost btn-sm">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  `,
})
export class HeaderComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router) {}

  isAuthenticated() {
    return this.authService.isAuthenticated();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  ngOnInit() {}
}
