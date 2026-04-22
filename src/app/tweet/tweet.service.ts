import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class TweetService {

  private readonly baseUrl = 'http://localhost:8001/tweets';

  private readonly mediaUrl = 'http://localhost:8002/media';

  constructor(private readonly http: HttpClient) {}

  createTweet(data: any): Observable<any> {

    return this.http.post<any>(`${this.baseUrl}/tweet`, data);

  }

  uploadMedia(file: File): Observable<any> {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<any>(`${this.mediaUrl}/upload`, formData);

  }

  getAllTweets(): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/all`);

  }

  getTweetById(tweetId: number): Observable<any> {

    return this.http.get<any>(`${this.baseUrl}/${tweetId}`);

  }

  getTweetsByUser(userId: number): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);

  }

  getTweetsByUserId(userId: number): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);

  }

  getTimeline(userId: number): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/timeline/${userId}`);

  }

  updateTweet(tweetId: number, data: any): Observable<any> {

    return this.http.put<any>(`${this.baseUrl}/update/${tweetId}`, data);

  }

  deleteTweet(tweetId: number, userId: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/delete/${tweetId}?userId=${userId}`);

  }

  likeTweet(tweetId: number, userId: number): Observable<any> {

    return this.http.post(`${this.baseUrl}/${tweetId}/like?userId=${userId}`, {});

  }

  dislikeTweet(tweetId: number, userId: number): Observable<any> {

    return this.http.post(`${this.baseUrl}/${tweetId}/dislike?userId=${userId}`, {});

  }

  getLikeCount(tweetId: number): Observable<number> {

    return this.http.get<number>(`${this.baseUrl}/${tweetId}/likes`);

  }

  getDislikeCount(tweetId: number): Observable<number> {

    return this.http.get<number>(`${this.baseUrl}/${tweetId}/dislikes`);

  }

  getTrendingHashtags(): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/hashtags/trending`);

  }

  searchByHashtag(tag: string): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/search/hashtag?tag=${encodeURIComponent(tag)}`);

  }

  searchByContent(text: string): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/search/content?text=${encodeURIComponent(text)}`);

  }

  addComment(tweetIdOrData: number | { tweetId: number; userId: number; commentText: string }, userId?: number, commentText?: string): Observable<any> {

    const body = typeof tweetIdOrData === 'object'

      ? tweetIdOrData

      : { tweetId: tweetIdOrData, userId, commentText };

    return this.http.post<any>(`${this.baseUrl}/comments`, body);

  }

  getComments(tweetId: number): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/${tweetId}/comments`);

  }

  deleteComment(commentId: number, userId: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/comments/${commentId}?userId=${userId}`);

  }

  getCommentCount(tweetId: number): Observable<number> {

    return this.http.get<number>(`${this.baseUrl}/${tweetId}/comments/count`);

  }

}