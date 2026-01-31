import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HeaderComponent } from '../components/header.component';
import { JobsService } from '../services/jobs.service';

@Component({
  selector: 'app-new-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, HeaderComponent],
  template: `
    <app-header></app-header>

    <main class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <!-- Header -->
        <div class="mb-12">
          <h1 class="text-4xl font-bold mb-2">Create New Optimization Job</h1>
          <p class="text-slate-400">Upload your ML model and configure optimization parameters</p>
        </div>

        <!-- Stepper -->
        <div class="mb-12">
          <div class="flex items-center justify-between mb-8">
            <ng-container *ngFor="let step of steps; let last = last">
              <div class="flex items-center" [class.flex-1]="!last">
                <!-- Step Circle -->
                <div
                  [ngClass]="step.id <= currentStep() ? 'bg-gradient-to-r from-soac-accent to-soac-purple' : 'bg-slate-700'"
                  class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                >
                  <span *ngIf="step.id < currentStep()" class="text-lg">✓</span>
                  <span *ngIf="step.id >= currentStep()">{{ step.id }}</span>
                </div>

                <!-- Step Label -->
                <p class="text-sm font-medium text-slate-300 ml-3">{{ step.label }}</p>

                <!-- Connector Line -->
                <div *ngIf="!last" class="flex-1 h-px bg-slate-700 mx-4" [class.bg-soac-accent]="step.id < currentStep()"></div>
              </div>
            </ng-container>
          </div>
        </div>

        <!-- Form Container -->
        <div class="card-elevated">
          <form [formGroup]="jobForm" (ngSubmit)="onSubmit()">
            <!-- Step 1: Upload -->
            <div *ngIf="currentStep() === 1">
              <h2 class="text-2xl font-bold mb-6">Upload Model File</h2>
              <div class="space-y-6">
                <!-- File Upload -->
                <div class="border-2 border-dashed border-slate-600 rounded-xl p-12 text-center hover:border-soac-accent transition-colors">
                  <input
                    type="file"
                    #fileInput
                    (change)="onFileSelected($event)"
                    hidden
                    accept=".h5,.pb,.pth,.onnx,.tflite"
                    formControlName="file"
                  />
                  <svg class="w-12 h-12 text-slate-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />
                  </svg>
                  <h3 class="text-lg font-semibold mb-2">Drop your model file here</h3>
                  <p class="text-slate-400 text-sm mb-4">Supported: .h5, .pb, .pth, .onnx, .tflite (up to 500MB)</p>
                  <button type="button" (click)="fileInput.click()" class="btn btn-primary">Browse Files</button>
                  <p *ngIf="selectedFileName()" class="text-sm text-soac-accent mt-4">✓ {{ selectedFileName() }}</p>
                </div>

                <!-- File Details -->
                <div *ngIf="selectedFileName()" class="p-4 bg-soac-accent/10 border border-soac-accent/30 rounded-lg">
                  <p class="text-sm text-slate-300">
                    <span class="font-semibold">Selected:</span> {{ selectedFileName() }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 2: Targets -->
            <div *ngIf="currentStep() === 2">
              <h2 class="text-2xl font-bold mb-6">Select Optimization Targets</h2>
              <div class="space-y-4">
                <p class="text-slate-400">Choose which platforms you want to optimize for:</p>
                <div class="grid md:grid-cols-2 gap-4">
                  <label *ngFor="let target of availableTargets" class="flex items-center p-4 border border-slate-700 rounded-lg hover:border-soac-accent cursor-pointer transition-colors">
                    <input type="checkbox" [value]="target" (change)="onTargetChange($event)" class="w-4 h-4 rounded border-slate-600 bg-slate-800" />
                    <span class="ml-3 font-medium">{{ target }}</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Step 3: Policy -->
            <div *ngIf="currentStep() === 3">
              <h2 class="text-2xl font-bold mb-6">Optimization Policy</h2>
              <div class="space-y-4">
                <p class="text-slate-400">Choose your optimization strategy:</p>
                <div class="space-y-3">
                  <label *ngFor="let policy of availablePolicies" class="flex items-center p-4 border border-slate-700 rounded-lg hover:border-soac-accent cursor-pointer transition-colors">
                    <input type="radio" [value]="policy.value" name="policy" (change)="onPolicyChange(policy.value)" class="w-4 h-4 rounded-full border-slate-600 bg-slate-800" />
                    <div class="ml-4">
                      <p class="font-medium">{{ policy.label }}</p>
                      <p class="text-sm text-slate-400">{{ policy.description }}</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <!-- Step 4: Review -->
            <div *ngIf="currentStep() === 4">
              <h2 class="text-2xl font-bold mb-6">Review Configuration</h2>
              <div class="space-y-4">
                <div class="p-4 bg-slate-700/30 rounded-lg">
                  <p class="text-xs text-slate-400 mb-1">MODEL FILE</p>
                  <p class="font-semibold">{{ selectedFileName() }}</p>
                </div>
                <div class="p-4 bg-slate-700/30 rounded-lg">
                  <p class="text-xs text-slate-400 mb-1">TARGETS</p>
                  <p class="font-semibold">{{ selectedTargets().join(', ') || 'None selected' }}</p>
                </div>
                <div class="p-4 bg-slate-700/30 rounded-lg">
                  <p class="text-xs text-slate-400 mb-1">POLICY</p>
                  <p class="font-semibold">{{ selectedPolicy() }}</p>
                </div>
              </div>
            </div>

            <!-- Step 5: Start -->
            <div *ngIf="currentStep() === 5">
              <h2 class="text-2xl font-bold mb-6">Ready to Optimize</h2>
              <div class="text-center py-8">
                <div class="w-16 h-16 bg-gradient-to-br from-soac-accent to-soac-purple rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p class="text-lg text-slate-300 mb-2">Your job is ready to start</p>
                <p class="text-slate-400">Click the button below to begin the optimization pipeline</p>
              </div>
            </div>

            <!-- Navigation Buttons -->
            <div class="flex gap-4 mt-8 pt-8 border-t border-slate-700">
              <button
                type="button"
                (click)="previousStep()"
                *ngIf="currentStep() > 1"
                class="btn btn-secondary"
              >
                Previous
              </button>
              <button
                type="button"
                (click)="nextStep()"
                *ngIf="currentStep() < 5"
                [disabled]="!isStepValid()"
                class="btn btn-primary"
              >
                Next
              </button>
              <button
                type="submit"
                *ngIf="currentStep() === 5"
                [disabled]="isSubmitting()"
                class="btn btn-primary"
              >
                <span *ngIf="!isSubmitting()">Start Optimization</span>
                <span *ngIf="isSubmitting()" class="flex items-center gap-2">
                  <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.581 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Starting...
                </span>
              </button>
            </div>

            <!-- Error Message -->
            <div *ngIf="errorMessage()" class="mt-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p class="text-red-300 text-sm">{{ errorMessage() }}</p>
            </div>
          </form>
        </div>
      </div>
    </main>
  `,
})
export class NewJobComponent {
  currentStep = signal(1);
  selectedFileName = signal<string | null>(null);
  selectedTargets = signal<string[]>([]);
  selectedPolicy = signal<string>('balanced');
  isSubmitting = signal(false);
  errorMessage = signal<string | null>(null);

  jobForm: FormGroup;
  
  steps = [
    { id: 1, label: 'Upload Model' },
    { id: 2, label: 'Select Targets' },
    { id: 3, label: 'Choose Policy' },
    { id: 4, label: 'Review' },
    { id: 5, label: 'Start' },
  ];

  availableTargets = ['CPU', 'GPU (NVIDIA)', 'TPU', 'Mobile', 'Edge'];
  availablePolicies = [
    { value: 'aggressive', label: 'Aggressive', description: 'Maximum compression, potential accuracy loss' },
    { value: 'balanced', label: 'Balanced', description: 'Balance between speed and accuracy' },
    { value: 'conservative', label: 'Conservative', description: 'Minimal accuracy loss, less compression' },
  ];

  constructor(
    private fb: FormBuilder,
    private jobsService: JobsService,
    private router: Router
  ) {
    this.jobForm = this.fb.group({
      file: [null, Validators.required],
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.selectedFileName.set(file.name);
      this.jobForm.patchValue({ file });
    }
  }

  onTargetChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const targets = this.selectedTargets();
    if (checkbox.checked) {
      targets.push(checkbox.value);
    } else {
      targets.splice(targets.indexOf(checkbox.value), 1);
    }
    this.selectedTargets.set([...targets]);
  }

  onPolicyChange(value: string) {
    this.selectedPolicy.set(value);
  }

  isStepValid(): boolean {
    switch (this.currentStep()) {
      case 1:
        return !!this.selectedFileName();
      case 2:
        return this.selectedTargets().length > 0;
      case 3:
        return !!this.selectedPolicy();
      case 4:
        return true;
      default:
        return false;
    }
  }

  nextStep() {
    if (this.currentStep() < 5 && this.isStepValid()) {
      this.currentStep.set(this.currentStep() + 1);
    }
  }

  previousStep() {
    if (this.currentStep() > 1) {
      this.currentStep.set(this.currentStep() - 1);
    }
  }

  onSubmit() {
    if (!this.jobForm.valid) return;

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const file = this.jobForm.get('file')?.value;
    const targets = this.selectedTargets();
    const policy = this.selectedPolicy();

    this.jobsService.createJob(file, targets, policy).subscribe({
      next: (job) => {
        this.isSubmitting.set(false);
        this.router.navigate(['/jobs', job.id]);
      },
      error: (error) => {
        this.isSubmitting.set(false);
        this.errorMessage.set(error.error?.detail || 'Failed to create job. Please try again.');
      },
    });
  }
}
