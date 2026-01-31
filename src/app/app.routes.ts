import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { AuthGuard } from './guards/auth.guard';
import { DashboardComponent } from './pages/dashboard.component';
import { NewJobComponent } from './pages/new-job.component';
import { JobDetailComponent } from './pages/job-detail.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'new', component: NewJobComponent, canActivate: [AuthGuard] },
  { path: 'jobs/:jobId', component: JobDetailComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' },
];
