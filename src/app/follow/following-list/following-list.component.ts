import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FollowService } from '../follow.service';
import { UserService } from '../../user/user.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-following-list',
  templateUrl: './following-list.component.html',
  styleUrls: ['./following-list.component.css']
})
export class FollowingListComponent implements OnInit {
  users: any[] = [];
  isLoading = true;
  profileUserId!: number;
  currentUserId!: number;
  confirmUser: any = null; // user pending unfollow confirmation

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly followService: FollowService,
    private readonly userService: UserService
  ) {}

  ngOnInit(): void {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.currentUserId = cu.id;
    const paramId = this.route.snapshot.paramMap.get('userId');
    this.profileUserId = paramId ? +paramId : cu.id;
    this.loadFollowing();
  }

  loadFollowing(): void {
    this.followService.getFollowing(this.profileUserId).subscribe({
      next: (ids) => {
        if (!ids || ids.length === 0) { this.users = []; this.isLoading = false; return; }
        const calls = ids.map(id => this.userService.getUserById(id).pipe(catchError(() => of(null))));
        forkJoin(calls).subscribe({
          next: (usersData: any[]) => {
            this.users = usersData.filter(u => u !== null).map((u: any) => ({ ...u, isFollowing: true }));
            this.isLoading = false;
          },
          error: () => { this.isLoading = false; }
        });
      },
      error: () => { this.isLoading = false; }
    });
  }

  getInitials(user: any): string { return (user.firstName?.[0] || 'U').toUpperCase(); }

  goToProfile(userId: number): void { this.router.navigate(['/user', userId]); }

  // Show confirmation dialog before unfollowing (US09)
  requestUnfollow(user: any): void { this.confirmUser = user; }
  cancelUnfollow(): void { this.confirmUser = null; }

  confirmUnfollow(): void {
    if (!this.confirmUser) return;
    const user = this.confirmUser;
    this.confirmUser = null;
    this.followService.unfollow(this.currentUserId, user.id).subscribe({
      next: () => { this.users = this.users.filter(u => u.id !== user.id); },
      error: () => {}
    });
  }

  onFollow(user: any): void {
    this.followService.follow(this.currentUserId, user.id).subscribe({
      next: () => user.isFollowing = true,
      error: () => {}
    });
  }

  goBack(): void { this.router.navigate(['/user', this.profileUserId]); }
}
