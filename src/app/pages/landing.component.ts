import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-gradient-to-b from-bg-lighter via-white to-bg-light">
      <!-- Animated background circles -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-bounce-subtle"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/3 rounded-full blur-3xl animate-bounce-subtle" style="animation-delay: 1s"></div>
      </div>

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <!-- Tagline -->
        <div class="mb-6 inline-block">
          <span class="badge badge-info">Intelligent Model Optimization</span>
        </div>

        <!-- Main Heading -->
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-primary animate-slide-up" style="animation-delay: 0.1s">
          Convert & Optimize
          <span class="text-gradient ml-3">Your ML Models</span>
        </h1>

        <!-- Subheading -->
        <p class="text-lg sm:text-xl text-secondary max-w-3xl mx-auto mb-10 animate-slide-up" style="animation-delay: 0.2s">
          Professional model converter for efficient inference. Optimize your models with intelligent compilation, quantization, and deployment readiness.
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-20 animate-slide-up" style="animation-delay: 0.3s">
          <a routerLink="/register" class="btn btn-primary btn-lg">
            Get Started
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a routerLink="/login" class="btn btn-secondary btn-lg">
            Sign In
          </a>
        </div>

        <!-- Hero Image -->
        <div class="relative max-w-4xl mx-auto animate-scroll-in" style="animation-delay: 0.4s">
          <div class="absolute inset-0 bg-gradient-to-br from-accent/10 to-slate-300/10 rounded-2xl blur-2xl"></div>
          <div class="relative bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-2xl p-8 shadow-md">
            <div class="grid grid-cols-3 gap-4">
              <div class="h-32 bg-slate-100 rounded-lg animate-pulse"></div>
              <div class="h-32 bg-slate-100 rounded-lg animate-pulse" style="animation-delay: 0.2s"></div>
              <div class="h-32 bg-slate-100 rounded-lg animate-pulse" style="animation-delay: 0.4s"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 relative bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl sm:text-5xl font-bold mb-4 text-primary">Why Our Converter?</h2>
          <p class="text-secondary text-lg">Professional pipeline for model optimization and deployment</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="card-elevated animate-scroll-in" style="animation-delay: 0.1s">
            <div class="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Optimized Performance</h3>
            <p class="text-secondary">Accelerate inference significantly with intelligent quantization and pruning techniques.</p>
          </div>

          <!-- Feature 2 -->
          <div class="card-elevated animate-scroll-in" style="animation-delay: 0.2s">
            <div class="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Smart Compilation</h3>
            <p class="text-secondary">Automatic target detection. Compile once, deploy to multiple platforms.</p>
          </div>

          <!-- Feature 3 -->
          <div class="card-elevated animate-scroll-in" style="animation-delay: 0.3s">
            <div class="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-2 text-primary">Precise Control</h3>
            <p class="text-secondary">Choose your optimization policy and monitor the conversion pipeline in real-time.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pipeline Section -->
    <section class="py-20 relative bg-bg-light">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl sm:text-5xl font-bold mb-4 text-primary">Conversion Pipeline</h2>
          <p class="text-secondary text-lg">Your model through intelligent optimization stages</p>
        </div>

        <!-- Pipeline Steps -->
        <div class="relative">
          <!-- Connection lines -->
          <div class="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent/20 via-secondary/20 to-accent/20 transform -translate-y-1/2"></div>

          <div class="grid md:grid-cols-5 gap-6 relative z-10">
            <!-- Step 1 -->
            <div class="text-center animate-scroll-in" style="animation-delay: 0.1s">
              <div class="w-16 h-16 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 class="font-bold mb-2 text-primary">Upload</h3>
              <p class="text-sm text-secondary">Choose your ML model</p>
            </div>

            <!-- Step 2 -->
            <div class="text-center animate-scroll-in" style="animation-delay: 0.2s">
              <div class="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-700 font-bold text-xl">
                2
              </div>
              <h3 class="font-bold mb-2 text-primary">Analyze</h3>
              <p class="text-sm text-secondary">Understand model structure</p>
            </div>

            <!-- Step 3 -->
            <div class="text-center animate-scroll-in" style="animation-delay: 0.3s">
              <div class="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-700 font-bold text-xl">
                3
              </div>
              <h3 class="font-bold mb-2 text-primary">Optimize</h3>
              <p class="text-sm text-secondary">Apply intelligent transforms</p>
            </div>

            <!-- Step 4 -->
            <div class="text-center animate-scroll-in" style="animation-delay: 0.4s">
              <div class="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-700 font-bold text-xl">
                4
              </div>
              <h3 class="font-bold mb-2 text-primary">Compile</h3>
              <p class="text-sm text-secondary">Generate deployment artifacts</p>
            </div>

            <!-- Step 5 -->
            <div class="text-center animate-scroll-in" style="animation-delay: 0.5s">
              <div class="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-700 font-bold text-xl">
                5
              </div>
              <h3 class="font-bold mb-2 text-primary">Deploy</h3>
              <p class="text-sm text-secondary">Download & ship to production</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 relative overflow-hidden bg-gradient-to-r from-accent/5 via-slate-200/10 to-accent/5">
      <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <h2 class="text-4xl sm:text-5xl font-bold mb-6 text-primary">Ready to convert your models?</h2>
        <p class="text-lg text-secondary mb-8">Professional model conversion for production-ready inference.</p>
        <a routerLink="/register" class="btn btn-primary btn-lg">
          Get Started Free
          <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </div>
    </section>
  `,
})
export class LandingComponent {}
