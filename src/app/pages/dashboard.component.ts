import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../components/header.component';
import { JobsService, Job } from '../services/jobs.service';
import { signal } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  template: `
    <app-header></app-header>

    <main class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <!-- Header -->
        <div class="mb-12">
          <h1 class="text-4xl font-bold mb-2">Your Conversion Jobs</h1>
          <p class="text-slate-400">Track and manage all your model optimization projects</p>
        </div>

        <!-- Jobs Grid -->
        <div *ngIf="jobs().length > 0; else emptyState" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ng-container *ngFor="let job of jobs()">
            <a [routerLink]="['/jobs', job.id]" class="card-elevated hover:border-soac-accent/50 group cursor-pointer">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h3 class="font-bold text-lg group-hover:text-soac-accent transition-colors">{{ job.name || job.id }}</h3>
                  <p class="text-sm text-slate-400">{{ job.created_at | date }}</p>
                </div>
                <span [ngClass]="getStatusBadgeClass(job.status)" class="badge">
                  {{ job.status }}
                </span>
              </div>

              <div class="mb-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs text-slate-400">Progress</span>
                  <span class="text-xs font-semibold">{{ job.progress }}%</span>
                </div>
                <div class="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-gradient-to-r from-soac-accent to-soac-purple transition-all duration-500"
                    [style.width.%]="job.progress"
                  ></div>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-xs text-slate-500">Model</p>
                  <p class="text-sm font-semibold text-slate-300">{{ job.model_name || 'N/A' }}</p>
                </div>
                <div>
                  <p class="text-xs text-slate-500">Targets</p>
                  <p class="text-sm font-semibold text-slate-300">{{ (job.targets || []).join(', ') || 'N/A' }}</p>
                </div>
              </div>
            </a>
          </ng-container>
        </div>

        <!-- Empty State -->
        <ng-template #emptyState>
          <div class="text-center py-20">
            <div class="w-16 h-16 bg-slate-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2">No jobs yet</h3>
            <p class="text-slate-400 mb-6">Start your first model optimization journey</p>
            <a routerLink="/new" class="btn btn-primary">Create Your First Job</a>
          </div>
        </ng-template>
      </div>
    </main>
  `,
})
export class DashboardComponent implements OnInit {
  jobs = signal<Job[]>([]);

  constructor(private jobsService: JobsService) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobsService.getJobs().subscribe({
      next: (data) => {
        this.jobs.set(data);
      },
      error: (error) => {
        console.error('Failed to load jobs:', error);
      },
    });
  }

  getStatusBadgeClass(status: string): string {
    const baseClass = 'badge';
    switch (status) {
      case 'completed':
        return `${baseClass} badge-success`;
      case 'failed':
        return `${baseClass} badge-error`;
      case 'running':
        return `${baseClass} badge-info`;
      default:
        return `${baseClass} badge-warning`;
    }
  }
}
