import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { UserService } from '../user.service';

import { TweetService } from '../../tweet/tweet.service';

import { FollowService } from '../../follow/follow.service';

@Component({

  selector: 'app-profile',

  templateUrl: './profile.component.html',

  styleUrls: ['./profile.component.css']

})

export class ProfileComponent implements OnInit {

  user: any = null;

  isLoading = true;

  activeTab: 'tweets' | 'media' | 'likes' = 'tweets';

  userTweets: any[] = [];

  mediaTweets: any[] = [];

  tweetsLoading = false;

  currentUserId!: number;

  profileUserId!: number;

  isOwnProfile = false;

  isFollowing = false;

  followLoading = false;

  constructor(

    private readonly route: ActivatedRoute,

    private readonly router: Router,

    private readonly userService: UserService,

    private readonly tweetService: TweetService,

    private readonly followService: FollowService

  ) { }

  showConfirmDialog = false;

  showUnfollowDialog(): void { this.showConfirmDialog = true; }

  cancelUnfollowDialog(): void { this.showConfirmDialog = false; }

  confirmUnfollow(): void {

    this.showConfirmDialog = false;

    this.toggleFollow();

  }


  ngOnInit(): void {

    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

    this.currentUserId = cu.id;

    this.route.params.subscribe(params => {

      this.profileUserId = +params['id'];

      this.isOwnProfile = this.profileUserId === this.currentUserId;

      this.loadProfile();

    });

  }

  loadProfile(): void {

    this.isLoading = true;

    // If viewing own profile, use localStorage data first for instant display

    if (this.isOwnProfile) {

      const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

      if (cu?.id) {

        this.user = cu;

      }

    }

    this.userService.getUserProfile(this.profileUserId, this.currentUserId).subscribe({

      next: (data) => {

        this.user = this.normalizeUser(data);

        this.isFollowing = data.followedByCurrentUser || false;

        this.isLoading = false;

        this.loadTweets();

      },

      error: () => {

        this.userService.getUserById(this.profileUserId).subscribe({

          next: (data) => {

            this.user = this.normalizeUser(data);

            this.isLoading = false;

            this.loadTweets();

          },

          error: () => { this.isLoading = false; }

        });

      }

    });

  }

  // Normalize coverPictureUrl vs coverPhotoUrl mismatch from backend

  normalizeUser(data: any): any {

    const user = { ...data };

    // Backend entity uses coverPictureUrl, DTO uses coverPhotoUrl

    // After backend fix, coverPhotoUrl will be populated correctly

    // This handles both old and new backend behavior

    if (!user.coverPhotoUrl && user.coverPictureUrl) {

      user.coverPhotoUrl = user.coverPictureUrl;

    }

    // Also check localStorage for URLs that were saved locally

    if (this.isOwnProfile) {

      const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

      if (!user.coverPhotoUrl && cu.coverPhotoUrl) user.coverPhotoUrl = cu.coverPhotoUrl;

      if (!user.profilePictureUrl && cu.profilePictureUrl) user.profilePictureUrl = cu.profilePictureUrl;

    }

    return user;

  }

  goToTweet(tweetId: number): void { this.router.navigate(['/tweet', tweetId]); }


  loadTweets(): void {

    this.tweetsLoading = true;

    this.tweetService.getTweetsByUser(this.profileUserId).subscribe({

      next: (tweets) => {

        this.userTweets = (tweets || []).filter((t: any) => t.status !== 'DELETED').reverse();

        this.mediaTweets = this.userTweets.filter((t: any) => t.mediaUrls && t.mediaUrls.length > 0);

        this.tweetsLoading = false;


        this.tweetsLoading = false;

      },

      error: () => { this.tweetsLoading = false; }

    });

  }

  getInitials(): string {

    if (!this.user) return 'U';

    return (this.user.firstName?.[0] || 'U').toUpperCase();

  }

  setTab(tab: 'tweets' | 'media' | 'likes'): void { this.activeTab = tab; }

  editProfile(): void { this.router.navigate(['/user', this.profileUserId, 'edit']); }

  goToFollowing(): void { this.router.navigate(['/follow/following', this.profileUserId]); }

  goToFollowers(): void { this.router.navigate(['/follow/followers', this.profileUserId]); }

  toggleFollow(): void {

    if (this.followLoading) return;

    this.followLoading = true;

    if (this.isFollowing) {

      // Optimistic update

      this.isFollowing = false;

      if (this.user.followersCount > 0) this.user.followersCount--;

      this.followService.unfollow(this.currentUserId, this.profileUserId).subscribe({

        next: () => { this.followLoading = false; },

        error: () => {

          // Revert on error

          this.isFollowing = true;

          this.user.followersCount++;

          this.followLoading = false;

        }

      });

    } else {

      // Optimistic update

      this.isFollowing = true;

      this.user.followersCount++;

      this.followService.follow(this.currentUserId, this.profileUserId).subscribe({

        next: () => { this.followLoading = false; },

        error: () => {

          // Revert on error

          this.isFollowing = false;

          this.user.followersCount--;

          this.followLoading = false;

        }

      });

    }

  }
  onLike(tweet: any): void {

    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

    this.tweetService.likeTweet(tweet.tweetId, cu.id).subscribe({ next: () => { }, error: () => { } });

  }

  onDelete(tweet: any): void {

    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

    if (tweet.userId !== cu.id) return;

    this.tweetService.deleteTweet(tweet.tweetId, cu.id).subscribe({

      next: () => { this.userTweets = this.userTweets.filter((t: any) => t.tweetId !== tweet.tweetId); },

      error: () => { }

    });

  }

}