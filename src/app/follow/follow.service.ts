import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FollowService {
  private readonly baseUrl = 'http://localhost:8004/infyfollows';

  constructor(private readonly http: HttpClient) {}

  follow(followerId: number, followingId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/follow?followerId=${followerId}&followingId=${followingId}`, {});
  }

  unfollow(followerId: number, followingId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/unfollow?followerId=${followerId}&followingId=${followingId}`);
  }

  getFollowers(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`${this.baseUrl}/followers/${userId}`);
  }

  getFollowing(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`${this.baseUrl}/following/${userId}`);
  }

  getStats(userId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/stats/${userId}`);
  }

  isFollowing(followerId: number, followingId: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/${followerId}/is-following/${followingId}`);
  }
}
