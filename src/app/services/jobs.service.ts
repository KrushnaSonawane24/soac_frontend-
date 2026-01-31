import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface JobMetadata {
  [key: string]: any;
}

export interface Job {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  created_at: string;
  updated_at: string;
  model_name?: string;
  targets?: string[];
  policy?: string;
  metrics?: {
    compression: number;
    speedup: number;
  };
}

export interface JobLog {
  id: string;
  timestamp: string;
  level: string;
  message: string;
  stage?: string;
}

export interface Artifact {
  id: string;
  name: string;
  type: string;
  size: number;
  created_at: string;
  url?: string;
}

@Injectable({
  providedIn: 'root',
})
export class JobsService {
  private readonly apiUrl = 'http://localhost:8000/jobs';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
  }

  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(this.apiUrl, {
      headers: this.getHeaders(),
    });
  }

  getJob(jobId: string): Observable<Job> {
    return this.http.get<Job>(`${this.apiUrl}/${jobId}`, {
      headers: this.getHeaders(),
    });
  }

  createJob(file: File, targets: string[], policy: string): Observable<Job> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('targets', JSON.stringify(targets));
    formData.append('policy', policy);

    return this.http.post<Job>(this.apiUrl, formData, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${this.authService.getToken()}`,
      }),
    });
  }

  getJobLogs(jobId: string): Observable<JobLog[]> {
    return this.http.get<JobLog[]>(`${this.apiUrl}/${jobId}/logs`, {
      headers: this.getHeaders(),
    });
  }

  downloadArtifact(jobId: string, artifactId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${jobId}/artifacts/${artifactId}`, {
      headers: this.getHeaders(),
      responseType: 'blob',
    });
  }

  getArtifacts(jobId: string): Observable<Artifact[]> {
    return this.http.get<Artifact[]>(`${this.apiUrl}/${jobId}/artifacts`, {
      headers: this.getHeaders(),
    });
  }
}
