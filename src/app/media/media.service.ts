import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private readonly baseUrl = 'http://localhost:8002/media';

  constructor(private readonly http: HttpClient) {}

  uploadMedia(tweetId: number, userId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tweetId', tweetId.toString());
    formData.append('userId', userId.toString());
    return this.http.post<any>(`${this.baseUrl}/upload`, formData);
  }

  getMediaByTweet(tweetId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/tweet/${tweetId}`);
  }

  getMediaByUser(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }

  deleteMedia(mediaId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${mediaId}`);
  }
}
