import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest { firstName: string; lastName: string; email: string; username: string; password: string; confirmPassword: string; }
export interface ForgotPasswordRequest { email: string; }
export interface UserResponse { id: number; firstName: string; username: string; email: string; bio: string; location: string; website: string; profilePictureUrl: string; coverPhotoUrl: string; followersCount: number; followingCount: number; createdAt: string; }
export interface AuthResponse { token: string; tokenType: string; user: UserResponse; }
export interface ApiResponse { message: string; success: boolean; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = 'http://localhost:8000/infyusers';

  constructor(private readonly http: HttpClient) {}

  register(request: RegisterRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/register`, request);
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('currentUser', JSON.stringify(response.user));
      })
    );
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/forgot-password`, request);
  }

  resetPassword(token: string, newPassword: string): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/reset-password`, null, { params: { token, newPassword } });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean { return !!localStorage.getItem('token'); }

  getCurrentUser(): UserResponse | null {
    const u = localStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
  }

  getToken(): string | null { return localStorage.getItem('token'); }
}
