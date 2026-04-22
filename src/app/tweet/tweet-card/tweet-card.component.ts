import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { Router } from '@angular/router';

import { TweetService } from '../tweet.service';

import { HttpClient } from '@angular/common/http';

@Component({

  selector: 'app-tweet-card',

  templateUrl: './tweet-card.component.html',

  styleUrls: ['./tweet-card.component.css']

})

export class TweetCardComponent implements OnInit {

  @Input() tweet!: any;



  showComments = false;

  newComment = '';

  comments: any[] = [];

  likeCount = 0;

  dislikeCount = 0;

  isLiked = false;

  isDisliked = false;

  isOwner = false;

  currentUserId!: number;

  isEditing = false;

  editContent = '';

  constructor(private readonly tweetService: TweetService, private readonly router: Router, private readonly http: HttpClient) { }

  ngOnInit(): void {

    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

    this.currentUserId = cu.id;

    this.isOwner = this.tweet.userId === this.currentUserId;

    if (!this.tweet.firstName && !this.tweet.username) {

      this.http.get<any>(`http://localhost:8000/infyusers/${this.tweet.userId}`).subscribe({

        next: (user) => {

          this.tweet.firstName = user.firstName;

          this.tweet.lastName = user.lastName;

          this.tweet.username = user.username;

          this.tweet.profilePictureUrl=user.profilePictureUrl;

        },

        error: () => { }

      });

    }

    this.tweetService.getLikeCount(this.tweet.tweetId).subscribe({

      next: (count) => { this.likeCount = count ?? 0; },

      error: () => { this.likeCount = 0; }

    });

    this.tweetService.getDislikeCount(this.tweet.tweetId).subscribe({

      next: (count) => { this.dislikeCount = count ?? 0; },

      error: () => { this.dislikeCount = 0; }

    });

  }

  getDisplayName(): string {

    if (this.tweet.username) return '@' + this.tweet.username;

    if (this.tweet.firstName) return this.tweet.firstName;

    return 'User #' + this.tweet.userId;

  }

  goToTweetDetail(): void {

    this.router.navigate(['/tweet', this.tweet.tweetId]);

  }

  toggleComments(): void {

    this.showComments = !this.showComments;

    if (this.showComments && this.comments.length === 0) {

      this.tweetService.getComments(this.tweet.tweetId).subscribe({

        next: (c) => this.comments = c || [],

        error: () => { }

      });

    }

  }

  likeToggle(): void {

    if (this.isLiked) {

      this.isLiked = false;

      this.likeCount--;

    } else {

      this.isLiked = true;

      this.likeCount++;

      if (this.isDisliked) { this.isDisliked = false; this.dislikeCount--; }

    }

    this.tweetService.likeTweet(this.tweet.tweetId, this.currentUserId).subscribe({ error: () => {} });

  }

  dislikeToggle(): void {

    if (this.isDisliked) {

      this.isDisliked = false;

      this.dislikeCount--;

    } else {

      this.isDisliked = true;

      this.dislikeCount++;

      if (this.isLiked) { this.isLiked = false; this.likeCount--; }

    }

    this.tweetService.dislikeTweet(this.tweet.tweetId, this.currentUserId).subscribe({ error: () => {} });

  }

  @Output() deleted = new EventEmitter<number>();
  deleteTweet(): void {

    if (!this.isOwner) return;

    this.tweetService.deleteTweet(this.tweet.tweetId, this.currentUserId).subscribe({

      next: () => { this.deleted.emit(this.tweet.tweetId); },

      error: () => { }

    });

  }

  startEdit(): void { this.editContent = this.tweet.content; this.isEditing = true; }

  cancelEdit(): void { this.isEditing = false; this.editContent = ''; }

  saveEdit(): void {

    if (!this.editContent.trim() || this.editContent.length > 280) return;

    this.tweetService.updateTweet(this.tweet.tweetId, { content: this.editContent, userId: this.currentUserId }).subscribe({

      next: () => { this.tweet.content = this.editContent; this.isEditing = false; },

      error: () => { }

    });

  }

  addComment(): void {

    if (!this.newComment.trim()) return;

    this.tweetService.addComment({ tweetId: this.tweet.tweetId, userId: this.currentUserId, commentText: this.newComment }).subscribe({

      next: (c) => { this.comments.unshift(c); this.newComment = ''; },

      error: () => { }

    });

  }

  deleteComment(commentId: number): void {

    this.tweetService.deleteComment(commentId, this.currentUserId).subscribe({

      next: () => { this.comments = this.comments.filter(c => c.commentId !== commentId); },

      error: () => { }

    });

  }

}


