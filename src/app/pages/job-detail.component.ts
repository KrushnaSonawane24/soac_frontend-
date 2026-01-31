import { Component, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HeaderComponent } from '../components/header.component';
import { FormatBytesPipe } from '../pipes/format-bytes.pipe';
import { JobsService, Job, JobLog, Artifact } from '../services/jobs.service';
import { interval } from 'rxjs';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FormatBytesPipe],
  template: `
    <app-header></app-header>

    <main class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ng-container *ngIf="job(); else loadingState">
          <!-- Header -->
          <div class="mb-8">
            <div class="flex items-start justify-between mb-6">
              <div>
                <h1 class="text-4xl font-bold mb-2">{{ job()?.name || job()?.id }}</h1>
                <p class="text-slate-400">Created {{ job()?.created_at | date }}</p>
              </div>
              <span [ngClass]="getStatusBadgeClass(job()!.status)" class="badge text-lg">
                {{ job()?.status }}
              </span>
            </div>

            <!-- Progress Bar -->
            <div *ngIf="job()!.status === 'running' || job()!.status === 'pending'">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium">Overall Progress</span>
                <span class="text-sm font-bold text-soac-accent">{{ job()!.progress }}%</span>
              </div>
              <div class="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  class="h-full bg-gradient-to-r from-soac-accent to-soac-purple transition-all duration-500"
                  [style.width.%]="job()!.progress"
                ></div>
              </div>
            </div>
          </div>

          <!-- Main Content Grid -->
          <div class="grid lg:grid-cols-3 gap-8">
            <!-- Left Column: Details & Timeline -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Configuration Details -->
              <div class="card-elevated">
                <h2 class="text-xl font-bold mb-6">Configuration</h2>
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <p class="text-xs text-slate-500 mb-1">MODEL</p>
                    <p class="font-semibold">{{ job()?.model_name || 'N/A' }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-slate-500 mb-1">OPTIMIZATION POLICY</p>
                    <p class="font-semibold">{{ job()?.policy || 'N/A' }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-slate-500 mb-1">TARGET PLATFORMS</p>
                    <p class="font-semibold">{{ (job()?.targets || []).join(', ') || 'N/A' }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-slate-500 mb-1">STATUS</p>
                    <p class="font-semibold">{{ job()?.status }}</p>
                  </div>
                </div>
              </div>

              <!-- Pipeline Timeline -->
              <div class="card-elevated">
                <h2 class="text-xl font-bold mb-6">Pipeline Stages</h2>
                <div class="space-y-4">
                  <ng-container *ngFor="let stage of pipelineStages; let last = last">
                    <div class="flex gap-4">
                      <!-- Timeline connector -->
                      <div class="flex flex-col items-center">
                        <div
                          [ngClass]="getStageClass(stage.id, job()!.progress)"
                          class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        >
                          <span *ngIf="isStageCompleted(stage.id, job()!.progress)">✓</span>
                          <span *ngIf="!isStageCompleted(stage.id, job()!.progress)">{{ stage.id }}</span>
                        </div>
                        <div *ngIf="!last" class="w-1 h-12 bg-slate-700 my-2"></div>
                      </div>

                      <!-- Stage Details -->
                      <div class="flex-1 pb-4">
                        <h3 class="font-semibold mb-1">{{ stage.name }}</h3>
                        <p class="text-sm text-slate-400">{{ stage.description }}</p>
                      </div>
                    </div>
                  </ng-container>
                </div>
              </div>

              <!-- Logs Panel -->
              <div class="card-elevated">
                <h2 class="text-xl font-bold mb-4">Optimization Logs</h2>
                <div class="bg-slate-900 rounded-lg p-4 font-mono text-sm h-80 overflow-y-auto">
                  <div *ngIf="logs().length === 0" class="text-slate-500">
                    <p>No logs yet. Job will show progress here...</p>
                  </div>
                  <div *ngFor="let log of logs()" class="mb-2">
                    <span class="text-slate-500">{{ log.timestamp | date : 'HH:mm:ss' }}</span>
                    <span [ngClass]="getLogLevelClass(log.level)" class="ml-2">{{ log.level }}</span>
                    <span class="text-slate-300 ml-2">{{ log.message }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column: Artifacts & Metrics -->
            <div class="space-y-8">
              <!-- Optimization Metrics -->
              <div class="card-elevated">
                <h2 class="text-xl font-bold mb-6">Optimization Results</h2>
                <div class="space-y-4">
                  <div class="p-4 bg-soac-accent/10 border border-soac-accent/30 rounded-lg">
                    <p class="text-xs text-slate-400 mb-1">COMPRESSION RATIO</p>
                    <p class="text-2xl font-bold text-soac-accent">{{ (job()?.metrics?.compression || 0) | number : '1.1-1' }}x</p>
                  </div>
                  <div class="p-4 bg-soac-purple/10 border border-soac-purple/30 rounded-lg">
                    <p class="text-xs text-slate-400 mb-1">INFERENCE SPEEDUP</p>
                    <p class="text-2xl font-bold text-soac-purple-light">{{ (job()?.metrics?.speedup || 0) | number : '1.1-1' }}x</p>
                  </div>
                </div>
              </div>

              <!-- Downloadable Artifacts -->
              <div class="card-elevated">
                <h2 class="text-xl font-bold mb-4">Artifacts</h2>
                <div *ngIf="artifacts().length > 0; else noArtifacts" class="space-y-3">
                  <ng-container *ngFor="let artifact of artifacts()">
                    <div class="p-3 bg-slate-700/30 rounded-lg flex items-center justify-between hover:bg-slate-700/50 transition-colors">
                      <div class="flex items-center gap-3 flex-1">
                        <svg class="w-5 h-5 text-soac-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <div class="flex-1 min-w-0">
                          <p class="font-medium text-sm truncate">{{ artifact.name }}</p>
                          <p class="text-xs text-slate-500">{{ artifact.size | formatBytes }}</p>
                        </div>
                      </div>
                      <button (click)="downloadArtifact(artifact)" class="btn btn-ghost btn-sm">
                        Download
                      </button>
                    </div>
                  </ng-container>
                </div>
                <ng-template #noArtifacts>
                  <p class="text-sm text-slate-400">Artifacts will appear here when job completes</p>
                </ng-template>
              </div>
            </div>
          </div>
        </ng-container>

        <!-- Loading State -->
        <ng-template #loadingState>
          <div class="text-center py-20">
            <svg class="w-12 h-12 animate-spin text-soac-accent mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.581 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <p class="text-slate-400">Loading job details...</p>
          </div>
        </ng-template>
      </div>
    </main>
  `,
})
export class JobDetailComponent implements OnInit {
  job = signal<Job | null>(null);
  logs = signal<JobLog[]>([]);
  artifacts = signal<Artifact[]>([]);

  pipelineStages = [
    { id: 1, name: 'Model Upload', description: 'Processing uploaded model file' },
    { id: 2, name: 'Analysis', description: 'Analyzing model architecture' },
    { id: 3, name: 'Optimization', description: 'Applying optimization transforms' },
    { id: 4, name: 'Compilation', description: 'Compiling optimized model' },
    { id: 5, name: 'Validation', description: 'Validating outputs' },
  ];

  constructor(
    private route: ActivatedRoute,
    private jobsService: JobsService
  ) {}

  ngOnInit() {
    const jobId = this.route.snapshot.paramMap.get('jobId');
    if (jobId) {
      this.loadJobDetail(jobId);
      this.loadLogs(jobId);
      this.loadArtifacts(jobId);

      // Poll for updates every 2 seconds
      interval(2000).subscribe(() => {
        this.loadJobDetail(jobId);
        this.loadLogs(jobId);
      });
    }
  }

  loadJobDetail(jobId: string) {
    this.jobsService.getJob(jobId).subscribe({
      next: (data) => {
        this.job.set(data);
      },
      error: (error) => {
        console.error('Failed to load job:', error);
      },
    });
  }

  loadLogs(jobId: string) {
    this.jobsService.getJobLogs(jobId).subscribe({
      next: (data) => {
        this.logs.set(data);
      },
      error: (error) => {
        console.error('Failed to load logs:', error);
      },
    });
  }

  loadArtifacts(jobId: string) {
    this.jobsService.getArtifacts(jobId).subscribe({
      next: (data) => {
        this.artifacts.set(data);
      },
      error: (error) => {
        console.error('Failed to load artifacts:', error);
      },
    });
  }

  downloadArtifact(artifact: Artifact) {
    const jobId = this.route.snapshot.paramMap.get('jobId');
    if (jobId) {
      this.jobsService.downloadArtifact(jobId, artifact.id).subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = artifact.name;
          link.click();
          window.URL.revokeObjectURL(url);
        },
        error: (error) => {
          console.error('Failed to download artifact:', error);
        },
      });
    }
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

  getLogLevelClass(level: string): string {
    switch (level.toUpperCase()) {
      case 'ERROR':
        return 'text-red-400';
      case 'WARNING':
        return 'text-amber-400';
      case 'INFO':
        return 'text-slate-400';
      default:
        return 'text-soac-accent';
    }
  }

  getStageClass(stageId: number, progress: number): string {
    const progressStage = Math.floor(progress / 20);
    if (stageId < progressStage) {
      return 'bg-gradient-to-r from-soac-accent to-soac-purple';
    }
    return 'bg-slate-700';
  }

  isStageCompleted(stageId: number, progress: number): boolean {
    const progressStage = Math.floor(progress / 20);
    return stageId < progressStage;
  }
}
