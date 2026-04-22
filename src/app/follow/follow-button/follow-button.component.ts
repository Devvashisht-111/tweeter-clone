import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FollowService } from '../follow.service';

@Component({
  selector: 'app-follow-button',
  templateUrl: './follow-button.component.html',
  styleUrls: ['./follow-button.component.css']
})
export class FollowButtonComponent {
  @Input() isFollowing = false;
  @Input() userId!: number;
  @Output() followClicked = new EventEmitter<number>();
  @Output() unfollowClicked = new EventEmitter<number>();
  @Input() username = '';

  @Input() profilePictureUrl = '';


  isLoading = false;
  showConfirm = false;

  constructor(private readonly followService: FollowService) { }

  get currentUserId(): number {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return cu.id;
  }

  follow(): void {
    this.isLoading = true;
    this.followService.follow(this.currentUserId, this.userId).subscribe({
      next: () => { this.isFollowing = true; this.isLoading = false; this.followClicked.emit(this.userId); },
      error: () => { this.isLoading = false; }
    });
  }

  requestUnfollow(): void { this.showConfirm = true; }
  cancelUnfollow(): void { this.showConfirm = false; }

  confirmUnfollow(): void {
    this.isLoading = true;
    this.showConfirm = false;
    this.followService.unfollow(this.currentUserId, this.userId).subscribe({
      next: () => { this.isFollowing = false; this.isLoading = false; this.unfollowClicked.emit(this.userId); },
      error: () => { this.isLoading = false; }
    });
  }
}
