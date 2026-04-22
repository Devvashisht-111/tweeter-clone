import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly apiUrl = 'http://localhost:8000/infyusers';

  constructor(private readonly http: HttpClient) {}

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getUserProfile(id: number, currentUserId?: number): Observable<any> {
    const params = currentUserId ? `?currentUserId=${currentUserId}` : '';
    return this.http.get<any>(`${this.apiUrl}/${id}/profile${params}`);
  }

  updateProfile(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}/profile`, data);
  }

  searchUsers(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search?query=${encodeURIComponent(query)}`);
  }

  getUserByUsername(username: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/username/${username}`);
  }
}
