import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TweetService } from '../tweet.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tweet-detail',
  templateUrl: './tweet-detail.component.html',
  styleUrls: ['./tweet-detail.component.css']
})
export class TweetDetailComponent implements OnInit {
  tweet: any = null;
  comments: any[] = [];
  isLoading = true;
  newComment = '';
  isPosting = false;
  currentUserId!: number;
  likeCount = 0;
  dislikeCount = 0;
  isLiked = false;
  isDisliked = false;
  isOwner = false;
  isEditing = false;
  editContent = '';

  constructor(private readonly route: ActivatedRoute, private readonly router: Router, private readonly tweetService: TweetService, private readonly http: HttpClient) { }

  ngOnInit(): void {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.currentUserId = cu.id;
    const tweetId = +this.route.snapshot.paramMap.get('id')!;
    this.loadTweet(tweetId);
  }

  loadTweet(tweetId: number): void {
    this.isLoading = true;
    // Try direct endpoint first, fall back to getAllTweets+find
    this.tweetService.getTweetById(tweetId).subscribe({
      next: (t) => this.onTweetLoaded(t),
      error: () => {
        this.tweetService.getAllTweets().subscribe({
          next: (tweets) => {
            const found = (tweets || []).find((t: any) => t.tweetId === tweetId);
            this.onTweetLoaded(found || null);
          },
          error: () => { this.isLoading = false; }
        });
      }
    });
  }

  onTweetLoaded(tweet: any): void {
    this.tweet = tweet;
    if (this.tweet) {
      this.likeCount = this.tweet.likeCount ?? 0;
      this.dislikeCount = this.tweet.dislikeCount ?? 0;
      this.isOwner = this.tweet.userId === this.currentUserId;

      this.http.get<any>(`http://localhost:8000/infyusers/${this.tweet.userId}`).subscribe({

        next: (user) => {

          this.tweet.firstName = user.firstName;

          this.tweet.lastName = user.lastName;

          this.tweet.username = user.username;

          this.tweet.profilePictureUrl=user.profilePictureUrl;


        },

        error: () => { }

      });

      this.loadComments();
    }
    this.isLoading = false;
  }

  loadComments(): void {
    this.tweetService.getComments(this.tweet.tweetId).subscribe({
      next: (c) => this.comments = c || [],
      error: () => { }
    });
  }

  goBack(): void { this.router.navigate(['/dashboard/home']); }

  startEdit(): void { this.editContent = this.tweet.content; this.isEditing = true; }
  cancelEdit(): void { this.isEditing = false; }
  saveEdit(): void {
    if (!this.editContent.trim() || this.editContent.length > 280) return;
    this.tweetService.updateTweet(this.tweet.tweetId, { content: this.editContent, userId: this.currentUserId }).subscribe({
      next: () => { this.tweet.content = this.editContent; this.isEditing = false; },
      error: () => { }
    });
  }

  likeToggle(): void {
    this.tweetService.likeTweet(this.tweet.tweetId, this.currentUserId).subscribe({
      next: () => {
        if (this.isLiked) { this.likeCount--; this.isLiked = false; }
        else { this.likeCount++; this.isLiked = true; if (this.isDisliked) { this.dislikeCount--; this.isDisliked = false; } }
      }, error: () => { }
    });
  }

  dislikeToggle(): void {
    this.tweetService.dislikeTweet(this.tweet.tweetId, this.currentUserId).subscribe({
      next: () => {
        if (this.isDisliked) { this.dislikeCount--; this.isDisliked = false; }
        else { this.dislikeCount++; this.isDisliked = true; if (this.isLiked) { this.likeCount--; this.isLiked = false; } }
      }, error: () => { }
    });
  }

  deleteTweet(): void {
    if (!this.isOwner) return;
    this.tweetService.deleteTweet(this.tweet.tweetId, this.currentUserId).subscribe({
      next: () => { void this.router.navigate(['/dashboard/home']); },
      error: () => { }
    });
  }

  postComment(): void {
    if (!this.newComment.trim() || this.isPosting) return;
    this.isPosting = true;
    this.tweetService.addComment({ tweetId: this.tweet.tweetId, userId: this.currentUserId, commentText: this.newComment }).subscribe({
      next: (c) => { this.comments.unshift(c); this.newComment = ''; this.isPosting = false; },
      error: () => { this.isPosting = false; }
    });
  }

  deleteComment(commentId: number): void {
    this.tweetService.deleteComment(commentId, this.currentUserId).subscribe({
      next: () => { this.comments = this.comments.filter(c => c.commentId !== commentId); },
      error: () => { }
    });
  }
}
