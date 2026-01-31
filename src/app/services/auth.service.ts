import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:8000/auth';
  private token$ = new BehaviorSubject<string | null>(this.getStoredToken());
  private currentUser$ = new BehaviorSubject<User | null>(null);

  constructor(private http: HttpClient) {
    this.loadCurrentUser();
  }

  private getStoredToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  private setToken(token: string): void {
    localStorage.setItem('token', token);
    this.token$.next(token);
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.token$.value;
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }

  register(credentials: AuthCredentials & { name?: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, credentials).pipe(
      tap((response) => {
        this.setToken(response.access_token);
        if (response.user) {
          this.currentUser$.next(response.user);
        }
      }),
      catchError((error) => {
        console.error('Registration failed:', error);
        throw error;
      })
    );
  }

  login(credentials: AuthCredentials): Observable<AuthResponse> {
    const formData = new FormData();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);

    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, formData).pipe(
      tap((response) => {
        this.setToken(response.access_token);
        this.loadCurrentUser();
      }),
      catchError((error) => {
        console.error('Login failed:', error);
        throw error;
      })
    );
  }

  private loadCurrentUser(): void {
    if (this.isAuthenticated()) {
      this.http
        .get<User>(`${this.apiUrl}/me`, {
          headers: this.getAuthHeaders(),
        })
        .pipe(
          tap((user) => {
            this.currentUser$.next(user);
          }),
          catchError((error) => {
            console.error('Failed to load user:', error);
            this.logout();
            return of(null);
          })
        )
        .subscribe();
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.token$.next(null);
    this.currentUser$.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.token$.value;
  }

  getToken(): string | null {
    return this.token$.value;
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  getAuthHeaders$(): Observable<HttpHeaders> {
    return new Observable((observer) => {
      observer.next(this.getAuthHeaders());
      observer.complete();
    });
  }
}
